# ResuMetrX - AI Resume Analyzer

ResuMetrX compares a resume with a job description and shows what matches and what is missing. A user uploads a PDF resume, pastes a job description, and gets:

- a match score (0 to 100)
- matched skills and missing skills
- AI feedback: summary, strengths, weaknesses, achievements, and recommendations

Past analyses are saved, so users can open them again later.

The home page has an animated demo: a sample resume is scanned, then turns into an analysis dashboard. The resume and the numbers in that demo are made-up sample data, not a real analysis.

## Status

This project is in active development. A work in progress, not a finished product.

| Area | State |
| --- | --- |
| Register, log in, log out | Done |
| Resume upload (PDF) and text reading | Done |
| Skill matching, score, and AI insights | Done |
| Saved analyses (list and detail) | Done |
| Home page, Register, Login, Analyze, and My Analyses pages | Done |
| Email verification and password reset | Planned |
| Google login | Planned |
| Subscription plans | Planned |
| Database setup file (`backend/schema.sql`) | Done. Future changes will use Alembic migrations |
| Deployment | Planned |

## Tech stack

**Backend:** Python, FastAPI, SQLAlchemy, Alembic, PostgreSQL, Argon2 password hashing, cookie-based sessions, PyMuPDF, Google Gemini API

**Frontend:** React, Vite, Tailwind CSS, React Router, Axios

## How the analysis works

1. The PDF text is read with PyMuPDF.
2. Gemini lists the skills found in the resume and in the job description.
3. The app compares the two lists and calculates the matched skills, the missing skills, and the score (matched skills divided by required skills).
4. Gemini writes the feedback for the candidate, using only facts from the resume.
5. Everything is saved in PostgreSQL.

If one Gemini model is busy, the app retries and then switches to a second model.

## Running it locally

You need Python 3, Node.js, PostgreSQL, and a free Gemini API key from Google AI Studio.

### 1. Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # on Mac or Linux: source venv/bin/activate
pip install -r requirements.txt
```

Copy `.env.example` to `.env` and fill in your own values. Never commit the `.env` file.

Create an empty PostgreSQL database for the project, then load the schema file into it and tell Alembic that the database is up to date:

```bash
psql -d your_database_name -f schema.sql
alembic stamp head
```

`schema.sql` creates all the tables, plus the `citext` and `pgcrypto` extensions (the database user needs enough rights to create extensions; on many hosted databases this already works or can be switched on in the dashboard). `alembic stamp head` marks the database as current, so later changes can be applied as normal Alembic migrations.

Start the server:

```bash
uvicorn app.main:app --reload
```

The API runs at http://localhost:8000, and the interactive docs are at http://localhost:8000/docs.

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

The website runs at http://localhost:5173. It talks to the backend at http://localhost:8000, so open it as `localhost` (not `127.0.0.1`) to make the login cookie work.

## API overview

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/auth/register` | Create an account |
| POST | `/auth/login` | Log in (sets a session cookie) |
| POST | `/auth/logout` | Log out |
| GET | `/auth/me` | Who is logged in |
| POST | `/resumes/upload` | Upload a PDF resume (max 5 MB) |
| GET | `/resumes/{id}/text` | Read the text of a resume |
| POST | `/resumes/{id}/analyze` | Analyze a resume against a job description |
| GET | `/analyses` | List your saved analyses |
| GET | `/analyses/{id}` | Open one saved analysis |

## Security notes

- Passwords are hashed with Argon2. Only a hash of each session token is stored in the database.
- Sessions use an HTTP-only cookie. Set `COOKIE_SECURE=true` when the site runs on HTTPS.
- Accounts are locked for 15 minutes after 5 wrong passwords.
- Users can only read their own resumes and analyses.
- Uploaded resumes are private user data and are excluded from Git.

## Author

Built by Pavan as a final-year B.Tech CSE project.