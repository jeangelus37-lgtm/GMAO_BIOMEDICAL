from pydantic import BaseModel, validator

CRIT = {"A", "B", "C", "D", "E"}

class EquipmentValidator(BaseModel):
    name: str
    category: str
    serial_number: str
    criticality: str

    @validator("criticality")
    def valid_criticality(cls, v):
        if v not in CRIT:
            raise ValueError("criticality must be one of A,B,C,D,E")
        return v
