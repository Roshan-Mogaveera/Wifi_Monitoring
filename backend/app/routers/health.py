from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import text
from app.database import get_db
from app.config import settings
from app.schemas import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse)
def get_backend_health(db: Session = Depends(get_db)):
    """
    Backend system health check.
    Executes a real trivial DB query to verify database connectivity.
    """
    db_status = "ok"
    try:
        db.execute(text("SELECT 1"))
    except Exception:
        db_status = "error"

    is_healthy = db_status == "ok"
    return HealthResponse(
        status="ok" if is_healthy else "degraded",
        service="wifisense-backend",
        version="0.1.0",
        database=db_status,
        ai_configured=settings.ai_configured,
    )
