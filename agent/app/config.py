from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path


class AgentSettings(BaseSettings):
    """Configuration settings for WiFiSense Agent."""

    AGENT_TOKEN: str = "wifisense-foundation-secure-token-2026"
    AGENT_HOST: str = "127.0.0.1"
    AGENT_PORT: int = 8765

    model_config = SettingsConfigDict(
        env_file=(
            str(Path(__file__).resolve().parent.parent / ".env"),
            str(Path(__file__).resolve().parent.parent.parent / ".env"),
            ".env",
        ),
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = AgentSettings()
