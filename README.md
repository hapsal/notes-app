# 📝 Notes App

A full-stack note-taking app with user accounts, tags, pinned notes and PostgreSQL full-text search.
It's built with **Django REST Framework**, **React + TypeScript** and **PostgreSQL**, and runs in **Docker**.

## Features

- **Authentication:** register, log in and log out with JWT access and refresh tokens, plus automatic token refresh
- **Notes CRUD:** create, view, edit and delete notes
- **Tags:** add comma-separated tags. They're normalized to lowercase and created automatically.
- **Pinned notes:** pinned notes always appear first
- **Full-text search:** searches titles and content with PostgreSQL full-text search, including word stemming ("running" matches "run")
- **Per-user data isolation:** users can only see and change their own notes
- **Validation feedback:** server-side validation errors (for example weak passwords or taken usernames) appear next to the matching form field
- **Responsive UI with dark mode:** plain CSS with CSS variables. Follows the operating system's colour scheme.

### Run with Docker (recommended)

```bash
git clone https://github.com/hapsal/notes-app.git
cd notes-app
cp .env.example .env 
python -c "import secrets; print(secrets.token_urlsafe(50))" or python3 -c "import secrets; print(secrets.token_urlsafe(50))"
set DJANGO_SECRET_KEY in .env
docker compose up --build
```

Create an admin user (optional):

```bash
docker compose exec backend python manage.py createsuperuser
```

Then open:

| Service        | URL |
|----------------|-----|
| App (frontend) | http://localhost:5173 |
| API            | http://localhost:8000/api/ |
| Django admin   | http://localhost:8000/admin/ |
