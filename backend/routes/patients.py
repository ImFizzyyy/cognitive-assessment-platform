
from fastapi import APIRouter, HTTPException

from backend.database.database import get_connection

from backend.database.models.patient import (
    PatientCreate,
    PatientResponse
)


router = APIRouter(
    prefix="/patients",
    tags=["Patients"]
)


# Retrieve all patients

@router.get("", response_model=list[PatientResponse])
def get_patients():

    with get_connection() as connection:

        with connection.cursor() as cursor:

            cursor.execute("""
                SELECT *
                FROM patients
                ORDER BY id
            """)

            return cursor.fetchall()


# Retrieve an individual patient

@router.get("/{patient_id}", response_model=PatientResponse)
def get_patient(patient_id: int):

    with get_connection() as connection:

        with connection.cursor() as cursor:

            cursor.execute("""
                SELECT *
                FROM patients
                WHERE id = %s
            """, (patient_id,))

            patient = cursor.fetchone()

    if patient is None:

        raise HTTPException(
            status_code=404,
            detail="Patient not found."
        )

    return patient


# Register a new patient

@router.post(
    "",
    response_model=PatientResponse,
    status_code=201
)
def create_patient(patient: PatientCreate):

    with get_connection() as connection:

        with connection.cursor() as cursor:

            cursor.execute("""
                INSERT INTO patients (
                    name,
                    dob,
                    gender,
                    education,
                    diagnosis
                )
                VALUES (%s, %s, %s, %s, %s)
                RETURNING *
            """, (
                patient.name,
                patient.dob,
                patient.gender,
                patient.education,
                patient.diagnosis
            ))

            new_patient = cursor.fetchone()

    return new_patient
