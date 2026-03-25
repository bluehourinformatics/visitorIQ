"""Tenant table update

Revision ID: 566a5a5890ed
Revises: 6a033d125e41
Create Date: 2026-03-24 16:40:09.043279

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '566a5a5890ed'
down_revision: Union[str, Sequence[str], None] = '6a033d125e41'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    print("Upgrading Tenant Table")
    op.add_column('tenants', sa.Column('size', sa.String(length=50), nullable=True))
    op.add_column('tenants', sa.Column('address', sa.Text(), nullable=True))
    op.add_column('tenants', sa.Column('city', sa.String(length=100), nullable=True))
    op.add_column('tenants', sa.Column('country', sa.String(length=100), nullable=True))


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('tenants', 'country')
    op.drop_column('tenants', 'city')
    op.drop_column('tenants', 'address')
    op.drop_column('tenants', 'size')
