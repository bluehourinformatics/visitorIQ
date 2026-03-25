"""phone and job title added in User table

Revision ID: fec25ee00585
Revises: 871c5741d820
Create Date: 2026-03-25 12:11:01.935018

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'fec25ee00585'
down_revision: Union[str, Sequence[str], None] = '871c5741d820'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column('users', sa.Column('phone', sa.String(length=20), nullable=True))
    op.add_column('users', sa.Column('job_title', sa.String(length=255), nullable=True))


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column('users', 'phone')
    op.drop_column('users', 'job_title')
