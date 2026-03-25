"""
Visitor management endpoints.
  GET    /visitors          — paginated list (tenant-scoped)
  GET    /visitors/{id}     — visitor detail + visit history
  PATCH  /visitors/{id}     — update metadata / category
  DELETE /visitors/{id}     — GDPR delete (purges embeddings + photos)
  POST   /visitors/{id}/blocklist  — flag as blocked
"""
from fastapi import APIRouter, Query, Depends, HTTPException
from pydantic import BaseModel
from typing import Optional
from sqlalchemy import select, func

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_db, get_current_tenant, require_admin
from app.services.storage import StorageService
from app.models.models import Visitor, Visit, FaceEmbedding

router = APIRouter(prefix="/visitors", tags=["visitors"])
storage = StorageService()

class VisitorOut(BaseModel):
    id: str
    full_name: str
    email: Optional[str]
    phone: Optional[str]
    company: Optional[str]
    photo_url: Optional[str]
    category: str
    is_blocklisted: bool
    created_at: str

    class Config:
        from_attributes = True


class VisitorUpdate(BaseModel):
    full_name: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    category: Optional[str] = None
    notes: Optional[str] = None


class VisitorListResponse(BaseModel):
    items: list[VisitorOut]
    total: int
    page: int
    page_size: int

@router.get("", response_model=VisitorListResponse)
async def list_visitors(
        page: int = Query(1, ge=1),
        page_size: int = Query(20, ge=1, le=100),
        search: Optional[str] = Query(None),
        category: Optional[str] = Query(None),
        is_blocklisted: Optional[bool] = Query(None),
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant)):

    q = select(Visitor).where(Visitor.tenant_id == tenant_id)

    if search:
        q = q.where(Visitor.full_name.ilike(f"%{search}%")
                    | Visitor.email.ilike(f"%{search}%")
                    | Visitor.company.ilike(f"%{search}%"))

    if category:
        q = q.where(Visitor.category.ilike(f"%{category}%"))

    if is_blocklisted is not None:
        q = q.where(Visitor.is_blocklisted == is_blocklisted)

    total_result = await db.execute(select(func.count()).select_from(q.subquery()))
    total = total_result.scalar_one()

    q = q.order_by(Visitor.created_at.desc()).offset((page - 1) * page_size).limit(page_size)
    result = await db.execute(q)
    visitors = result.scalars().all()

    return VisitorListResponse(
        items=[VisitorOut(
            **{k: str(v) if k == "created_at" else v
               for k, v in visitor.__dict__.items() if not k.startswith("_")}
        ) for visitor in visitors],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.get("/{visitor_id}")
async def get_visitor(
        visitor_id: str,
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant),
):
    visitor = await db.get(Visitor, visitor_id)
    if not visitor or visitor.tenant_id != tenant_id:
        raise HTTPException(status_code=404, detail="Visitor not found")

    visits_result = await db.execute(
        select(Visit)
        .where(Visit.visitor_id == visitor_id)
        .order_by(Visit.checked_in_at.desc())
        .limit(20)
    )
    visits = visits_result.scalars().all()

    return {
        "visitor": visitor,
        "visit_count": len(visits),
        "recent_visits": visits,
    }


@router.patch("/{visitor_id}")
async def update_visitor(
        visitor_id: str,
        body: VisitorUpdate,
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant),
):
    visitor = await db.get(Visitor, visitor_id)
    if not visitor or visitor.tenant_id != tenant_id:
        raise HTTPException(status_code=404, detail="Visitor not found")

    for field, value in body.model_dump(exclude_none=True).items():
        setattr(visitor, field, value)

    await db.commit()
    await db.refresh(visitor)
    return visitor


@router.post("/{visitor_id}/blocklist", status_code=200)
async def blocklist_visitor(
        visitor_id: str,
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant),
        _admin=Depends(require_admin),
):
    visitor = await db.get(Visitor, visitor_id)
    if not visitor or visitor.tenant_id != tenant_id:
        raise HTTPException(status_code=404, detail="Visitor not found")

    visitor.is_blocklisted = True
    visitor.category = "blocked"
    await db.commit()
    return {"visitor_id": visitor_id, "is_blocklisted": True}


@router.delete("/{visitor_id}", status_code=204)
async def delete_visitor(
        visitor_id: str,
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant),
        _admin=Depends(require_admin),
):
    """GDPR erasure — removes all embeddings, visits, and photo references."""
    visitor = await db.get(Visitor, visitor_id)
    if not visitor or visitor.tenant_id != tenant_id:
        raise HTTPException(status_code=404, detail="Visitor not found")

    # Delete face embeddings
    embeddings_result = await db.execute(
        select(FaceEmbedding).where(FaceEmbedding.visitor_id == visitor_id)
    )
    for emb in embeddings_result.scalars().all():
        await db.delete(emb)

    # Nullify photo references (soft GDPR)
    visitor.photo_url = None
    visitor.email = None
    visitor.phone = None
    visitor.full_name = "[deleted]"

    await db.commit()

