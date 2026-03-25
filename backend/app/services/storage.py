import mimetypes
from typing import Optional

import boto3
import structlog
from botocore.exceptions import ClientError

from app.core.config import settings

logger = structlog.get_logger()


class StorageService:
    def __init__(self):
        self._client = boto3.client(
            "s3",
            endpoint_url=settings.S3_ENDPOINT_URL,
            aws_access_key_id=settings.S3_ACCESS_KEY,
            aws_secret_access_key=settings.S3_SECRET_KEY,
        )

    async def upload_file(self, bucket: str,
        key: str,
        data: bytes,
        content_type: Optional[str] = None,
        public: bool = False):
        if content_type is None:
            content_type = mimetypes.guess_type(key)[0] or "application/octet-stream"

        extra_args: dict = {"ContentType": content_type}
        if public:
            extra_args["ACL"] = "public-read"

        try:
            self._client.put_object(Bucket=bucket, Key=key, Body=data, **extra_args)
            logger.debug("storage.upload.ok", bucket=bucket, key=key)
            return f"{settings.S3_ENDPOINT_URL}/{bucket}/{key}"
        except ClientError as exc:
            logger.error("storage.upload.error", bucket=bucket, key=key, error=str(exc))
            raise

    def presigned_url(self, bucket: str, key: str, expires: int = 3600) -> str:
        """Generate a presigned GET URL."""
        return self._client.generate_presigned_url(
            "get_object",
            Params={"Bucket": bucket, "Key": key},
            ExpiresIn=expires,
        )

    async def delete(self, bucket: str, key: str) -> None:
        try:
            self._client.delete_object(Bucket=bucket, Key=key)
            logger.debug("storage.delete.ok", bucket=bucket, key=key)
        except ClientError as exc:
            logger.warning("storage.delete.error", bucket=bucket, key=key, error=str(exc))

    def ensure_buckets(self) -> None:
        """Create buckets if they don't exist (idempotent, called on startup)."""
        for bucket in [settings.S3_BUCKET_VISITORS, settings.S3_BUCKET_BADGES]:
            try:
                self._client.head_bucket(Bucket=bucket)
            except ClientError:
                self._client.create_bucket(Bucket=bucket)
                logger.info("storage.bucket.created", bucket=bucket)


