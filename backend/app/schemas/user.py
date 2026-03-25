from pydantic import BaseModel, EmailStr, Field
from  typing import Optional

class UserCreateRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=6)
    full_name: str
    role: str  # "admin", "receptionist", "viewer"

class UserUpdateRequest(BaseModel):
    full_name: Optional[str]
    role: Optional[str]
    is_active: Optional[bool]

class AcceptInviteRequest(BaseModel):
    token: str
    password: str
    full_name: str