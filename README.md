# Wedakam - Medical Report Management System

A full-stack, state-of-the-art Medical Report Management solution built with **React, Vite, Tailwind CSS** on the frontend, and **FastAPI, SQLAlchemy, PostgreSQL** on the backend. This system enables clinical staff to create, draft, edit, approve, and electronically distribute official medical reports with beautifully modern UI aesthetics.

---

## 🚀 Key Features
- **Dashboard Management:** Track Drafts and Approved clinical reports efficiently.
- **Immutable Approval:** Once a report is Approved, it is locked into the system to prevent unauthorized modifications.
- **PDF File Generation:** Dynamically generate printable, cleanly formatted PDF patient records.
- **Secure Emailing:** Stream electronic reports directly into the inbox of your patients.
- **Premium UI/UX:** Built with modern glassmorphism design layouts, Inter & Outfit typography, and dynamic Tailwind visual conventions.

## 🛠️ System Requirements
- Node.js (v16+)
- Python (v3.10+)
- PostgreSQL

---

## 💻 1. Database Setup (Local PostgreSQL)

1. Open your terminal or `psql` shell, and authenticate to your local Postgres server:
   ```bash
   psql -U postgres
   ```
2. Create the target medical database:
   ```sql
   CREATE DATABASE testdb;
   ```

---

## ⚙️ 2. Backend Configuration & Setup

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Create and activate a Virtual Environment:
   ```bash
   python -m venv venv
   # On Windows
   .\venv\Scripts\activate   
   
   # On Mac/Linux
   source venv/bin/activate
   ```
3. Install Python Dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. **Environment Variables Config:**
   Create a `.env` file inside the `backend` folder matching the provided `.env.example`:
   ```env
   # Database connection to local 'testdb'
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/testdb

   # Email Setup Config
   MAIL_USERNAME=your_gmail@gmail.com
   MAIL_PASSWORD=your_16_digit_app_password
   MAIL_FROM=your_gmail@gmail.com
   MAIL_PORT=587
   MAIL_SERVER=smtp.gmail.com
   MAIL_FROM_NAME="Wedakam System"
   ```

### 🔐 How to Configure Gmail App Password
To allow the system to securely send emails via `smtp.gmail.com`:
1. Go to your Google Account Settings page.
2. Select **Security** -> **2-Step Verification** (make sure this is turned on).
3. Scroll toward the bottom and select **App Passwords**.
4. Generate an app password for the name "Wedakam" or "Medical App".
5. Copy the 16-character string provided by Google.
6. Paste it directly into `MAIL_PASSWORD` in your `.env` **without any spaces or quotation marks**!
   *(Example: `MAIL_PASSWORD=abcdxyzefghmnoqrs`)*

5. Start the Backend API Server:
   ```bash
   uvicorn main:app --reload
   ```
   > FastAPI Docs (Swagger UI) will run at: http://127.0.0.1:8000/docs

---

## 🎨 3. Frontend Configuration & Setup

1. Open a new, separate terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install Node Dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React Server:
   ```bash
   npm run dev
   ```
   > The Web Application will dynamically spring to life at: http://localhost:5173

---

## 📂 Project Architecture
```text
/backend
 ├── main.py        (FastAPI Core Routes)
 ├── models.py      (SQLAlchemy DB Tables)
 ├── schemas.py     (Pydantic Type Validation)
 ├── database.py    (Postgres Engine Setup)
 └── utils.py       (ReportLab PDF + FastMail Email Handlers)
 
/frontend
 ├── src/
 │   ├── components/
 │   │    └── Layout.jsx       (Global App Wrapper & Sidebar Navigation)
 │   ├── pages/
 │   │    ├── Dashboard.jsx    (Primary Home View & Report Cards)
 │   │    ├── ReportForm.jsx   (Create / Manage Draft Layouts)
 │   │    ├── PreviewReport.jsx(Locked Medical Review Detail Page)
 │   │    └── ActionPage.jsx   (PDF Download & Email Distribution Interface)
 │   ├── api.js                (Axios Connection to Backend)
 │   └── index.css             (Tailwind Glassmorphism Styling Assets)
```
