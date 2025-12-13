from fastapi import APIRouter, Depends, HTTPException
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select
from ..database.db import get_session
from ..database.models import Equipment
from ..database.schemas import EquipmentCreate, EquipmentRead
from ..validators.equipment_validators import EquipmentValidator
from ..permissions.auth import require_role
from ..permissions.roles import Role
from ..notifications.notifier import notify

router = APIRouter()

@router.get("/", response_model=list[EquipmentRead])
async def list_equipment(session: AsyncSession = Depends(get_session)):
    res = await session.exec(select(Equipment))
    items = res.all()
    return [EquipmentRead(
        id=e.id, name=e.name, category=e.category, serial_number=e.serial_number,
        criticality=e.criticality, install_date=e.install_date, service_id=e.service_id, status=e.status
    ) for e in items]

@router.post("/", response_model=EquipmentRead)
async def create_equipment(payload: EquipmentCreate,
                           session: AsyncSession = Depends(get_session),
                           _: None = Depends(lambda: require_role({Role.admin, Role.tech}))):
    EquipmentValidator(**payload.dict(exclude_unset=True))
    eq = Equipment(**payload.dict())
    session.add(eq)
    await session.commit()
    await session.refresh(eq)
    notify("equipment.create", f"Equipment {eq.name} created")
    return EquipmentRead(
        id=eq.id, name=eq.name, category=eq.category, serial_number=eq.serial_number,
        criticality=eq.criticality, install_date=eq.install_date, service_id=eq.service_id, status=eq.status
    )
