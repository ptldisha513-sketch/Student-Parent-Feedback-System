# SPARK COLLEGE – Student-Parent Feedback System

A web-based feedback management system that allows students and parents to submit feedback about college facilities and teaching services. Administrators can manage feedback, users, and feedback forms through an admin dashboard.

## Features

### Student
- Student login with roll number, email, and semester.
- Automatic account creation on first login.
- First-login password setup.
- Submit student feedback.
- View previously submitted feedback.
- One-time feedback editing.

### Parent
- Parent login using email, student roll number, contact number, and password.
- Automatic account creation on first login.
- Submit parent feedback.
- View previously submitted feedback.
- One-time feedback editing.

### Administrator
- Secure admin login.
- Admin password reset through email OTP.
- View and manage student and parent feedback.
- Delete feedback.
- Manage student and parent accounts.
- Manage feedback questions.
- Publish, activate, and deactivate feedback forms.
- Maintain feedback form version history.

## Technology Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Lucide React

**Backend**
- Python
- Django
- Django REST Framework
- django-cors-headers

**Database**
- MySQL

## Project Structure

```text
Student-Parent-Feedback-System/
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── accounts/
│   ├── feedback/
│   ├── spark_backend/
│   └── manage.py
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ptldisha513-sketch/Student-Parent-Feedback-System.git
cd Student-Parent-Feedback-System
```

### 2. Backend Setup

Open the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure MySQL database and set the database password using the environment variable expected by Django settings:

**Windows PowerShell:**

```powershell
$env:MYSQL_PASSWORD = "your_mysql_password"
```

Run migrations:

```bash
py manage.py migrate
```

Create an administrator account if required:

```bash
py manage.py createsuperuser
```

Start the backend server:

```bash
py manage.py runserver
```

Backend URL:

```text
http://127.0.0.1:8000/
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

## Database

The system uses MySQL to store application data, including user accounts, feedback submissions, and feedback form configurations.

## Important Notes

- Configure database credentials securely.
- Configure email SMTP settings before using email-based password reset and notification features.
- Do not upload passwords, secret keys, or environment files to GitHub.
- This project is developed as a demonstration college feedback management system.

## Developer

**Project Name:** SPARK COLLEGE – Student-Parent Feedback System

**Repository:** https://github.com/ptldisha513-sketch/Student-Parent-Feedback-System
