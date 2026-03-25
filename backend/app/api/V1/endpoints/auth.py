"""
Auth endpoints:
  POST /auth/login        → access + refresh tokens
  POST /auth/refresh      → rotate refresh token
  POST /auth/logout       → revoke refresh token
  GET  /auth/me           → current user info
"""
import traceback
from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from jose import jwt
from jose.exceptions import JWTError
from passlib.context import CryptContext
from slugify import slugify
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.ext.asyncio import AsyncSession
from starlette import status

from app.core.config import settings
from app.core.dependencies import get_db, get_current_user
from app.core.logger import logger
from app.models.models import User, Tenant
from app.schemas.auth import TokenResponse, RefreshRequest, UserOut, RegisterRequest

router = APIRouter(prefix="/auth", tags=["auth"])
pwd_ctx = CryptContext(schemes=["bcrypt"], deprecated="auto")

ALGORITHM = "HS256"



# ── JWT helpers ───────────────────────────────────────────
def _create_token(subject: str, tenant_id: str, role: str, expires_delta: timedelta, kind: str) -> str:
    expire = datetime.now(timezone.utc) + expires_delta
    return jwt.encode(
        {"sub": subject, "tenant_id": tenant_id, "role": role, "kind": kind, "exp": expire},
        settings.SECRET_KEY,
        algorithm=ALGORITHM,
    )


def create_tokens(user: User) -> TokenResponse:
    access = _create_token(
        user.id, user.tenant_id, user.role,
        timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES), "access",
    )
    refresh = _create_token(
        user.id, user.tenant_id, user.role,
        timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS), "refresh",
    )
    return TokenResponse(
        access_token=access,
        refresh_token=refresh,
        expires_in=settings.ACCESS_TOKEN_EXPIRE_MINUTES * 60,
    )

# ── Endpoints ─────────────────────────────────────────────
@router.post("/login", response_model=TokenResponse)
async def login(form: OAuth2PasswordRequestForm = Depends(), db: AsyncSession = Depends(get_db)):
    email = form.username.lower().strip()
    result  = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()

    if not user or not pwd_ctx.verify(form.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect username or password" )
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Account disabled")

    user.last_login_at = datetime.now(timezone.utc)
    return create_tokens(user)

@router.post("/refresh", response_model=TokenResponse)
async def refresh(body: RefreshRequest, db: AsyncSession = Depends(get_db)):
    try:
        payload = jwt.decode(body.refresh_token, settings.SECRET_KEY, algorithms=[ALGORITHM])
        if payload.get("kind") != "refresh":
            raise JWTError()

        user_id = payload["sub"]
    except JWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid refresh token")

    user = await db.get(User, user_id)
    if not user or not user.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")

    return create_tokens(user)


@router.post("/register", status_code=status.HTTP_201_CREATED)
async def register(data: RegisterRequest, db: AsyncSession = Depends(get_db)):
    try:
        async with db.begin():
            email = data.user.email.lower().strip()
            slug = slugify(data.tenant.name)

            # check tenant
            result = await db.execute(select(Tenant).where(Tenant.slug == slug))
            existing_tenant = result.scalar_one_or_none()
            if existing_tenant:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="This tenant is already registered")

            logger.warning(f"Checking for user, email={email}")
            # check user
            result = await db.execute(select(User).where(User.email == email))
            existing_user = result.scalar_one_or_none()
            if existing_user:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="This user is already registered")

            # create tenant
            tenant = Tenant(
                name=data.tenant.name,
                slug=slug,
                industry=data.tenant.industry,
                size=data.tenant.size,
                address=data.tenant.address,
                city=data.tenant.city,
                country=data.tenant.country,
            )

            db.add(tenant)
            await db.flush()
            logger.warning(f"Tenant created.., tenant={tenant.id}")
            logger.warning(f"Password len: {len(data.user.password)}")
            # Create Owner
            user = User(
                tenant_id=tenant.id,
                email=data.user.email,
                hashed_password=pwd_ctx.hash(data.user.password[:64]),
                full_name=data.user.full_name,
                role="owner",
            )

            db.add(user)
            logger.warning(f"User created.., user_id={user.id}")

        return {
            "message": "Tenant and owner created successfully",
            "tenant_id": tenant.id,
            "user_id": user.id
        }

    except HTTPException:
        await db.rollback()
        raise
    except IntegrityError:
        await db.rollback()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Database integrity error (duplicate or constraint violation)")
    except Exception as e:
        await db.rollback()
        logger.error(traceback.format_exc())
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))

@router.get("/me", response_model=UserOut)
async def me(user: User = Depends(get_current_user)):
    return user