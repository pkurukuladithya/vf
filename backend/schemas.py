from pydantic import BaseModel, ConfigDict
from datetime import datetime
from typing import Optional

class ReportBase(BaseModel):
    patient_name: str
    patient_gender: str
    doctor_name: str
    doctor_registration_number: str
    final_diagnosis: str
    clinical_observations: str
    doctor_comments: Optional[str] = None
    treatment_plan: str

class ReportCreate(ReportBase):
    is_approved: Optional[bool] = False

class ReportUpdate(ReportBase):
    is_approved: Optional[bool] = False

class ReportResponse(ReportBase):
    report_id: int
    created_at: datetime
    updated_at: datetime
    is_approved: bool

    model_config = ConfigDict(from_attributes=True)

class EmailRequest(BaseModel):
    email: str
