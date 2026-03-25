from datetime import date, datetime, timedelta, timezone
from typing import Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy import func, select, cast, Date
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_db, get_current_tenant
from app.models.models import Visit, Visitor

router = APIRouter(prefix="/analytics", tags=["analytics"])


@router.get("/overview")
async def overview(
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant),
):
    today_start = datetime.now(timezone.utc).replace(hour=0, minute=0, second=0, microsecond=0)

    # Today's visits
    today_visits = await db.execute(
        select(func.count(Visit.id))
        .where(Visit.tenant_id == tenant_id, Visit.checked_in_at >= today_start)
    )

    # Currently on-site
    active_visits = await db.execute(
        select(func.count(Visit.id))
        .where(Visit.tenant_id == tenant_id, Visit.status == "active")
    )

    # This week
    week_start = today_start - timedelta(days=today_start.weekday())
    week_visits = await db.execute(
        select(func.count(Visit.id))
        .where(Visit.tenant_id == tenant_id, Visit.checked_in_at >= week_start)
    )

    # New vs returning today
    new_today = await db.execute(
        select(func.count(Visit.id))
        .where(
            Visit.tenant_id == tenant_id,
            Visit.checked_in_at >= today_start,
            Visit.ai_match_confidence.is_(None),  # no face match = new
        )
    )

    return {
        "today_visits": today_visits.scalar_one(),
        "currently_on_site": active_visits.scalar_one(),
        "week_visits": week_visits.scalar_one(),
        "new_visitors_today": new_today.scalar_one(),
        "date": today_start.date().isoformat(),
    }


@router.get("/trends")
async def trends(
        days: int = Query(30, ge=7, le=365),
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant),
):
    since = datetime.now(timezone.utc) - timedelta(days=days)

    result = await db.execute(
        select(
            cast(Visit.checked_in_at, Date).label("day"),
            func.count(Visit.id).label("count"),
        )
        .where(Visit.tenant_id == tenant_id, Visit.checked_in_at >= since)
        .group_by("day")
        .order_by("day")
    )
    rows = result.all()
    return {"days": days, "data": [{"date": str(r.day), "count": r.count} for r in rows]}


@router.get("/peak-hours")
async def peak_hours(
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant),
):
    since = datetime.now(timezone.utc) - timedelta(days=30)
    result = await db.execute(
        select(
            func.extract("hour", Visit.checked_in_at).label("hour"),
            func.count(Visit.id).label("count"),
        )
        .where(Visit.tenant_id == tenant_id, Visit.checked_in_at >= since)
        .group_by("hour")
        .order_by("hour")
    )
    return {"data": [{"hour": int(r.hour), "count": r.count} for r in result.all()]}


@router.get("/categories")
async def categories(
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant),
):
    result = await db.execute(
        select(Visitor.category, func.count(Visitor.id).label("count"))
        .where(Visitor.tenant_id == tenant_id)
        .group_by(Visitor.category)
    )
    return {"data": [{"category": r.category, "count": r.count} for r in result.all()]}


@router.get("/top-visitors")
async def top_visitors(
        limit: int = Query(10, ge=1, le=50),
        db: AsyncSession = Depends(get_db),
        tenant_id: str = Depends(get_current_tenant),
):
    result = await db.execute(
        select(
            Visitor.id,
            Visitor.full_name,
            Visitor.company,
            Visitor.photo_url,
            func.count(Visit.id).label("visit_count"),
            func.max(Visit.checked_in_at).label("last_visit"),
        )
        .join(Visit, Visit.visitor_id == Visitor.id)
        .where(Visitor.tenant_id == tenant_id)
        .group_by(Visitor.id)
        .order_by(func.count(Visit.id).desc())
        .limit(limit)
    )
    return {
        "data": [
            {
                "visitor_id": str(r.id),
                "full_name": r.full_name,
                "company": r.company,
                "photo_url": r.photo_url,
                "visit_count": r.visit_count,
                "last_visit": r.last_visit.isoformat() if r.last_visit else None,
            }
            for r in result.all()
        ]
    }