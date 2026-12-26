# Portfolio MVP plan

## Goal

Give visitors a way to explore the portfolio, view or download a resume, send
a message, and ask an AI assistant about approved portfolio content. The
Next.js interface follows the supplied five-page Stitch portfolio design and
consumes the FastAPI portfolio endpoint. Contact and optional assistant
interactions are wired to backend endpoints.

## Delivery order

1. **Foundation:** Complete. The Next.js and FastAPI applications expose a
   public portfolio API and run as separate Render services.
2. **Portfolio:** The designed pages and supplied artwork are integrated.
   Provide a real resume PDF and verified public social/repository URLs before
   publishing resume and social links.
3. **Contact:** The API validates inquiries and sends them by SMTP. Persistent
   storage and production abuse/rate limiting remain to be configured.
4. **AI assistant:** The contact page calls a backend Groq endpoint using
   approved portfolio context. Configure the Groq key and review provider
   settings before enabling it in production.
5. **Launch:** Configure service URLs, SMTP/Groq credentials, and any direct
   browser CORS origins, then verify visitor flows, mobile accessibility,
   error states, and deployment.

## MVP acceptance

- Visitors can browse verified content and use configured social links.
- A supplied resume can be previewed and downloaded.
- A valid contact message is emailed and its delivery outcome is clear;
  invalid requests are rejected. Messages are not currently persisted.
- The assistant answers from approved content and handles unknown answers and
  provider failures without inventing facts. Its API key is never sent to the
  browser.
- The site and API are deployed on Render and key flows have been tested.

## Deferred

Admin dashboard, CMS, GitHub synchronization, meeting booking, analytics,
blog, streaming chat, and other enhancements from the PRDs are not required
for this first release. Until a CMS exists, content updates require a deploy.

## Render considerations

- Deploy Next.js and FastAPI as separate web services; the API binds to
  `0.0.0.0` and Render's `PORT`. Configure only the actual frontend origins
  in the API's CORS settings.
- Service filesystems are ephemeral: do not use local SQLite or uploaded files
  as persistent production storage. Keep the approved resume in the deployment
  until managed object storage is needed.
- Free web services can spin down, and free Render Postgres expires. Review
  [Render's free-tier limits](https://render.com/docs/free) before launch.
- Keep Groq and email credentials in backend environment variables, never in
  Next.js public variables or source control.

## Inputs needed before launch

- Verified biography, experience, projects, achievements and public links.
- The resume PDF and permission to publish its contents.
- Email provider and destination address; Groq credentials and model selection.
- Production domain and final frontend origin for CORS.
- Privacy and retention choices for contact messages. Do not retain chat logs
  by default.

The three PRDs are source material, not proof that proposed skills, employment
details, metrics, links, or project examples are approved for publication.
