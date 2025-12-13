from typing import Optional
from datetime import datetime, date
from sqlmodel import SQLModel, Field

class Equipment(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    category: str
    serial_number: str
    criticality: str  # A-E
    status: str = "active"  # active/down/maintenance
    install_date: Optional[date] = None
    service_id: Optional[int] = Field(default=None, foreign_key="service.id")

class Service(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    code: Optional[str] = None

class MaintenanceEvent(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    equipment_id: int = Field(foreign_key="equipment.id")
    type: str  # preventive/corrective/predictive
    start_time: datetime
    end_time: Optional[datetime] = None
    downtime_minutes: Optional[int] = 0
    description: Optional[str] = None
    cost: Optional[float] = 0.0
    failure: Optional[str] = None  # failure mode (AMDEC hook)
    cause: Optional[str] = None
    action: Optional[str] = None

class Document(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    equipment_id: Optional[int] = Field(default=None, foreign_key="equipment.id")
    path: str
    type: str  # manual/procedure/certificate/report

class StockItem(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    sku: Optional[str] = None
    quantity: int = 0
    min_threshold: int = 0
    location: Optional[str] = None

class AuditEvent(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    category: str  # rule/permission/maintenance/stock
    message: str
    severity: str = "info"  # info/warn/error
