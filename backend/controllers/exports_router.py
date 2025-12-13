from fastapi import APIRouter, Depends, Response
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlmodel import select
import io, csv
from openpyxl import Workbook
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from backend.database.db import get_session
from backend.database.models import Equipment, MaintenanceEvent

router = APIRouter()

@router.get("/csv/equipment")
async def export_equipment_csv(session: AsyncSession = Depends(get_session)):
    res = await session.exec(select(Equipment))
    items = res.all()
    buf = io.StringIO()
    w = csv.writer(buf)
    w.writerow(["id","name","category","serial_number","criticality","status","install_date","service_id"])
    for e in items:
        w.writerow([e.id, e.name, e.category, e.serial_number, e.criticality, e.status, e.install_date, e.service_id])
    return Response(buf.getvalue(), media_type="text/csv")

@router.get("/excel/maintenance")
async def export_maintenance_xlsx(session: AsyncSession = Depends(get_session)):
    res = await session.exec(select(MaintenanceEvent))
    items = res.all()
    wb = Workbook()
    ws = wb.active
    ws.title = "Maintenance"
    ws.append(["id","equipment_id","type","start_time","end_time","downtime_minutes","failure","cause","action","cost"])
    for e in items:
        ws.append([e.id, e.equipment_id, e.type, str(e.start_time), str(e.end_time), e.downtime_minutes, e.failure, e.cause, e.action, e.cost])
    bio = io.BytesIO()
    wb.save(bio)
    return Response(content=bio.getvalue(), media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")

@router.get("/pdf/summary")
async def export_summary_pdf(session: AsyncSession = Depends(get_session)):
    eq_count = (await session.exec(select(Equipment))).all()
    mt_count = (await session.exec(select(MaintenanceEvent))).all()
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=A4)
    c.setTitle("GMAO Biomédicale - Résumé")
    c.drawString(72, 800, "Résumé GMAO (demo)")
    c.drawString(72, 780, f"Équipements: {len(eq_count)}")
    c.drawString(72, 760, f"Interventions: {len(mt_count)}")
    c.showPage()
    c.save()
    return Response(content=buf.getvalue(), media_type="application/pdf")
