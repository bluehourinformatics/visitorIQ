"""Visit endpoints — list, detail, active visits."""
from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.core.dependencies import get_db, get_current_tenant
from app.models.models import Visit

router = APIRouter(prefix="/visits", tags=["visits"])


@router.get("")
async def list_visits(
    status: str | None = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
    tenant_id: str = Depends(get_current_tenant),
):
    q = select(Visit).where(Visit.tenant_id == tenant_id)
    if status:
        q = q.where(Visit.status == status)
    q = q.order_by(Visit.checked_in_at.desc()).offset((page - 1) * page_size).limit(page_size)
    result = await db.execute(q)
    return {"items": result.scalars().all(), "page": page, "page_size": page_size}


@router.get("/{visit_id}")
async def get_visit(visit_id: str, db: AsyncSession = Depends(get_db), tenant_id: str = Depends(get_current_tenant)):
    visit = await db.get(Visit, visit_id)
    if not visit or visit.tenant_id != tenant_id:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Visit not found")
    return visit
