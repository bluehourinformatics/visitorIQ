
from fastapi import Depends, HTTPException
from app.models.models import User
from app.core.dependencies import get_current_user


def require_roles(*allowed_roles: str):
    async def role_checker(user: User = Depends(get_current_user)):
        if user.role not in allowed_roles:
            raise HTTPException(
                status_code=403,
                detail=f"Requires role: {allowed_roles}"
            )
        return user
    return role_checker