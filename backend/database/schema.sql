CREATE TABLE IF NOT EXISTS patients (

    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,

    name VARCHAR(255) NOT NULL
        CHECK (length(trim(name)) > 0),

    dob DATE NOT NULL,

    gender VARCHAR(50),

    education VARCHAR(100),

    diagnosis TEXT,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT CURRENT_TIMESTAMP

);

INSERT INTO patients (
    name,
    dob,
    gender,
    education
)
VALUES
    ('Demo Patient A', '1950-01-10',
     'Male', 'Bachelor''s Degree'),

    ('Demo Patient B', '1962-05-20',
     'Female', 'High School'),

    ('Demo Patient C', '1970-03-15',
     'Male', 'Master''s Degree');

SELECT * FROM patients;