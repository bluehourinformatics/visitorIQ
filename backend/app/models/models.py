import uuid

from sqlalchemy import (Column, DateTime, String, Enum, Boolean, func, ForeignKey, Index, Text, Float)
from sqlalchemy.dialects.postgresql import UUID, JSONB
from sqlalchemy.orm import relationship

from app.db.session import Base
from pgvector.sqlalchemy import Vector


# ── Helpers ───────────────────────────────────────────────
def gen_uuid():
    return str(uuid.uuid4())

class TimestampMixin:
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)


# ── Tenant (Organization) ─────────────────────────────────
class Tenant(TimestampMixin, Base):
    __tablename__ = "tenants"

    id = Column(UUID(as_uuid=False), primary_key=True, default=gen_uuid)
    name = Column(String(255), nullable=False)
    slug = Column(String(100), unique=True, nullable=False)
    industry = Column(String(255), nullable=False)
    size = Column(String(50), nullable=True)
    address = Column(Text,nullable=True)
    city = Column(String(100),nullable=True)
    country = Column(String(100), nullable=True)
    plan = Column(Enum("free", "pro", "enterprise", name="plan_enum"), default="free", nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    settings = Column(JSONB, default={})  # per-tenant feature flags

    users = relationship("User", back_populates="tenant", lazy="select")
    visitors = relationship("Visitor", back_populates="tenant", lazy="select")
    locations = relationship("Location", back_populates="tenant", lazy="select")

    def __repr__(self):
        return "<Tenant '{}' plan: '{}>".format(self.name, self.plan)


class Invite(TimestampMixin, Base):
    __tablename__ = "invites"

    id = Column(String, primary_key=True, default=gen_uuid)
    tenant_id = Column(String, nullable=False)
    email = Column(String, nullable=False)
    role = Column(String, nullable=False)

    token = Column(String, nullable=False, unique=True)

    is_used = Column(Boolean, default=False)
    expires_at = Column(DateTime, nullable=False)


# ── User (staff/admin) ────────────────────────────────────
class User(TimestampMixin, Base):
    __tablename__ = "users"

    id = Column(UUID(as_uuid=False), primary_key=True, default=gen_uuid)
    tenant_id = Column(UUID(as_uuid=False), ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True)
    email = Column(String(255), nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255))
    job_title = Column(String(255), nullable=True)
    phone = Column(String(20), nullable=True)
    role = Column(Enum("owner", "admin", "receptionist", "viewer", name="role_enum"), default="receptionist",
                  nullable=False)
    is_active = Column(Boolean, default=True)
    last_login_at = Column(DateTime(timezone=True))

    tenant = relationship("Tenant", back_populates="users")

    __table_args__ = (
        Index("ix_users_tenant_email", "tenant_id", "email", unique=True),
    )


# ── Location (building / floor / gate) ────────────────────
class Location(TimestampMixin, Base):
    __tablename__ = "locations"

    id = Column(UUID(as_uuid=False), primary_key=True, default=gen_uuid)
    tenant_id = Column(UUID(as_uuid=False), ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True)
    name = Column(String(255), nullable=False)
    address = Column(Text)
    timezone = Column(String(50), default="UTC")

    tenant = relationship("Tenant", back_populates="locations")
    visits = relationship("Visit", back_populates="location")


# ── Visitor ───────────────────────────────────────────────
class Visitor(TimestampMixin, Base):
    __tablename__ = "visitors"

    id = Column(UUID(as_uuid=False), primary_key=True, default=gen_uuid)
    tenant_id = Column(UUID(as_uuid=False), ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True)
    full_name = Column(String(255), nullable=False)
    email = Column(String(255))
    phone = Column(String(50))
    company = Column(String(255))
    photo_url = Column(Text)  # S3 key
    id_document_url = Column(Text)  # S3 key (optional)
    category = Column(
        Enum("guest", "contractor", "delivery", "vip", "blocked", name="visitor_category_enum"),
        default="guest",
        nullable=False,
    )
    is_blocklisted = Column(Boolean, default=False)
    extra_data = Column(JSONB, default={})

    tenant = relationship("Tenant", back_populates="visitors")
    visits = relationship("Visit", back_populates="visitor")
    embeddings = relationship("FaceEmbedding", back_populates="visitor", cascade="all, delete-orphan")

    __table_args__ = (
        Index("ix_visitors_tenant_email", "tenant_id", "email"),
    )


# ── FaceEmbedding (pgvector) ──────────────────────────────
class FaceEmbedding(Base):
    """
    Stores Facenet512 512-dimensional embeddings.
    Uses pgvector's <=> (cosine distance) operator for ANN search.
    """
    __tablename__ = "face_embeddings"

    id = Column(UUID(as_uuid=False), primary_key=True, default=gen_uuid)
    visitor_id = Column(UUID(as_uuid=False), ForeignKey("visitors.id", ondelete="CASCADE"), nullable=False, index=True)
    tenant_id = Column(UUID(as_uuid=False), nullable=False, index=True)  # denormalised for fast scoped search
    embedding = Column(Vector(512), nullable=False)
    photo_url = Column(Text)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    visitor = relationship("Visitor", back_populates="embeddings")

    __table_args__ = (
        # IVFFlat index — build after loading initial data with: CREATE INDEX CONCURRENTLY
        # Index("ix_face_embeddings_ivfflat", "embedding",
        #       postgresql_using="ivfflat",
        #       postgresql_with={"lists": 100},
        #       postgresql_ops={"embedding": "vector_cosine_ops"}),
    )


# ── Visit (check-in / check-out record) ───────────────────
class Visit(TimestampMixin, Base):
    __tablename__ = "visits"

    id = Column(UUID(as_uuid=False), primary_key=True, default=gen_uuid)
    tenant_id = Column(UUID(as_uuid=False), ForeignKey("tenants.id", ondelete="CASCADE"), nullable=False, index=True)
    visitor_id = Column(UUID(as_uuid=False), ForeignKey("visitors.id", ondelete="CASCADE"), nullable=False, index=True)
    location_id = Column(UUID(as_uuid=False), ForeignKey("locations.id"), nullable=True)
    host_user_id = Column(UUID(as_uuid=False), ForeignKey("users.id"), nullable=True)
    checked_in_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    checked_out_at = Column(DateTime(timezone=True))
    purpose = Column(String(255))
    badge_url = Column(Text)  # generated badge S3 key
    nda_signed = Column(Boolean, default=False)
    ai_match_confidence = Column(Float)  # 0–1 from face match
    status = Column(
        Enum("active", "checked_out", "no_show", name="visit_status_enum"),
        default="active",
        nullable=False,
    )
    notes = Column(Text)

    visitor = relationship("Visitor", back_populates="visits")
    location = relationship("Location", back_populates="visits")

    __table_args__ = (
        Index("ix_visits_tenant_date", "tenant_id", "checked_in_at"),
    )
