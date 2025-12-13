from fastapi import FastAPI
from backend.controllers.equipment_router import router as equipment_router
from backend.controllers.maintenance_router import router as maintenance_router
from backend.controllers.analytics_router import router as analytics_router
from backend.controllers.exports_router import router as exports_router
from backend.controllers.audit_router import router as audit_router
from backend.controllers.services_router import router as services_router

app = FastAPI(title="GMAO Biomédicale")

# Inclusion des routers
app.include_router(equipment_router, prefix="/equipment", tags=["Equipment"])
app.include_router(maintenance_router, prefix="/maintenance", tags=["Maintenance"])
app.include_router(analytics_router, prefix="/analytics", tags=["Analytics"])
app.include_router(exports_router, prefix="/exports", tags=["Exports"])
app.include_router(audit_router, prefix="/audit", tags=["Audit"])
app.include_router(services_router, prefix="/services", tags=["Services"])
