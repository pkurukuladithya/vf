from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from sqlalchemy.orm import Session
from typing import List

import models
import schemas
from database import engine, get_db
import utils

# Create database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Medical Report Management System")

# CORS setup for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/reports", response_model=schemas.ReportResponse, status_code=status.HTTP_201_CREATED)
def create_report(report: schemas.ReportCreate, db: Session = Depends(get_db)):
    db_report = models.Report(**report.model_dump())
    db.add(db_report)
    db.commit()
    db.refresh(db_report)
    return db_report

@app.get("/reports", response_model=List[schemas.ReportResponse])
def get_reports(db: Session = Depends(get_db)):
    reports = db.query(models.Report).order_by(models.Report.created_at.desc()).all()
    return reports

@app.get("/reports/{report_id}", response_model=schemas.ReportResponse)
def get_report(report_id: int, db: Session = Depends(get_db)):
    report = db.query(models.Report).filter(models.Report.report_id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    return report

@app.put("/reports/{report_id}", response_model=schemas.ReportResponse)
def update_report(report_id: int, report_data: schemas.ReportUpdate, db: Session = Depends(get_db)):
    db_report = db.query(models.Report).filter(models.Report.report_id == report_id).first()
    if not db_report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    if db_report.is_approved:
        raise HTTPException(status_code=400, detail="Cannot update an approved report")
        
    for key, value in report_data.model_dump().items():
        setattr(db_report, key, value)
        
    db.commit()
    db.refresh(db_report)
    return db_report

@app.delete("/reports/{report_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_report(report_id: int, db: Session = Depends(get_db)):
    db_report = db.query(models.Report).filter(models.Report.report_id == report_id).first()
    if not db_report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    db.delete(db_report)
    db.commit()
    return None

@app.post("/reports/{report_id}/approve", response_model=schemas.ReportResponse)
def approve_report(report_id: int, db: Session = Depends(get_db)):
    db_report = db.query(models.Report).filter(models.Report.report_id == report_id).first()
    if not db_report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    db_report.is_approved = True
    db.commit()
    db.refresh(db_report)
    return db_report

@app.get("/reports/{report_id}/pdf")
def generate_report_pdf(report_id: int, db: Session = Depends(get_db)):
    db_report = db.query(models.Report).filter(models.Report.report_id == report_id).first()
    if not db_report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    if not db_report.is_approved:
        raise HTTPException(status_code=400, detail="Can only generate PDF for approved reports")
        
    try:
        pdf_bytes = utils.generate_pdf_bytes(db_report)
        return Response(content=pdf_bytes, media_type="application/pdf", headers={
            "Content-Disposition": f"attachment; filename=Report_{report_id}.pdf"
        })
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to generate PDF: {str(e)}")

@app.post("/reports/{report_id}/email")
async def send_report_email(report_id: int, email_req: schemas.EmailRequest, db: Session = Depends(get_db)):
    db_report = db.query(models.Report).filter(models.Report.report_id == report_id).first()
    if not db_report:
        raise HTTPException(status_code=404, detail="Report not found")
        
    if not db_report.is_approved:
        raise HTTPException(status_code=400, detail="Can only send email for approved reports")
        
    try:
        await utils.send_email_with_pdf_async(email_req.email, db_report)
        return {"message": "Email sent successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")
