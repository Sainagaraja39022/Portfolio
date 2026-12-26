# Portfolio frontend

Responsive Next.js portfolio pages based on the Stitch designs:
home, about, work/projects, project case study, and contact. Portfolio content
is server-rendered from the FastAPI `/api/v1/portfolio` endpoint. The contact
form and assistant send requests through a same-origin Next.js rewrite to the
backend, so provider credentials stay server-side.

## Local development

Use Node.js 24 LTS (`.node-version` pins the major version).

From `D:\Portfolio\frontend`:

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`.

In a second terminal, start the FastAPI service from `D:\Portfolio\backend`
with `uvicorn app.main:app --reload`. By default the frontend expects the API
at `http://127.0.0.1:8000`. Set `PORTFOLIO_API_URL` to the full backend origin
when the API runs elsewhere.

## Production / Render

Create a **Web Service** using the Node runtime, not a Static Site.

- Root directory: `frontend`
- Node version: `24` (via `.node-version`, or `NODE_VERSION=24`)
- Build command: `npm ci && npm run build`
- Start command: `npm start`
- Health check path: `/`

Set `PORTFOLIO_API_URL` to the backend service origin in the frontend
environment. `next.config.ts` proxies `/api/v1/*` to that origin. Set SMTP and
Groq credentials only on the backend. Keep build-time dev dependencies
installed for TypeScript validation.

To check locally:

```powershell
npm run typecheck
npm run build
npm start
```

Next.js manages TypeScript output, so `tsconfig.json` uses `noEmit` rather than
standalone `rootDir` / `outDir` compilation.
