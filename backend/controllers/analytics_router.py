from fastapi import APIRouter, Depends, Query
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select
from datetime import datetime
from backend.database.db import get_session
from backend.database.models import MaintenanceEvent
from backend.database.schemas import MTBFResponse, MTTRResponse, WeibullParams, ParetoItem

from ..core.reliability import mtbf_from_failures, mttr_from_repairs, weibull_params, pareto_failure_modes

router = APIRouter()

@router.get("/mtbf", response_model=MTBFResponse)
async def mtbf_equipment(equipment_id: int, session: AsyncSession = Depends(get_session)):
    res = await session.exec(select(MaintenanceEvent).where(
        (MaintenanceEvent.equipment_id == equipment_id) & (MaintenanceEvent.type == "corrective")
    ))
    evs = res.all()
    failure_times = [e.start_time for e in evs if isinstance(e.start_time, datetime)]
    return MTBFResponse(mtbf_hours=mtbf_from_failures(failure_times), failures_count=len(failure_times))

@router.get("/mttr", response_model=MTTRResponse)
async def mttr_equipment(equipment_id: int, session: AsyncSession = Depends(get_session)):
    res = await session.exec(select(MaintenanceEvent).where(MaintenanceEvent.equipment_id == equipment_id))
    evs = res.all()
    pairs = [(e.end_time, e.start_time) for e in evs if e.end_time and e.start_time]
    return MTTRResponse(mttr_hours=mttr_from_repairs(pairs), repairs_count=len(pairs))

@router.get("/weibull", response_model=WeibullParams)
async def weibull_equipment(equipment_id: int, session: AsyncSession = Depends(get_session)):
    res = await session.exec(select(MaintenanceEvent).where(
        (MaintenanceEvent.equipment_id == equipment_id) & (MaintenanceEvent.type == "corrective")
    ))
    evs = res.all()
    # approximate times to failure from event intervals (requires historical)
    times = []
    evs_sorted = sorted(evs, key=lambda e: e.start_time)
    for i in range(1, len(evs_sorted)):
        dt_h = (evs_sorted[i].start_time - evs_sorted[i-1].start_time).total_seconds() / 3600
        if dt_h > 0:
            times.append(dt_h)
    k, lam = weibull_params(times)
    return WeibullParams(shape_k=k, scale_lambda=lam)

@router.get("/pareto", response_model=list[ParetoItem])
async def pareto_failures(session: AsyncSession = Depends(get_session), top: int = Query(10, ge=1, le=100)):
    res = await session.exec(select(MaintenanceEvent))
    modes = [e.failure for e in res.all() if e.failure]
    data = pareto_failure_modes(modes)
    return data[:top]
