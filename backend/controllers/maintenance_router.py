from fastapi import APIRouter, Depends, HTTPException
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select
from datetime import datetime
from ..database.db import get_session
from ..database.models import MaintenanceEvent, Equipment
from ..database.schemas import MaintenanceCreate, MaintenanceRead
from ..validators.maintenance_validators import MaintenanceValidator
from ..permissions.auth import require_role
from ..permissions.roles import Role
from ..notifications.notifier import notify

router = APIRouter()

@router.get("/", response_model=list[MaintenanceRead])
async def list_events(session: AsyncSession = Depends(get_session)):
    res = await session.exec(select(MaintenanceEvent))
    return res.all()

@router.post("/", response_model=MaintenanceRead)
async def create_event(payload: MaintenanceCreate,
                       session: AsyncSession = Depends(get_session),
                       _: None = Depends(lambda: require_role({Role.admin, Role.tech}))):
    MaintenanceValidator(type=payload.type, start_time=payload.start_time, end_time=payload.end_time)
    # ensure equipment exists
    eq = await session.get(Equipment, payload.equipment_id)
    if not eq:
        raise HTTPException(status_code=404, detail="Equipment not found")
    ev = MaintenanceEvent(**payload.dict())
    # auto downtime if end_time set
    if ev.end_time and ev.start_time and (ev.end_time >= ev.start_time) and (not ev.downtime_minutes or ev.downtime_minutes <= 0):
        ev.downtime_minutes = int((ev.end_time - ev.start_time).total_seconds() / 60)
    session.add(ev)
    await session.commit()
    await session.refresh(ev)
    notify("maintenance.create", f"Event {ev.id} for eq {ev.equipment_id}")
    return ev
