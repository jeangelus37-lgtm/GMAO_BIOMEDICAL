from typing import Optional, List
from datetime import datetime, date
from pydantic import BaseModel, Field

class EquipmentCreate(BaseModel):
    name: str
    category: str
    serial_number: str
    criticality: str
    install_date: Optional[date] = None
    service_id: Optional[int] = None

class EquipmentRead(EquipmentCreate):
    id: int
    status: str

class MaintenanceCreate(BaseModel):
    equipment_id: int
    type: str
    start_time: datetime
    end_time: Optional[datetime] = None
    downtime_minutes: Optional[int] = 0
    description: Optional[str] = None
    cost: Optional[float] = 0.0
    failure: Optional[str] = None
    cause: Optional[str] = None
    action: Optional[str] = None

class MaintenanceRead(MaintenanceCreate):
    id: int

class MTBFResponse(BaseModel):
    mtbf_hours: float = 0.0
    failures_count: int = 0

class MTTRResponse(BaseModel):
    mttr_hours: float = 0.0
    repairs_count: int = 0

class WeibullParams(BaseModel):
    shape_k: float = 0.0
    scale_lambda: float = 0.0

class ParetoItem(BaseModel):
    category: str
    count: int
    cum_percent: float

class RiskScore(BaseModel):
    equipment_id: int
    score: float = 0.0
    level: str = "low"
