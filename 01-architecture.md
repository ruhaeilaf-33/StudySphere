# StudySphere — Architecture

## 1. Folder Structure

```
studysphere/
├── frontend/                          # React (Vite) + Tailwind
│   ├── src/
│   │   ├── assets/                    # images, illustrations, fonts
│   │   ├── components/
│   │   │   ├── ui/                    # Button, Card, Modal, Badge, Input, Dropdown...
│   │   │   ├── layout/                # Sidebar, Navbar, Topbar, ProtectedRoute
│   │   │   ├── dashboard/             # StatCard, ProductivityRing, StreakBar
│   │   │   ├── tasks/                 # TaskItem, TaskForm, TaskFilters
│   │   │   ├── planner/               # SubjectCard, SessionForm
│   │   │   ├── assignments/           # AssignmentCard, StatusBadge
│   │   │   ├── notes/                 # NoteCard, NoteEditor
│   │   │   ├── calendar/              # MonthGrid, EventPopover
│   │   │   ├── placements/            # CompanyCard, StageTracker
│   │   │   ├── dsa/                   # ProblemTable, DifficultyChart
│   │   │   ├── analytics/             # LineChart, BarChart, DonutChart wrappers
│   │   │   └── focus/                 # PomodoroTimer, FocusOverlay
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── auth/ (Login, Signup, ForgotPassword)
│   │   │   ├── Dashboard.jsx
│   │   │   ├── StudyPlanner.jsx
│   │   │   ├── Tasks.jsx
│   │   │   ├── Assignments.jsx
│   │   │   ├── Notes.jsx
│   │   │   ├── Calendar.jsx
│   │   │   ├── Placements.jsx
│   │   │   ├── DsaTracker.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── FocusMode.jsx
│   │   │   ├── Settings.jsx
│   │   │   └── Profile.jsx
│   │   ├── hooks/                     # useAuth, useTasks, useDebounce, useProductivityScore
│   │   ├── services/                  # api.js (axios instance), auth.service.js, tasks.service.js...
│   │   ├── context/                   # AuthContext, ThemeContext
│   │   ├── utils/                     # formatDate, calcProductivityScore, constants.js
│   │   ├── routes/                    # AppRoutes.jsx, ProtectedRoute.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── backend/                           # Django + DRF
│   ├── config/                        # settings/, urls.py, wsgi.py, asgi.py
│   │   └── settings/
│   │       ├── base.py
│   │       ├── dev.py
│   │       └── prod.py
│   ├── authentication/                # custom user model, JWT views, serializers
│   ├── users/                         # profile, settings
│   ├── planner/                       # subjects, study sessions
│   ├── tasks/
│   ├── assignments/
│   ├── notes/
│   ├── calendar_app/                  # events (calendar reserved name avoided)
│   ├── placements/
│   ├── dsa/
│   ├── analytics/                     # aggregation services, productivity score engine
│   ├── achievements/
│   ├── core/                          # shared: permissions.py, pagination.py, mixins.py
│   └── manage.py
│
└── docs/
    ├── er-diagram.png
    └── api-collection.json            # Postman/Insomnia collection
```

Each Django app follows the same internal shape: `models.py`, `serializers.py`, `views.py`, `urls.py`, `services.py` (business logic kept out of views), `permissions.py`, `tests/`.

## 2. Database Schema (core tables)

```
User
├── id (PK)
├── email (unique)
├── full_name
├── password_hash
├── avatar_url
├── college, branch, semester
├── created_at

Subject
├── id (PK)
├── user_id (FK → User)
├── name, color, target_hours_per_week

StudySession
├── id (PK)
├── user_id (FK), subject_id (FK)
├── scheduled_date, start_time, end_time
├── duration_minutes, priority (low/med/high)
├── status (planned/completed/missed)

Task
├── id (PK)
├── user_id (FK)
├── title, description
├── priority (low/med/high), label
├── due_date, progress (0–100)
├── status (todo/in_progress/done)

Assignment
├── id (PK)
├── user_id (FK), subject_id (FK)
├── title, deadline
├── status (pending/submitted/late)

Note
├── id (PK)
├── user_id (FK)
├── title, content (rich text / JSON), category
├── is_favorite, created_at, updated_at

Placement
├── id (PK)
├── user_id (FK)
├── company_name, role, package
├── stage (applied/oa/interview_1/interview_2/hr/offer/rejected)
├── notes, applied_date

DsaProgress
├── id (PK)
├── user_id (FK)
├── platform (leetcode/hackerrank/gfg)
├── problem_title, difficulty (easy/med/hard), topic
├── solved_at, streak_day

Achievement
├── id (PK)
├── user_id (FK)
├── type (7_day_streak/50_problems/...), unlocked_at

Event  (calendar_app)
├── id (PK)
├── user_id (FK)
├── title, type (session/assignment/custom)
├── date, linked_object_id (nullable, points to Task/Assignment/Session)
```

Relationships: `User` is the root 1-to-many owner of every other table. `StudySession.subject_id → Subject`, `Assignment.subject_id → Subject`. Productivity score and analytics are **computed**, not stored — derived on request from Tasks + StudySessions + Assignments + DsaProgress in `analytics/services.py`, cached per-day.

## 3. API Design (REST, DRF, JWT)

```
POST   /api/auth/signup/
POST   /api/auth/login/                 → access + refresh token
POST   /api/auth/refresh/
POST   /api/auth/forgot-password/
GET    /api/users/me/
PATCH  /api/users/me/

GET    /api/subjects/         POST /api/subjects/
GET    /api/subjects/:id/     PATCH/DELETE /api/subjects/:id/

GET    /api/study-sessions/   POST /api/study-sessions/
PATCH  /api/study-sessions/:id/complete/

GET    /api/tasks/            POST /api/tasks/
PATCH  /api/tasks/:id/        DELETE /api/tasks/:id/
PATCH  /api/tasks/:id/complete/

GET    /api/assignments/      POST /api/assignments/
PATCH  /api/assignments/:id/status/

GET    /api/notes/            POST /api/notes/
PATCH  /api/notes/:id/        DELETE /api/notes/:id/
GET    /api/notes/?search=&category=&favorite=true

GET    /api/events/?month=&year=

GET    /api/placements/       POST /api/placements/
PATCH  /api/placements/:id/stage/

GET    /api/dsa/              POST /api/dsa/
GET    /api/dsa/stats/                  → solved counts, streak, by-difficulty %

GET    /api/analytics/productivity-score/
GET    /api/analytics/weekly/
GET    /api/analytics/overview/

GET    /api/achievements/
```

All list endpoints support pagination (`?page=`), filtering, and are scoped to `request.user` via a shared `IsOwner` permission — no cross-user data leakage.

---

**Next up (step 5 per your order):** the landing page — building it now as real React + Tailwind code below.
