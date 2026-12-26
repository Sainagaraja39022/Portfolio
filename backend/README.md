# Portfolio API

FastAPI serves the portfolio content, sends contact messages through SMTP or Resend,
and optionally answers portfolio questions through Groq. The Groq key and mail
credentials are read only by the backend.

## Run locally

From this directory, install `requirements.txt`, copy `.env.example` to `.env`
if desired, then start:

```powershell
python -m pip install -r requirements.txt
uvicorn app.main:app --reload
```

The interactive API documentation is available at `/docs`.

### Enable email and the assistant

The example configuration is prefilled to send contact messages to the
portfolio email address using Gmail. If `.env` does not already exist:

```powershell
Copy-Item .env.example .env
```

In the local `.env`, set `SMTP_PASSWORD` to a Google app password for the
configured Gmail account. Google requires 2-Step Verification before an app
password can be created. Set `GROQ_API_KEY` to a Groq API key to enable the
assistant. Restart the backend after editing `.env`.

Keep both credentials private: do not commit `.env` or paste credentials into
chat. The same variables must be configured on the backend host for deployment.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Service health |
| GET | `/api/v1/profile` | Published profile fields |
| GET | `/api/v1/portfolio` | Complete page content used by the frontend |
| GET | `/api/v1/education` | Published education entries |
| GET | `/api/v1/skills` | Published skills |
| GET | `/api/v1/experience` | Published work experience |
| GET | `/api/v1/projects` | Published project case studies |
| GET | `/api/v1/projects/{slug}` | A published project, or 404 |
| GET | `/api/v1/achievements` | Published achievements |
| POST | `/api/v1/contact` | Validate and email a contact inquiry |
| POST | `/api/v1/chat` | Ask the optional Groq portfolio assistant |

Portfolio content is maintained in `app/content.py`. Project artwork is
illustrative where labeled; the GM vehicle images are owner-supplied references
for context, not verified depictions of the specific project. Repository URLs,
demo URLs, and achievement verification links remain absent when none were
provided.

The profile's completed experience is calculated on each request from
`employment_start` (month granularity) and the current date. Set
`employment_end` in `app/content.py` when employment ends; future end dates
are capped at the current month.

Contact requests are validated and sent by SMTP or Resend; they are not persisted.
Configure `SMTP_HOST`, `SMTP_FROM_EMAIL`, and `CONTACT_TO_EMAIL`, plus optional
`SMTP_USERNAME`, `SMTP_PASSWORD`, and `SMTP_PORT` (587 for STARTTLS or 465 for
implicit TLS). Until delivery is configured, the endpoint returns HTTP 503
instead of reporting a false success.

For Render's free tier, which blocks outbound SMTP, configure `RESEND_API_KEY`,
`RESEND_FROM_EMAIL`, and `CONTACT_TO_EMAIL` instead. Resend takes precedence
over SMTP if either Resend setting is present; incomplete configuration returns
HTTP 503. Set the sender to an address on a verified Resend domain for
production. Resend's `onboarding@resend.dev` sender is restricted to testing
with the account's own email address. A successful response means the provider
accepted the message, not that it reached the inbox. Keep API keys in the
backend environment, never in the frontend or Git.

The assistant requires `GROQ_API_KEY`; `GROQ_MODEL` defaults to
`openai/gpt-oss-20b`. Without the key, `/api/v1/chat` returns HTTP 503.
It extracts permitted professional sections from the public resume and retrieves
relevant records alongside the portfolio data. In local development it reads the
PDF in `frontend/public`; on Render it checks the public PDF for updates every
five minutes. An unavailable or unreadable resume returns HTTP 503 rather than
silently answering without it. Replace the public PDF when updating the resume.
The resume's outdated employer name for the General Motors role is omitted from
assistant context; Sai confirmed the portfolio's Quest Global entry is correct.
This override does not change the PDF or its award attribution and should be
removed after the resume is updated.

The assistant sends the question, up to eight recent conversation messages, and
selected public professional records to Groq. Conversation is held in the
browser and is not stored by the backend. Common contact details and recognizable
credential patterns are omitted from resume excerpts and visitor messages, but
visitors should still avoid entering private information. Source records and
conversation are treated as untrusted data; these safeguards do not guarantee
that a language model cannot be manipulated or make mistakes.

Chat requests are limited to eight per browser session and 30 total per minute
per backend process. These in-memory limits reset on restart and do not provide
distributed or tamper-proof abuse protection; use an external gateway for
stronger rate limiting.

## CORS and deployment

`ALLOWED_ORIGINS` is a comma-separated allowlist of exact `http` or `https`
origins, with no paths. It defaults to empty; wildcards and malformed origins
are rejected. Direct browser clients require the frontend origin here. The
Next.js frontend proxies same-origin `/api/v1/*` requests to this service.

For Render, use `pip install -r requirements.txt` as the build command and
`uvicorn app.main:app --host 0.0.0.0 --port $PORT` as the start command. Add
the email and Groq environment variables only after configuring those
providers.

## Tests

Run `pytest` from this directory.
