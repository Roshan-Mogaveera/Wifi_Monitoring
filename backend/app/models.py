from datetime import datetime
from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    Boolean,
    Text,
    DateTime,
    ForeignKey,
)
from sqlalchemy.orm import relationship
from app.database import Base


class Setting(Base):
    """Application configuration and key-value state settings."""

    __tablename__ = "settings"

    key = Column(String(100), primary_key=True, index=True)
    value_json = Column(Text, nullable=True)


class Location(Base):
    """Named physical zones, rooms, or coordinates within a monitored facility."""

    __tablename__ = "locations"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(150), unique=True, nullable=False, index=True)
    description = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    measurements = relationship("Measurement", back_populates="location")


class Measurement(Base):
    """
    Wi-Fi telemetry samples and network performance metrics.
    All measurement metric columns are nullable so missing/unsupported data is representable.
    """

    __tablename__ = "measurements"

    id = Column(Integer, primary_key=True, autoincrement=True)
    location_id = Column(
        Integer, ForeignKey("locations.id", ondelete="SET NULL"), nullable=True
    )
    recorded_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    is_simulated = Column(Boolean, default=False, nullable=False)

    # Wi-Fi RF Metrics (Nullable)
    ssid = Column(String(100), nullable=True)
    bssid = Column(String(32), nullable=True)
    signal_percent = Column(Integer, nullable=True)
    rssi_dbm = Column(Integer, nullable=True)
    rssi_is_estimated = Column(Boolean, default=False, nullable=True)
    band = Column(String(20), nullable=True)
    channel = Column(Integer, nullable=True)
    radio_type = Column(String(50), nullable=True)
    adapter_name = Column(String(150), nullable=True)
    link_speed_mbps = Column(Float, nullable=True)
    connection_status = Column(String(50), nullable=True)

    # Latency & Throughput Metrics (Nullable)
    latency_min_ms = Column(Float, nullable=True)
    latency_avg_ms = Column(Float, nullable=True)
    latency_max_ms = Column(Float, nullable=True)
    packet_loss_pct = Column(Float, nullable=True)
    ping_target = Column(String(150), nullable=True)
    ping_count = Column(Integer, nullable=True)
    download_mbps = Column(Float, nullable=True)
    upload_mbps = Column(Float, nullable=True)
    notes = Column(Text, nullable=True)

    # Relationships
    location = relationship("Location", back_populates="measurements")
    markers = relationship("Marker", back_populates="measurement")
    issues = relationship("Issue", back_populates="measurement")


class FloorPlan(Base):
    """Floor plans and architectural maps for indoor positioning and heatmaps."""

    __tablename__ = "floor_plans"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(150), nullable=False)
    image_path = Column(String(500), nullable=False)
    width_px = Column(Integer, nullable=True)
    height_px = Column(Integer, nullable=True)
    uploaded_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    markers = relationship("Marker", back_populates="floor_plan", cascade="all, delete-orphan")


class Marker(Base):
    """Position markers placed on a floor plan referencing Wi-Fi measurements."""

    __tablename__ = "markers"

    id = Column(Integer, primary_key=True, autoincrement=True)
    floor_plan_id = Column(
        Integer, ForeignKey("floor_plans.id", ondelete="CASCADE"), nullable=False
    )
    measurement_id = Column(
        Integer, ForeignKey("measurements.id", ondelete="SET NULL"), nullable=True
    )
    x_pct = Column(Float, nullable=False)
    y_pct = Column(Float, nullable=False)

    floor_plan = relationship("FloorPlan", back_populates="markers")
    measurement = relationship("Measurement", back_populates="markers")


class Issue(Base):
    """Wi-Fi dead zones, co-channel interference, or severe latency anomalies."""

    __tablename__ = "issues"

    id = Column(Integer, primary_key=True, autoincrement=True)
    measurement_id = Column(
        Integer, ForeignKey("measurements.id", ondelete="CASCADE"), nullable=True
    )
    category = Column(String(100), nullable=False)  # e.g., 'dead_zone', 'high_latency'
    severity = Column(String(30), nullable=False)  # e.g., 'critical', 'warning', 'info'
    score = Column(Float, nullable=True)
    reason = Column(Text, nullable=False)
    suggested_action = Column(Text, nullable=True)
    detected_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    measurement = relationship("Measurement", back_populates="issues")


class Report(Base):
    """Generated network experience audits, executive summaries, and PDF exports."""

    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, autoincrement=True)
    title = Column(String(200), nullable=False)
    file_path = Column(String(500), nullable=False)
    ai_summary = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
