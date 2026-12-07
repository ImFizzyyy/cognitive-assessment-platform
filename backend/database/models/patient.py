
from datetime import date, datetime, timedelta

from pydantic import BaseModel, ConfigDict, Field, field_validator


# Maximum verified human lifespan

MAX_AGE_DAYS = 44724


class PatientBase(BaseModel):

    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=1, max_length=255)

    dob: date

    gender: str | None = Field(default=None, max_length=50)

    education: str | None = Field(default=None, max_length=100)

    diagnosis: str | None = None


class PatientCreate(PatientBase):

    @field_validator("dob")
    @classmethod
    def validate_dob(cls, value: date):

        today = date.today()

        earliest_dob = today - timedelta(days=MAX_AGE_DAYS)

        if value > today:

            raise ValueError(
                "Date of birth cannot be in the future."
            )

        if value < earliest_dob:

            raise ValueError(
                "Date of birth exceeds the maximum allowed age."
            )

        return value


class PatientResponse(PatientBase):

    id: int

    created_at: datetime
