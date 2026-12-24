# Personal portfolio

This project is a Next.js frontend and a FastAPI backend intended to run as
separate Render web services. The frontend is currently a placeholder; it is
not yet the finished portfolio.

## Project layout

```text
frontend/
  src/app/      Next.js placeholder
  package.json
backend/
  app/          FastAPI application and portfolio content
  tests/        API tests
  requirements.txt
docs/           Source requirements and MVP plan
render.yaml     Render Blueprint
```

See [the MVP plan](docs/MVP_PLAN.md) for the agreed visitor features, delivery
steps, launch criteria, and required content. Resume, contact, and AI features
are planned, not complete.

## Run the frontend locally

Install Node.js 24, then in PowerShell:

```powershell
Set-Location D:\Portfolio\frontend
npm ci
npm run dev
```

Open `http://localhost:3000`. See the [frontend README](frontend/README.md)
for build and production commands.

## Run the API locally

Install Python 3.13, then in PowerShell:

```powershell
Set-Location D:\Portfolio\backend
python -m venv .venv
.\.venv\Scripts\python -m pip install -r requirements.txt
.\.venv\Scripts\uvicorn app.main:app --reload
```

The health endpoint is `http://localhost:8000/api/health` and the interactive
API documentation is at `http://localhost:8000/docs`. See the
[backend README](backend/README.md) for all currently available endpoints.

## Render deployment

The [Blueprint](render.yaml) defines separate Node and Python web services.
Push this project to a Git provider supported by Render, then create a Blueprint
from the repository. Set `ALLOWED_ORIGINS` to the exact frontend origin
(for example `https://your-site.onrender.com`) when prompted. Do not include
a trailing slash. Add a custom domain to the allowed origins when using one.

The placeholder does not yet call the API. Review the
[free-tier limitations](https://render.com/docs/free) before choosing a plan;
the service filesystem is not persistent.
