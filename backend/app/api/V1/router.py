from fastapi import APIRouter
from app.api.V1.endpoints import auth, tenants, users, visitors, visits, checkin

api_router = APIRouter()

api_router.include_router(auth.router)
api_router.include_router(tenants.router)
api_router.include_router(users.router)
api_router.include_router(visitors.router)
api_router.include_router(visits.router)
api_router.include_router(checkin.router)