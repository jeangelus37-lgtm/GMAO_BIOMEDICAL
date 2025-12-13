from fastapi import APIRouter, Depends
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select
from backend.database.db import get_session
from backend.database.models import AuditEvent

router = APIRouter()

@router.get("/", response_model=list[AuditEvent])
async def list_audit(session: AsyncSession = Depends(get_session)):
    res = await session.exec(select(AuditEvent))
    return res.all()
