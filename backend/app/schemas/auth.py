from pydantic import BaseModel, Field, EmailStr
from typing import Optional


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int


class RefreshRequest(BaseModel):
    refresh_token: str


class UserOut(BaseModel):
    id: str
    email: str
    full_name: str | None
    role: str
    tenant_id: str

    class Config:
        from_attributes = True


class TenantCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=255)
    industry: str
    size: Optional[str]
    address: Optional[str]
    city: Optional[str]
    country: Optional[str]

class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=72)
    full_name: str

class RegisterRequest(BaseModel):
    tenant: TenantCreate
    user: UserCreate