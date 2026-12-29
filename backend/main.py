from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.controllers.equipment_router import router as equipment_router
from backend.controllers.maintenance_router import router as maintenance_router
from backend.controllers.analytics_router import router as analytics_router
from backend.controllers.exports_router import router as exports_router
from backend.controllers.audit_router import router as audit_router
from backend.controllers.services_router import router as services_router

app = FastAPI(title="GMAO Biomédicale")

# Configuration CORS pour autoriser GitHub Pages (et le local)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://jeangelus37-lgtm.github.io",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Route racine pour vérifier que l'API est en ligne (évite le 404 sur /)
@app.get("/")
def read_root():
    return {"status": "ok", "message": "API GMAO Biomédicale opérationnelle"}

# Inclusion des routers
app.include_router(equipment_router, prefix="/equipment", tags=["Equipment"])
app.include_router(maintenance_router, prefix="/maintenance", tags=["Maintenance"])
app.include_router(analytics_router, prefix="/analytics", tags=["Analytics"])
app.include_router(exports_router, prefix="/exports", tags=["Exports"])
app.include_router(audit_router, prefix="/audit", tags=["Audit"])
app.include_router(services_router, prefix="/services", tags=["Services"])
