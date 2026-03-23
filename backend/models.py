from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime
from sqlalchemy.sql import func
from database import Base

class Report(Base):
    __tablename__ = "medical_reports"

    report_id = Column(Integer, primary_key=True, index=True)
    patient_name = Column(String, nullable=False)
    patient_gender = Column(String, nullable=False)
    doctor_name = Column(String, nullable=False)
    doctor_registration_number = Column(String, nullable=False)
    final_diagnosis = Column(Text, nullable=False)
    clinical_observations = Column(Text, nullable=False)
    doctor_comments = Column(Text, nullable=True)
    treatment_plan = Column(Text, nullable=False)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    is_approved = Column(Boolean, default=False, nullable=False)
