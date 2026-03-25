"""Tenant table update 2

Revision ID: 10cc24dc0e9e
Revises: 566a5a5890ed
Create Date: 2026-03-24 16:45:20.061253

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '10cc24dc0e9e'
down_revision: Union[str, Sequence[str], None] = '566a5a5890ed'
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
