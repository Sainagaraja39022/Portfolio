# Portfolio frontend

Responsive Next.js portfolio based on the Stitch designs. The homepage contains
the full about, work, projects, and contact sections, with separate about,
work, project case study, and contact routes also available. Portfolio content
is server-rendered from the FastAPI `/api/v1/portfolio` endpoint. The contact
form and assistant send requests through a same-origin Next.js rewrite to the
backend, so provider credentials stay server-side.

The assistant retrieves public portfolio and resume information and sends the
question and up to eight recent conversation messages to Groq. Conversations
remain in the browser until cleared or the page is reloaded; visitors should
not enter private information.

The homepage navigation remains available while scrolling. About text reveals
in reading order with a yellow highlight on the active word, project cards and their images respond to scroll, and the two
opposite-moving skills ribbons can be paused. These effects respect reduced-motion preferences.
Decorative SVG illustrations draw in as they enter view and simplify or stop
moving when reduced motion is enabled. The contact badge links to the message form.
The contact section includes a code illustration, the form, profile links, and optional assistant alongside the form on desktop.

The homepage hero uses `public/images/hero-portrait-hoodie.webp`. The supplied
logo is `public/images/snr-logo.png`. The supplied
About portrait is `public/images/about-desk-portrait.png`. The supplied
contact illustration is `public/images/contact-robot.png`. The supplied
resume is published at `public/Sai_Naga_Raja_SDE.pdf`, and its contact details
are shown in the contact section. Replace that PDF when updating the resume.
Project visuals identified as conceptual are illustrations, not screenshots
or verified architecture diagrams. The IPC case study uses owner-supplied vehicle
reference images for context, not verified depictions of the specific project.
Trip Splitter uses a screenshot of the public app with sample
rupee amounts; the portfolio project image is a screenshot of this site. The
Top Contributor certificate was supplied by the owner.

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
npm run lint
npm run typecheck
npm run build
npm start
```

Next.js manages TypeScript output, so `tsconfig.json` uses `noEmit` rather than
standalone `rootDir` / `outDir` compilation.
