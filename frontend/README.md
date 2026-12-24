# Portfolio frontend placeholder

Minimal Next.js App Router + TypeScript page based on the PRDs in `..\docs`.
This is intentionally not the completed portfolio: no backend calls, AI chat,
resume, forms, or invented social links. Styling uses plain CSS; the planned
Tailwind and other UI libraries are unnecessary for this placeholder.

## Local development

Use Node.js 24 LTS (recommended; `.node-version` pins the major version).
This project accepts Node.js 24–26; Next.js itself requires Node.js >=20.9.0.

From `D:\Portfolio\frontend`:

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production / Render

Create a **Web Service** using the Node runtime, not a Static Site.

- Root directory: `frontend`
- Node version: `24` (via `.node-version`, or `NODE_VERSION=24`)
- Build command: `npm ci && npm run build`
- Start command: `npm start`
- Health check path: `/`

The build command above is for Render's shell. Locally in PowerShell, run the
commands separately. `next start` reads Render's `PORT` environment variable and
binds to `0.0.0.0`; without `PORT`, it defaults to 3000. No API URL or secrets are
needed for this placeholder. Keep build-time dev dependencies installed for
TypeScript validation.

To check locally:

```powershell
npm run typecheck
npm run build
$env:PORT = "10000"
npm start
```

Next.js manages TypeScript output, so `tsconfig.json` uses `noEmit` rather than
standalone `rootDir` / `outDir` compilation.
