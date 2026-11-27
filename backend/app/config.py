from typing import Optional
from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict


class BackendSettings(BaseSettings):
    """WiFiSense Backend settings loaded from environment or .env files."""

    AGENT_URL: str = "http://127.0.0.1:8765"
    AGENT_TOKEN: str = "wifisense-foundation-secure-token-2026"
    DATABASE_URL: str = "sqlite:///./wifisense.db"
    FRONTEND_ORIGIN: str = "http://localhost:5173"

    # Groq LLM Configuration (Phase 3)
    GROQ_API_KEY: Optional[str] = None
    GROQ_MODEL: str = "qwen/qwen3.8-27b"

    @property
    def ai_configured(self) -> bool:
        """Return True if Groq API key is configured."""
        return bool(self.GROQ_API_KEY and self.GROQ_API_KEY.strip())

    model_config = SettingsConfigDict(
        env_file=(
            str(Path(__file__).resolve().parent.parent / ".env"),
            str(Path(__file__).resolve().parent.parent.parent / ".env"),
            ".env",
        ),
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = BackendSettings()
