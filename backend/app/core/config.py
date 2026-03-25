from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    #APP
    ENVIRONMENT: str = "development"
    SECRET_KEY: str = "change-me-in-production"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7
    ALLOWED_HOSTS: List[str] = ["*"]
    CORS_ORIGINS: List[str] = ["http://localhost:5173"]

    #Database
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5433/contract_intelligence"
    #"postgresql://neondb_owner:npg_JOhrbzRx9Mq4@ep-patient-pine-amedkoy0-pooler.c-5.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
    # ── Redis ─────────────────────────────────────────────
    REDIS_URL: str = "redis://localhost:6379/0"

    # ── S3 / MinIO ────────────────────────────────────────
    S3_ENDPOINT_URL: str = "http://localhost:9002"
    S3_ACCESS_KEY: str = "minioadmin"
    S3_SECRET_KEY: str = "minioadmin"
    S3_BUCKET_VISITORS: str = "vms-visitors"
    S3_BUCKET_BADGES: str = "vms-badges"

    # ── AI / DeepFace ─────────────────────────────────────
    DEEPFACE_MODEL: str = "Facenet512"  # 512-d embeddings
    DEEPFACE_DETECTOR: str = "retinaface"
    FACE_SIMILARITY_THRESHOLD: float = 0.40  # cosine distance cutoff

    # ── ClickHouse ────────────────────────────────────────
    CLICKHOUSE_HOST: str = "localhost"
    CLICKHOUSE_PORT: int = 9000
    CLICKHOUSE_DB: str = "vms_analytics"

    # ── Notifications ─────────────────────────────────────
    SENDGRID_API_KEY: str = ""
    SENDGRID_FROM_EMAIL: str = "noreply@vms.example.com"
    TWILIO_ACCOUNT_SID: str = ""
    TWILIO_AUTH_TOKEN: str = ""
    TWILIO_FROM_NUMBER: str = ""

    # ── Billing (Stripe) ──────────────────────────────────
    STRIPE_SECRET_KEY: str = ""
    STRIPE_WEBHOOK_SECRET: str = ""


settings = Settings()


