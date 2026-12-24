# Portfolio API foundation

This FastAPI service currently provides a health check and read-only public
portfolio content. It does **not** implement resume hosting/downloads, contact
submission or delivery, AI chat, GitHub integration, persistence, or admin
features.

## Run locally

From this directory, install `requirements.txt`, copy `.env.example` to `.env`
if desired, then start:

```powershell
python -m pip install -r requirements.txt
uvicorn app.main:app --reload
```

The interactive API documentation is available at `/docs`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Service health |
| GET | `/api/v1/profile` | Published profile fields |
| GET | `/api/v1/education` | Published education entries |
| GET | `/api/v1/skills` | Published skills (currently empty) |
| GET | `/api/v1/experience` | Published work experience (currently empty) |
| GET | `/api/v1/projects` | Published projects (currently empty) |
| GET | `/api/v1/projects/{slug}` | A published project, or 404 |
| GET | `/api/v1/achievements` | Published achievements (currently empty) |

Profile and education values come from the supplied PRDs. The other content
collections remain empty rather than presenting proposed examples, uncertain
employment details, or illustrative achievements as fact. Add only content
that has been verified before publishing it in `app/content.py`.

## CORS and deployment

`ALLOWED_ORIGINS` is a comma-separated allowlist of exact `http` or `https`
origins, with no paths. It defaults to empty (no cross-origin browser access);
wildcards and malformed origins are rejected. Set it to the deployed frontend
origin in the backend environment, for example `https://portfolio.example`.

For Render, use `pip install -r requirements.txt` as the build command and
`uvicorn app.main:app --host 0.0.0.0 --port $PORT` as the start command. Set
`ALLOWED_ORIGINS` in the Render service environment after the frontend domain
is known.

## Tests

Run `pytest` from this directory.
