# Lancer le backend FastAPI
Start-Process powershell -ArgumentList @"
    -NoExit -Command `
    cd D:\GMAO_BIOMEDICAL; `
    .\backend\venv311\Scripts\Activate.ps1; `
    python -m uvicorn backend.main:app --reload --port 8000
"@

# Lancer le frontend React avec Vite
Start-Process powershell -ArgumentList @"
    -NoExit -Command `
    cd D:\GMAO_BIOMEDICAL\frontend; `
    npm run dev
"@
