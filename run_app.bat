@echo off
echo ==============================================
echo Starting Medical Report Management System
echo ==============================================

echo Starting FastAPI Backend...
start cmd /k "cd backend && pip install -r requirements.txt && uvicorn main:app --reload --port 8000"

echo Starting React Frontend...
start cmd /k "cd frontend && npm install && npm run dev"

echo.
echo Both servers are starting in separate windows.
echo Frontend will be available at: http://localhost:5173
echo Backend API will be at: http://localhost:8000
echo ==============================================
