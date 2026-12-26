# Personal portfolio

This project is a Next.js frontend and a FastAPI backend intended to run as
separate Render web services. The frontend follows the supplied Stitch design
for the home, about, work/projects, case-study, and contact pages. It loads
portfolio data from FastAPI and proxies contact/chat requests through Next.js.

## Project layout

```text
frontend/
  src/app/      Responsive portfolio pages
  public/       Supplied portfolio design artwork
  package.json
backend/
  app/          FastAPI application and portfolio content
  tests/        API tests
  requirements.txt
docs/           Source requirements and MVP plan
render.yaml     Render Blueprint
```

See [the MVP plan](docs/MVP_PLAN.md) for delivery scope, launch criteria, and
remaining inputs. Contact email delivery and the Groq assistant require backend
provider configuration. A resume PDF and public social/repository URLs have not
been supplied.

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

The health endpoint is `http://localhost:8000/api/health`, portfolio data is at
`http://localhost:8000/api/v1/portfolio`, and interactive documentation is at
`http://localhost:8000/docs`. See the [backend README](backend/README.md) for
contact/chat configuration and endpoint details.

## Render deployment

The [Blueprint](render.yaml) defines separate Node and Python web services.
Push this project to a Git provider supported by Render, then create a Blueprint
from the repository. Set `ALLOWED_ORIGINS` to the exact frontend origin
(for example `https://your-site.onrender.com`) when prompted. Do not include
a trailing slash. Add a custom domain to the allowed origins when using one.

Set `PORTFOLIO_API_URL` on the frontend to the backend origin. Set email and
Groq secrets on the backend only. Review the
[free-tier limitations](https://render.com/docs/free) before choosing a plan;
the service filesystem is not persistent and outbound SMTP is blocked. Use
the Resend HTTPS option described in the [backend README](backend/README.md)
for contact email on a free backend.
