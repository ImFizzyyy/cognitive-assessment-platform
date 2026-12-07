
from fastapi import APIRouter, HTTPException, Response
from psycopg.errors import UniqueViolation

from backend.database.database import get_connection

from backend.database.models.patient import (
    PatientCreate,
    PatientResponse
)


router = APIRouter(
    prefix="/patients",
    tags=["Patients"]
)


# ========================================
# Retrieve all active patients
# ========================================

@router.get("", response_model=list[PatientResponse])
def get_patients():

    with get_connection() as connection:

        with connection.cursor() as cursor:

            cursor.execute("""
                SELECT *
                FROM patients
                WHERE archived_at IS NULL
                ORDER BY id
            """)

            return cursor.fetchall()


# ========================================
# Retrieve an individual patient
# ========================================

@router.get("/{patient_id}", response_model=PatientResponse)
def get_patient(patient_id: int):

    with get_connection() as connection:

        with connection.cursor() as cursor:

            cursor.execute("""
                SELECT *
                FROM patients
                WHERE id = %s
                AND archived_at IS NULL
            """, (patient_id,))

            patient = cursor.fetchone()

    if patient is None:

        raise HTTPException(
            status_code=404,
            detail="Patient not found."
        )

    return patient


# ========================================
# Register a new patient
# ========================================

@router.post(
    "",
    response_model=PatientResponse,
    status_code=201
)
def create_patient(patient: PatientCreate):

    try:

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

    except UniqueViolation as error:

        if error.diag.constraint_name == \
                "unique_active_patient_identity":

            raise HTTPException(
                status_code=409,
                detail=(
                    "A patient with the same name and "
                    "date of birth already exists."
                )
            ) from error

        raise


# ========================================
# Remove a patient (soft deletion)
# ========================================

@router.delete(
    "/{patient_id}",
    status_code=204
)
def remove_patient(patient_id: int):

    with get_connection() as connection:

        with connection.cursor() as cursor:

            cursor.execute("""
                UPDATE patients
                SET archived_at = CURRENT_TIMESTAMP
                WHERE id = %s
                AND archived_at IS NULL
                RETURNING id
            """, (patient_id,))

            removed_patient = cursor.fetchone()

    if removed_patient is None:

        raise HTTPException(
            status_code=404,
            detail="Patient not found."
        )

    return Response(status_code=204)
