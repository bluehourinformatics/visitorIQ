"""create invites table

Revision ID: e7273b8406e0
Revises: fec25ee00585
Create Date: 2026-03-25 14:55:15.816576

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'e7273b8406e0'
down_revision: Union[str, Sequence[str], None] = 'fec25ee00585'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.create_table(
        "invites",
        sa.Column("id", sa.String(), primary_key=True),
        sa.Column("tenant_id", sa.String(), nullable=False),
        sa.Column("email", sa.String(), nullable=False),
        sa.Column("role", sa.String(), nullable=False),

        sa.Column("token", sa.String(), nullable=False, unique=True),

        sa.Column("is_used", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=False),

        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
    )

    # 🔥 Useful indexes
    op.create_index("ix_invites_tenant_email", "invites", ["tenant_id", "email"])
    op.create_index("ix_invites_token", "invites", ["token"], unique=True)


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_index("ix_invites_token", table_name="invites")
    op.drop_index("ix_invites_tenant_email", table_name="invites")
    op.drop_table("invites")
