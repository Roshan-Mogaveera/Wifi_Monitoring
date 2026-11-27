from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import init_db
from app.routers import health, agent, telemetry, ai


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan context: initialize database schema on startup."""
    init_db()
    yield


app = FastAPI(
    title="WiFiSense Backend API",
    description="Core backend service for WiFiSense AI network telemetry and analysis",
    version="0.2.0",
    lifespan=lifespan,
)

# CORS configuration: strict access control allowing FRONTEND_ORIGIN
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_ORIGIN, "http://127.0.0.1:5173", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount API Routers under /api
app.include_router(health.router, prefix="/api")
app.include_router(agent.router, prefix="/api")
app.include_router(telemetry.router, prefix="/api")
app.include_router(ai.router, prefix="/api")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)
