"""Tenant details update

Revision ID: 6a033d125e41
Revises: f701eed8dbdb
Create Date: 2026-03-24 16:10:27.181068

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = '6a033d125e41'
down_revision: Union[str, Sequence[str], None] = 'f701eed8dbdb'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    pass


def downgrade() -> None:
    """Downgrade schema."""
    pass
