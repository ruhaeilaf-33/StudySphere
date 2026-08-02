# 🎓 StudySphere

> An AI-powered all-in-one student productivity platform built to help students manage academics, track progress, and stay organized.

![React](https://img.shields.io/badge/React-18-blue?logo=react)
![Django](https://img.shields.io/badge/Django-5.0-darkgreen?logo=django)
![MySQL](https://img.shields.io/badge/MySQL-8.0-orange?logo=mysql)
![Python](https://img.shields.io/badge/Python-3.12-blue?logo=python)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📖 Overview

StudySphere is a modern student productivity platform that combines study planning, academic management, placement preparation, and progress tracking into one seamless application.

The platform enables students to organize notes, assignments, tasks, study sessions, coding practice, achievements, and placement preparation through a clean and intuitive dashboard.

---

## ✨ Features

### 👤 Authentication
- Secure user registration and login
- JWT-based authentication
- Protected routes

### 📊 Dashboard
- Personalized student dashboard
- Study statistics
- Productivity overview
- Daily task summary

### 📝 Notes Management
- Create, edit and delete notes
- Categorize notes
- Rich content support

### ✅ Task Manager
- Task creation
- Due date tracking
- Priority management
- Completion tracking

### 📅 Study Planner
- Daily study schedule
- Study session tracking
- Productivity monitoring

### 📚 Assignment Tracker
- Assignment management
- Submission deadlines
- Status updates

### 💻 DSA Tracker
- Track solved problems
- Coding streaks
- Progress statistics

### 🏆 Achievements
- Achievement tracking
- Personal milestones
- Academic progress

### 🎯 Placement Tracker
- Company applications
- Interview status
- Placement preparation

### 📈 Analytics
- Productivity insights
- Study statistics
- Progress visualization

---

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React

### Backend
- Django
- Django REST Framework
- JWT Authentication

### Database
- MySQL

### Tools
- Git
- GitHub
- VS Code

---

## 📂 Project Structure

```
StudySphere
│
├── backend
│   ├── achievements
│   ├── assignments
│   ├── authentication
│   ├── calendar_app
│   ├── config
│   ├── dsa
│   ├── notes
│   ├── planner
│   ├── placements
│   └── tasks
│
├── frontend
│   ├── src
│   ├── public
│   └── components
│
├── README.md
└── 01-architecture.md
```

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/ruhaeilaf-33/StudySphere.git
```

---

### Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

python manage.py migrate

python manage.py runserver
```

Backend runs at

```
http://127.0.0.1:8000
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

## 📸 Screenshots

> Add screenshots of:

- Login Page
- Dashboard
- Notes
- Planner
- Tasks
- DSA Tracker
- Analytics
- Achievements

---

## 🔮 Future Enhancements

- AI-powered study recommendations
- Smart timetable generation
- Pomodoro timer
- Calendar synchronization
- Notifications & reminders
- Dark/Light mode customization
- Mobile responsive improvements
- Data export & reports

---

## 👩‍💻 Author

**Ruha Eilaf**

Computer Science Engineering Student

GitHub: https://github.com/ruhaeilaf-33

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub!

It motivates future improvements and helps others discover the project.

---

## 📜 License

This project is licensed under the MIT License.
