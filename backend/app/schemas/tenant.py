from datetime import datetime
from enum import Enum
from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, Dict, Any

class PlanEnum(str, Enum):
    free = "free"
    pro = "pro"
    enterprise = "enterprise"

class TenantBase(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    industry: str = Field(..., min_length=1, max_length=255)
    size: Optional[str] = Field(None, max_length=50)
    address: Optional[str] = None
    city: Optional[str] = Field(None, max_length=100)
    country: Optional[str] = Field(None, max_length=100)
    slug: str = Field(..., max_length=100)

class TenantCreate(TenantBase):
    plan: PlanEnum = PlanEnum.free
    is_active: bool = True
    settings: Dict[str, Any] = {}

class TenantUpdate(BaseModel):
    # All fields optional for partial updates
    name: Optional[str] = None
    industry: Optional[str] = None
    size: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    country: Optional[str] = None
    slug: Optional[str] = None
    plan: Optional[PlanEnum] = None
    is_active: Optional[bool] = None
    settings: Optional[Dict[str, Any]] = None

class TenantResponse(TenantBase):
    id: str  # Matching your UUID(as_uuid=False)
    plan: PlanEnum
    is_active: bool
    settings: Dict[str, Any]
    created_at: datetime
    updated_at: datetime

    # This allows Pydantic to read data from SQLAlchemy models
    model_config = ConfigDict(from_attributes=True)