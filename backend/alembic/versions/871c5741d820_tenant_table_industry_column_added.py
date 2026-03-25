"""Tenant table industry column added

Revision ID: 871c5741d820
Revises: 10cc24dc0e9e
Create Date: 2026-03-24 16:48:06.160789

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '871c5741d820'
down_revision: Union[str, Sequence[str], None] = '10cc24dc0e9e'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    print("Upgrading Tenant Table")
    op.add_column('tenants', sa.Column('industry', sa.String(length=255), nullable=True))


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('tenants', 'industry')
