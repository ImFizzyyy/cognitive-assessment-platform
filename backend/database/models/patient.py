
from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator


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

        if value > date.today():
            raise ValueError("Date of birth cannot be in the future.")

        return value


class PatientResponse(PatientBase):

    id: int
    created_at: datetime
