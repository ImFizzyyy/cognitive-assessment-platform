
import os
from pathlib import Path

import psycopg
from psycopg.rows import dict_row
from dotenv import load_dotenv


# Load environment variables

BASE_DIR = Path(__file__).resolve().parents[2]

load_dotenv(BASE_DIR / ".env")


# Connect to PostgreSQL

def get_connection():

    return psycopg.connect(
        host=os.environ["DB_HOST"],
        port=int(os.environ["DB_PORT"]),
        dbname=os.environ["DB_NAME"],
        user=os.environ["DB_USER"],
        password=os.environ["DB_PASSWORD"],
        row_factory=dict_row,
        connect_timeout=5
    )


# Test database connection

if __name__ == "__main__":

    with get_connection() as connection:

        with connection.cursor() as cursor:

            cursor.execute("SELECT * FROM patients")

            patients = cursor.fetchall()

            print("Database connection successful!\n")

            for patient in patients:
                print(patient)
