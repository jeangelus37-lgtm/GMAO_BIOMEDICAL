from fastapi import APIRouter, Depends
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select
from backend.database.db import get_session
from backend.database.models import Service

router = APIRouter()

@router.get("/", response_model=list[Service])
async def list_services(session: AsyncSession = Depends(get_session)):
    res = await session.exec(select(Service))
    return res.all()
