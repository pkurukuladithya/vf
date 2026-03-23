import os
from sqlalchemy.orm import Session
from database import SessionLocal, engine
from models import Base, Report

def seed_db():
    print("Connecting to database...")
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    try:
        print("Preparing sample data...")
        reports = [
            Report(
                patient_name="Amelia Samarasinghe",
                patient_gender="Female",
                doctor_name="S. Perera",
                doctor_registration_number="SLMC-45678",
                final_diagnosis="Acute Bronchitis",
                clinical_observations="Patient presents with persistent cough, mild fever (38°C), and chest congestion for the past 4 days. Auscultation reveals bilateral wheezing.",
                treatment_plan="Prescribed Amoxicillin 500mg TDS for 5 days. Symptomatic relief with Salbutamol inhaler PRN. Strict bed rest for 3 days.",
                doctor_comments="Advised to return for follow-up in 1 week if symptoms persist or fever spikes.",
                is_approved=True
            ),
            Report(
                patient_name="Marcus Miller",
                patient_gender="Male",
                doctor_name="A. Fernando",
                doctor_registration_number="SLMC-12345",
                final_diagnosis="Essential Hypertension (Stage 1)",
                clinical_observations="Routine checkup. Blood pressure measured at 145/92 mmHg across two separate readings. No history of palpitations.",
                treatment_plan="Initiating lifestyle modifications: low sodium diet, 30 mins cardiovascular exercise daily. Beginning Losartan 50mg OD.",
                doctor_comments="Patient needs regular home BP monitoring. Diary to be reviewed in one month.",
                is_approved=True
            ),
            Report(
                patient_name="Sarah Johnson",
                patient_gender="Female",
                doctor_name="K. Jayawardena",
                doctor_registration_number="SLMC-98765",
                final_diagnosis="Suspected Acute Appendicitis",
                clinical_observations="Severe sharp pain in the right lower quadrant emerging over the last 12 hours. Rebound tenderness present. Nausea and loss of appetite.",
                treatment_plan="Admit to surgical ward for observation and urgent abdominal ultrasound. NBM (Nil By Mouth). IV fluids started.",
                doctor_comments="Pending surgical consult. Blood drawn for FBC, CRP.",
                is_approved=False
            ),
            Report(
                patient_name="Thomas Thompson",
                patient_gender="Male",
                doctor_name="R. Silva",
                doctor_registration_number="SLMC-55555",
                final_diagnosis="Migraine with Aura",
                clinical_observations="Recurrent severe unilateral headaches throbbing in nature, preceded by visual disturbances (flashing lights). Photophobia present.",
                treatment_plan="Prescribed Sumatriptan 50mg to be taken at the onset of aura. Rest in a dark, quiet room during acute attacks.",
                doctor_comments="Consider preventative therapy if frequency increases beyond 4 times a month.",
                is_approved=False
            ),
            Report(
                patient_name="Eleanor Wright",
                patient_gender="Female",
                doctor_name="S. Perera",
                doctor_registration_number="SLMC-45678",
                final_diagnosis="Type 2 Diabetes Mellitus (Uncontrolled)",
                clinical_observations="Recent HbA1c is 8.4%. Patient complains of frequent urination, increased thirst, and fatigue over the past 3 months.",
                treatment_plan="Increase Metformin to 1000mg BD. Initiate Empagliflozin 10mg OD. Strict diabetic meal plan and referral to dietician.",
                doctor_comments="Must check fasting blood sugar logs next week. Potential shift to insulin if targets are not met in 3 months.",
                is_approved=True
            )
        ]
        
        for r in reports:
            db.add(r)
        
        db.commit()
        print("Successfully added 5 new sample medial reports to the database!")
    except Exception as e:
        print(f"Error seeding database: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed_db()
