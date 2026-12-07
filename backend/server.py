from pathlib import Path

import psycopg

from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles

from backend.database.database import get_connection
from backend.routes.patients import router as patients_router


app = FastAPI(
    title="Cognitive Assessment Platform",
    description="Backend API for cognitive assessments",
    version="0.1.0"
)


# Register API routes

app.include_router(patients_router)


# Home endpoint

@app.get("/")
def home():

    return {
        "application": "Cognitive Assessment Platform",
        "status": "running"
    }


# Database health check

@app.get("/health")
def health_check():

    try:

        with get_connection() as connection:

            with connection.cursor() as cursor:

                cursor.execute("SELECT 1")

        return {
            "server": "running",
            "database": "connected"
        }

    except psycopg.Error:

        raise HTTPException(
            status_code=503,
            detail="Database unavailable"
        )


# Serve frontend files

BASE_DIR = Path(__file__).resolve().parents[1]

app.mount(
    "/app",
    StaticFiles(directory=BASE_DIR / "frontend"),
    name="frontend"
)
