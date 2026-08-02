# StudySphere

Plan. Learn. Track. Achieve. — a student productivity platform combining
notes, tasks, assignments, calendar, placement tracking, DSA practice, and
analytics into one dashboard.

## What's in this repo

```
studysphere/
├── frontend/     React (Vite) + Tailwind CSS
├── backend/      Django + Django REST Framework + Simple JWT
└── 01-architecture.md   Folder structure, DB schema, and API design reference
```

This is a real, runnable scaffold — not a mockup. Every page in `frontend/src/pages`
calls a real service in `frontend/src/services`, which hits the matching Django
endpoint. Pages render clean empty states if the API isn't running yet, so the
UI is fully explorable on its own.

## Running the frontend

```bash
cd frontend
npm install
cp .env.example .env      # points to http://localhost:8000/api by default
npm run dev                # http://localhost:5173
```

## Running the backend

Requires MySQL running locally (or point `.env` at Railway/PlanetScale/etc).

> **Note on Windows/Mac:** this project uses **PyMySQL** instead of
> `mysqlclient` as the MySQL driver, specifically to avoid the
> "Failed building wheel for mysqlclient" error — `mysqlclient` needs a C
> compiler and MySQL's dev headers installed system-wide, PyMySQL doesn't.
> It's wired up automatically via `backend/config/__init__.py`; you don't
> need to change anything, just `pip install -r requirements.txt` as below.

```bash
cd backend
python -m venv venv && source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver               # http://localhost:8000
```

The frontend and backend are fully decoupled — CORS is configured for
`localhost:5173` in `backend/config/settings/base.py`.

## Deploying

- **Frontend → Vercel**: point it at `frontend/`, set `VITE_API_BASE_URL` to your
  deployed API URL as an environment variable.
- **Backend → Render**: point it at `backend/`, use
  `gunicorn config.wsgi:application` as the start command, set
  `DJANGO_SETTINGS_MODULE=config.settings.prod` and the variables from
  `backend/.env.example`.
- **Database → Railway (MySQL)**: create a MySQL instance, copy its connection
  details into the backend's `DB_*` environment variables.

## What's implemented vs. scaffolded

**Fully implemented:** authentication (signup/login/JWT refresh/forgot &
reset password), all 9 backend modules (models, serializers, viewsets,
permissions scoped per-user), the landing page, all auth pages, dashboard,
and every module page in the frontend with real API wiring.

**Intentionally left for you to extend:** rich-text editing in Notes (the
`content` field is JSON, ready for TipTap/ProseMirror), drag-and-drop on the
Placement/Assignment boards, push notifications, and the achievements
auto-unlock evaluator (the model and read endpoint exist; the "when does an
achievement unlock" trigger is a good next service to write in
`achievements/services.py`, called from `analytics/services.py` after each
task/DSA update).

See `01-architecture.md` for the full DB schema and API reference.
