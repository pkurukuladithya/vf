import os
import smtplib
from email.message import EmailMessage
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from dotenv import load_dotenv

load_dotenv()

# Setup FastAPI-Mail config
conf = ConnectionConfig(
    MAIL_USERNAME=os.getenv("MAIL_USERNAME", "dummy_username"),
    MAIL_PASSWORD=os.getenv("MAIL_PASSWORD", "dummy_password"),
    MAIL_FROM=os.getenv("MAIL_FROM", "dummy@example.com"),
    MAIL_PORT=int(os.getenv("MAIL_PORT", 587)),
    MAIL_SERVER=os.getenv("MAIL_SERVER", "smtp.gmail.com"),
    MAIL_FROM_NAME=os.getenv("MAIL_FROM_NAME", "Medical Data System"),
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=False
)

def generate_pdf_bytes(report):
    """
    Generate PDF for the given report object in-memory and return its bytes
    """
    from io import BytesIO
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter,
                            rightMargin=72, leftMargin=72,
                            topMargin=72, bottomMargin=18)
    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = styles['Heading1']
    title_style.alignment = 1 # Center
    
    label_style = ParagraphStyle(
        'LabelStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        spaceAfter=6
    )
    
    value_style = ParagraphStyle(
        'ValueStyle',
        parent=styles['Normal'],
        spaceAfter=12
    )

    elements = []
    
    # Header
    elements.append(Paragraph("Medical Report", title_style))
    elements.append(Spacer(1, 20))
    
    # Info list
    elements.append(Paragraph(f"<b>Report ID:</b> {report.report_id}", styles['Normal']))
    elements.append(Paragraph(f"<b>Date:</b> {report.created_at.strftime('%Y-%m-%d %H:%M:%S')}", styles['Normal']))
    elements.append(Paragraph(f"<b>Status:</b> {'Approved' if report.is_approved else 'Draft'}", styles['Normal']))
    elements.append(Spacer(1, 20))
    
    # Two-column layout for Patient & Doctor using Table
    data = [
        [Paragraph("<b>Patient Details</b>", styles['Normal']), Paragraph("<b>Doctor Details</b>", styles['Normal'])],
        [Paragraph(f"Name: {report.patient_name}<br/>Gender: {report.patient_gender}", styles['Normal']),
         Paragraph(f"Name: {report.doctor_name}<br/>Reg No: {report.doctor_registration_number}", styles['Normal'])]
    ]
    
    t = Table(data, colWidths=[200, 200])
    t.setStyle(TableStyle([
        ('BOX', (0,0), (-1,-1), 0.25, colors.black),
        ('INNERGRID', (0,0), (-1,-1), 0.25, colors.black),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('PADDING', (0,0), (-1,-1), 10)
    ]))
    elements.append(t)
    elements.append(Spacer(1, 20))
    
    # Clinical Data
    fields = [
        ("Final Diagnosis", report.final_diagnosis),
        ("Clinical Observations", report.clinical_observations),
        ("Treatment Plan", report.treatment_plan),
        ("Doctor Comments", report.doctor_comments or "N/A"),
    ]
    
    for label, text in fields:
        elements.append(Paragraph(label, label_style))
        # Replacing newlines with break tags for ReportLab
        formatted_text = str(text).replace('\n', '<br/>')
        elements.append(Paragraph(formatted_text, value_style))
        elements.append(Spacer(1, 10))
        
    # Build it
    doc.build(elements)
    pdf_value = buffer.getvalue()
    buffer.close()
    return pdf_value

async def send_email_with_pdf_async(email_address: str, report):
    import tempfile
    import os
    
    pdf_bytes = generate_pdf_bytes(report)
    
    # fastapi-mail expects a physical file path or UploadFile
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        tmp.write(pdf_bytes)
        tmp_path = tmp.name
        
    try:
        message = MessageSchema(
            subject=f"Medical Report - {report.patient_name}",
            recipients=[email_address],
            body=f"Dear {report.patient_name},\n\nPlease find your approved medical report attached.\n\nRegards,\n{report.doctor_name}",
            subtype=MessageType.plain,
            attachments=[tmp_path]
        )
        
        fm = FastMail(conf)
        await fm.send_message(message)
    finally:
        if os.path.exists(tmp_path):
            os.remove(tmp_path)
