# Portfolio MVP plan

## Goal

Give visitors a way to explore the portfolio, view or download a resume, send
a message, and ask an AI assistant about approved portfolio content. The
Next.js interface is deliberately a placeholder during the initial backend
foundation work.

## Delivery order

1. **Foundation:** Set up the Next.js and FastAPI applications, a public
   versioned API, basic tests, and Render deployment configuration.
2. **Portfolio and resume:** Confirm the content and social links, expose the
   portfolio data, and provide a real PDF for in-browser viewing and download.
   Build a responsive, accessible frontend to present them.
3. **Contact:** Validate submissions on the backend, protect against spam and
   abuse, store messages in persistent PostgreSQL, and notify the owner using
   an email provider. Surface delivery failures rather than silently reporting
   that a notification was sent.
4. **AI assistant:** Use Groq from FastAPI only, with a configurable model and
   approved portfolio content. Disclose that it is AI, limit input and usage,
   avoid inventing answers or commitments, and direct visitors to contact
   when it cannot answer or the service is unavailable.
5. **Launch:** Connect the frontend and API on Render, configure explicit CORS
   origins and secrets, and test the visitor flows, mobile accessibility,
   error states, and deployment.

## MVP acceptance

- Visitors can browse verified content and use configured social links.
- A supplied resume can be previewed and downloaded.
- A valid contact message is persisted and its notification outcome is clear;
  invalid or abusive requests are rejected.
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
- Privacy and retention choices for contact messages and any AI conversation
  data. Do not retain chat logs by default.

The three PRDs are source material, not proof that proposed skills, employment
details, metrics, links, or project examples are approved for publication.
