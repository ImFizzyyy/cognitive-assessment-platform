
CREATE TABLE IF NOT EXISTS patients (

    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    name VARCHAR(255) NOT NULL
        CHECK (length(trim(name)) > 0),

    dob DATE NOT NULL,

    gender VARCHAR(50),

    education VARCHAR(100),

    diagnosis TEXT,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    archived_at TIMESTAMPTZ

);


/* Update existing databases */

ALTER TABLE patients
ADD COLUMN IF NOT EXISTS archived_at TIMESTAMPTZ;


/* Prevent duplicate active patients */

CREATE UNIQUE INDEX IF NOT EXISTS
    unique_active_patient_identity
ON patients (
    LOWER(TRIM(name)),
    dob
)
WHERE archived_at IS NULL;
