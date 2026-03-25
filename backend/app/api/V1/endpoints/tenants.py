"""Tenant management — owner only."""
from typing import List, Optional

from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from starlette import status

from app.core.dependencies import get_db
from app.models.models import Tenant
from app.schemas.tenant import TenantResponse, TenantCreate, TenantUpdate, PlanEnum

router = APIRouter(prefix="/tenants", tags=["tenants"])

@router.post("/", response_model=TenantResponse)
async def create_tenant(tenant_data:TenantCreate, db: AsyncSession = Depends(get_db)):
    new_tenant = Tenant(**tenant_data.model_dump())
    db.add(new_tenant)
    await db.commit()
    await db.refresh(new_tenant)
    return new_tenant

@router.get("/", response_model=List[TenantResponse])
async def get_tenants(db: AsyncSession = Depends(get_db),
                      search: Optional[str] = Query(None),
                      plan: Optional[PlanEnum] = Query(None),
                      is_active: Optional[bool] = Query(None),
                      limit: int = Query(10, ge=1, le=100),
                      offset: int = Query(0, ge=0)):

    query = select(Tenant)
    if search:
        query = query.where(
            or_(
                Tenant.name.ilike(f"%{search}%"),
                Tenant.industry.ilike(f"%{search}%")
            )
        )

    if plan:
        query = query.where(plan == Tenant.plan)

    if is_active is not None:
        query = query.where(Tenant.is_active == is_active)

    query = query.offset(offset).limit(limit)
    result = await db.execute(query)
    tenants = result.scalars().all()
    return tenants

@router.patch("/{tenant_id}", response_model=TenantResponse)
async def update_tenant(tenant_id: str, tenant_data: TenantUpdate, db: AsyncSession = Depends(get_db)) :
    query = select(Tenant).where(tenant_id == Tenant.id)
    result = await db.execute(query)
    db_tenant = result.scalar_one_or_none()

    if not db_tenant:
        raise HTTPException(status_code=404, detail="Tenant not found")

    update_dict = tenant_data.model_dump(exclude_unset=True)
    for key, value in update_dict.items():
        setattr(db_tenant, key, value)

    await db.commit()
    await db.refresh(db_tenant)
    return db_tenant

@router.delete("/{tenant_id}")
async def delete_tenant(tenant_id: str, db: AsyncSession = Depends(get_db)):
    query = select(Tenant).where(Tenant.id == tenant_id)
    result = await db.execute(query)
    db_tenant = result.scalar_one_or_none()
    if not db_tenant:
        raise HTTPException(status_code=404, detail="Tenant not found")
    await db.delete(db_tenant)
    await db.commit()
    return {"message": "Tenant deleted successfully"}