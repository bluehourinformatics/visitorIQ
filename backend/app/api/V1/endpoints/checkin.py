"""
Visitor check-in endpoint.

POST /api/v1/checkin
  - Accepts multipart form: visitor metadata + photo
  - Calls FaceService for recognition/embedding
  - Enqueues BullMQ jobs: face-embed, notify-host, badge-gen
  - Returns visit record immediately (async AI processing)
"""
import structlog
from fastapi import APIRouter

router = APIRouter(prefix="/checkin", tags=["check-in"])
logger = structlog.get_logger()

# @router.post("", response_model=CheckinResponse, status_code=status.HTTP_201_CREATED)