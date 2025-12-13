from pydantic import BaseModel, validator
from datetime import datetime

class MaintenanceValidator(BaseModel):
    type: str
    start_time: datetime
    end_time: datetime | None = None

    @validator("type")
    def valid_type(cls, v):
        if v not in {"preventive", "corrective", "predictive"}:
            raise ValueError("type must be preventive/corrective/predictive")
        return v

    @validator("end_time")
    def end_after_start(cls, v, values):
        if v and "start_time" in values and v < values["start_time"]:
            raise ValueError("end_time must be >= start_time")
        return v
