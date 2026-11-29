# Student & Parents Feedback Management System

A web-based feedback management system developed to collect and manage feedback from students and parents. The system provides separate login access and feedback facilities for students, parents, and administrators.

## Project Overview

The Student & Parents Feedback Management System is designed to make the college feedback process simple, organized, and accessible. It helps collect feedback and manage academic feedback records through a user-friendly interface.

## Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- JavaScript
- Lucide React

### Backend
- Python
- Django
- Django REST Framework
- Django CORS Headers

### Database
- MySQL (planned)

## Features

- Student Login
- Student Feedback
- Parent Login
- Parent Feedback
- Semester-wise Feedback
- View and Edit Feedback
- Admin Dashboard
- Feedback Management
- User-friendly Interface

## Project Structure

```text
Student-Parent-Feedback-System/
│
├── public/
├── src/
├── backend/
│   ├── spark_backend/
│   ├── accounts/
│   ├── academics/
│   ├── feedback/
│   └── requirements.txt
│
├── package.json
├── index.html
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ptldisha513-sketch/Student-Parent-Feedback-System.git
```

### 2. Frontend Setup

```bash
cd Student-Parent-Feedback-System
npm install
npm run dev
```

### 3. Backend Setup

```bash
cd backend
python -m venv venv
```

Activate virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install Python dependencies:

```bash
pip install -r requirements.txt
```

Run Django server:

```bash
python manage.py runserver
```

## Project Status

- Frontend: Completed
- Backend: In Development
- Database: MySQL setup pending

## Purpose

This project is developed as an academic project to improve the feedback collection and management process in colleges.git add README.md

