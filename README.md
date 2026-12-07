# Cognitive Assessment Platform

A full-stack web application designed to support physician-supervised cognitive assessments, patient management, and longitudinal assessment tracking.

The project is being developed with input from a medical professional, with an emphasis on clinical usability, structured assessment workflows, and reliable patient data management.

## Current Features

- Doctor dashboard
- Patient registration and individual patient profiles
- Persistent patient storage using PostgreSQL
- REST API powered by FastAPI
- Automatic database-generated patient IDs
- Database-level duplicate patient detection
- Patient archival through soft deletion
- Automatic age calculation
- Date of birth and age validation
- Frontend and backend input validation
- Responsive user interface
- Interactive API documentation

## Planned Features

- Patient search and filtering
- Patient profile editing
- Archived patient recovery
- Doctor authentication and role-based authorization
- Interactive cognitive assessment modules
- Drawing capture and stroke replay
- Audio recording and transcription
- Automated scoring with physician review and overrides
- Longitudinal assessment history and visualization
- Report generation and export
- Offline functionality and synchronization
- Automated testing and additional security safeguards

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | HTML, CSS, JavaScript |
| Backend | Python, FastAPI |
| Database | PostgreSQL |
| Database Adapter | Psycopg 3 |
| Data Validation | Pydantic |
| Web Server | Uvicorn |
| Environment Configuration | python-dotenv |
| Version Control | Git, GitHub |

## System Architecture

```text
Frontend (HTML, CSS, JavaScript)
              ↕
       HTTP / REST API
              ↕
           FastAPI
              ↕
           Psycopg
              ↕
          PostgreSQL
```

The frontend communicates with the backend through REST API requests. FastAPI handles request validation and business logic, while PostgreSQL provides persistent storage and database-level integrity constraints.

Frontend files are served directly through FastAPI, eliminating the need for a separate frontend development server.

## Project Structure

```text
cognitive-assessment-platform/
├── backend/
│   ├── authentication/
│   ├── database/
│   │   ├── models/
│   │   ├── database.py
│   │   └── schema.sql
│   ├── routes/
│   ├── services/
│   └── server.py
├── frontend/
│   ├── assessments/
│   ├── assets/
│   ├── components/
│   ├── css/
│   ├── js/
│   └── pages/
├── data/
│   ├── database/
│   ├── exports/
│   └── uploads/
├── tests/
├── .env.example
├── .gitignore
├── requirements.txt
├── LICENSE
└── README.md
```

## Database Design

The current database contains a `patients` table with the following attributes:

| Attribute | Data Type | Description |
|---|---|---|
| id | BIGINT | Automatically generated primary key |
| name | VARCHAR(255) | Patient's full name |
| dob | DATE | Date of birth |
| gender | VARCHAR(50) | Gender |
| education | VARCHAR(100) | Education level |
| diagnosis | TEXT | Optional existing diagnosis |
| created_at | TIMESTAMPTZ | Registration timestamp |
| archived_at | TIMESTAMPTZ | Archival timestamp |

### Data Integrity

- Patient IDs are generated automatically by PostgreSQL.
- Patient age is calculated dynamically from the date of birth.
- A partial unique index prevents duplicate active records based on normalized names and dates of birth.
- Patient removal is implemented through soft deletion to preserve stored records.
- Date of birth validation rejects future dates and dates exceeding the configured maximum human lifespan.

The current duplicate detection rule is intended for prototype development. A dedicated patient identification system will be required for clinical use.

## Installation

### Prerequisites

- Python 3.12 or 3.13 recommended
- PostgreSQL 17
- Git

The following instructions are intended for local development, primarily on macOS.

### 1. Clone the Repository

Clone this repository using Git and navigate to the project root directory.

### 2. Install PostgreSQL

For macOS users with Homebrew:

```bash
brew install postgresql@17
```

Start PostgreSQL:

```bash
brew services start postgresql@17
```

Add PostgreSQL to the current terminal's PATH:

```bash
export PATH="$(brew --prefix postgresql@17)/bin:$PATH"
```

Verify the installation:

```bash
psql --version
```

If PostgreSQL is already installed and running, skip this step.

### 3. Create a Virtual Environment

From the project root:

```bash
python3 -m venv .venv
```

Activate the virtual environment on macOS or Linux:

```bash
source .venv/bin/activate
```

On Windows PowerShell:

```powershell
.venv\Scripts\Activate.ps1
```

### 4. Install Dependencies

```bash
python -m pip install -r requirements.txt
```

### 5. Configure PostgreSQL

Connect to PostgreSQL using an administrator account:

```bash
psql postgres
```

Create a dedicated database user:

```sql
CREATE ROLE cognitive_app LOGIN;
```

Set a password:

```sql
\password cognitive_app
```

Create the application database:

```sql
CREATE DATABASE cognitive_assessment
OWNER cognitive_app;
```

Exit PostgreSQL:

```sql
\q
```

If the database and user already exist, skip their creation.

### 6. Configure Environment Variables

Create a `.env` file using `.env.example` as a template:

```bash
cp .env.example .env
```

Configure the environment variables:

```dotenv
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=cognitive_assessment
DB_USER=cognitive_app
DB_PASSWORD=your_password
```

Replace `your_password` with your PostgreSQL password.

The `.env` file contains private credentials and must not be committed to version control.

### 7. Initialize the Database

From the project root, execute the database schema:

```bash
psql -h 127.0.0.1 -U cognitive_app -d cognitive_assessment -W -v ON_ERROR_STOP=1 -f backend/database/schema.sql
```

Enter your PostgreSQL password when prompted.

This initializes the patients table and its associated database constraints.

If upgrading an existing prototype database containing duplicate active patients, resolve those duplicates before creating the unique index.

### 8. Run the Application

Ensure PostgreSQL is running and the Python virtual environment is activated.

Start FastAPI:

```bash
python -m uvicorn backend.server:app --reload
```

Open the application in your browser:

http://127.0.0.1:8000/app/pages/index.html

A separate frontend server is not required.

### 9. Verify the Installation

Check the backend and database connection:

http://127.0.0.1:8000/health

Expected response:

```json
{
    "server": "running",
    "database": "connected"
}
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Application status |
| GET | `/health` | Database connectivity check |
| GET | `/patients` | Retrieve active patients |
| GET | `/patients/{patient_id}` | Retrieve an individual active patient |
| POST | `/patients` | Register a new patient |
| DELETE | `/patients/{patient_id}` | Archive a patient |

Interactive Swagger API documentation is available at:

http://127.0.0.1:8000/docs

### API Response Codes

| Status Code | Description |
|---|---|
| 200 OK | Request completed successfully |
| 201 Created | Patient registered successfully |
| 204 No Content | Patient archived successfully |
| 404 Not Found | Patient does not exist or is archived |
| 409 Conflict | Duplicate active patient detected |
| 422 Unprocessable Entity | Input validation failed |
| 503 Service Unavailable | Database unavailable during health check |

## Development Workflow

### Starting the Development Environment

On macOS with Homebrew, run:

```bash
brew services start postgresql@17
source .venv/bin/activate
python -m uvicorn backend.server:app --reload
```

Access the application at:

http://127.0.0.1:8000/app/pages/index.html

### Stopping the Development Environment

Stop FastAPI by pressing `Ctrl + C` in the running terminal.

Then stop PostgreSQL:

```bash
brew services stop postgresql@17
```

Optionally deactivate the Python virtual environment:

```bash
deactivate
```

Stopping the development services does not delete stored database records.

## Development Status

This project is currently under active development.

The initial patient management system, REST API, database integration, duplicate detection, patient archival, and input validation have been implemented.

Patient search, profile editing, authentication, cognitive assessment modules, physician review, and reporting remain under development.

## Privacy and Clinical Disclaimer

This application is a development prototype and has not been clinically validated. It is not intended to provide medical diagnoses or replace professional clinical judgment.

It is not an official implementation of a standardized cognitive assessment instrument.

Only fictional patient data should be used during development.

Authentication, authorization, audit logging, secure data handling, and appropriate privacy safeguards must be implemented before handling real patient information.

Database credentials, private patient records, recordings, database backups, and generated reports must not be committed to the public repository.

## License

See the [LICENSE](LICENSE) file for licensing information.