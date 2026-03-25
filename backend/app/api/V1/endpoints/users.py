from datetime import datetime, timezone, timedelta
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from jose import jwt
from passlib.context import CryptContext
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.exc import IntegrityError
from sqlalchemy import select, or_
from starlette import status
from starlette.concurrency import run_in_threadpool

from app.core.config import settings
from app.core.dependencies import get_db
from app.models.models import Tenant, Invite
from app.schemas.user import UserCreateRequest, UserUpdateRequest, AcceptInviteRequest
from app.models.models import User
from app.core.rbac import require_roles


router = APIRouter(prefix="/users", tags=["Users"])
pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")

@router.post("/")
async def create_user(
        data: UserCreateRequest,
        current_user: User = Depends(require_roles("owner", "admin")),
        db: AsyncSession = Depends(get_db)):
    try:
        async with db.begin():
            email = data.email.lower().strip()
            # Check duplicate email within tenant
            result  = await db.execute(select(User).where(User.email == email))
            if result.scalar_one_or_none():
                raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User already exists in this tenant")

            hashed_password = await run_in_threadpool(
                pwd_ctx.hash, data.password
            )

            user = User(
                tenant_id=current_user.tenant_id,
                email=email,
                hashed_password=hashed_password,
                full_name=data.full_name,
                role=data.role,
            )
            db.add(user)
        return {"message": "User created", "user_id": user.id}
    except HTTPException:
        raise
    except IntegrityError as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

@router.get("/")
async def get_users(
        current_user: User = Depends(require_roles("owner", "admin")),
        db: AsyncSession = Depends(get_db),
        page: int = Query(1, ge=1),
        limit: int = Query(10, ge=1),
        search: Optional[str] = Query(None),):
    offset = (page - 1) * limit
    stmt = select(User).where(User.tenant_id == current_user.tenant_id)
    if search:
        stmt = stmt.where(or_(
                User.email.ilike(f"%{search}%"),
                User.full_name.ilike(f"%{search}%"),
            )
        )

    count_stmt = select(User).where(User.tenant_id == current_user.tenant_id)
    if search:
        count_stmt = count_stmt.where(
            or_(
                User.email.ilike(f"%{search}%"),
                User.full_name.ilike(f"%{search}%"),
            )
        )

    total_result = await db.execute(count_stmt)
    total = len(total_result.scalars().all())

    stmt = stmt.offset(offset).limit(limit).order_by(User.created_at.desc())

    result = await db.execute(stmt)
    users = result.scalars().all()

    return {
        "data": users,
        "pagination": {
            "page": page,
            "limit": limit,
            "total": total,
            "pages": (total + limit - 1) // limit,
        }
    }

@router.patch("/{user_id}")
async def patch_user(
        user_id: str,
        data: UserUpdateRequest,
        current_user: User = Depends(require_roles("owner", "admin")),
        db: AsyncSession = Depends(get_db)):
    try:
        async with db.begin():
            result = await db.execute(select(User).where(User.id == user_id, User.tenant_id == current_user.tenant_id))
            user = result.scalar_one_or_none()
            if not user:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

            if user.role == "owner" and current_user.role != "owner":
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You are not the owner")

            update_data = data.model_dump(exclude_unset=True)

            for field ,value in update_data.items():
                setattr(user, field, value)

        return {"message": "User updated"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

@router.delete("/{user_id}")
async def delete_user(
        user_id: str,
        current_user: User = Depends(require_roles("owner", "admin")),
        db: AsyncSession = Depends(get_db)):
    try:
        async with db.begin():
            result = await db.execute(
                select(User).where(
                    User.id == user_id,
                    User.tenant_id == current_user.tenant_id
                )
            )
            user = result.scalar_one_or_none()
            if not user:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

            if user.role == "owner":
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail = "Cannot delete owner")

            await db.delete(user)

        return {"message": "User deleted"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

@router.post("/invite")
async def invite_user(
        email: str,
        role: str,
        current_user: User = Depends(require_roles("owner", "admin")),
        db: AsyncSession = Depends(get_db)):
    try:
        async with db.begin():
            email = email.lower().strip()
            result = await db.execute(select(User).where(User.email == email, User.tenant_id == current_user.tenant_id))
            user = result.scalar_one_or_none()
            if user:
                raise HTTPException(status_code=status.BAD_REQUEST, detail="User already exists in this tenant")

            token = jwt.encode(
                {
                    "email": email,
                    "tenant_id": current_user.tenant_id,
                    "role": role,
                    "exp": datetime.now(timezone.utc) + timedelta(hours=24),
                },
                settings.SECRET_KEY,
                algorithm="HS256",
            )

            invite = Invite(
                tenant_id=current_user.tenant_id,
                email=email,
                role=role,
                token=token,
                expires_at=datetime.now(timezone.utc) + timedelta(hours=24),
            )

            db.add(invite)

            invite_link = f"{settings.FRONTEND_URL}/accept-invite?token={token}"

        return {
            "message": "Invite sent",
            "invite_link": invite_link  # remove in production
        }

    except HTTPException as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))


@router.post("/accept-invite")
async def accept_invite(data: AcceptInviteRequest, db: AsyncSession = Depends(get_db)):
    try:
        async with db.begin():
            result = await db.execute(select(Invite).where(Invite.token == data.token))
            invite = result.scalar_one_or_none()
            if not invite:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Invite not found")

            if invite.is_used:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invite already used")

            if invite.expires_at < datetime.now(timezone.utc):
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invite expired")

            hashed_password = await run_in_threadpool(
                pwd_ctx.hash, data.password
            )

            user = User(
                tenant_id=invite.tenant_id,
                email=invite.email,
                hashed_password=hashed_password,
                full_name=data.full_name,
                role=invite.role,
                is_active=True,
            )

            db.add(user)

            # ✅ mark invite used
            invite.is_used = True

        return {"message": "Invite accepted"}

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))