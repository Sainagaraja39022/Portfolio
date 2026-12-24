# Portfolio Website: Project Requirements

Dec 24, 2026 · @Sai

## Overview

This project is a personal portfolio website that presents your work and lets visitors talk to you. It uses Next.js (running on Node.js) for the frontend, FastAPI for the backend and the Groq API for AI features.

**Goals**

- Show your skills, experience, education, projects, open source work and achievements in one place.
- Let recruiters view or download your resume within two clicks.
- Let visitors contact you, book a call or ask an AI assistant about you.
- Let you update content without changing code.

**Audience:** recruiters, hiring managers, potential clients, collaborators and open source peers.

| In scope for version 1 | Later |
| --- | --- |
| All portfolio pages and social links | Blog |
| Contact form and call booking link | Testimonials |
| AI assistant using Groq | Voice chat |
| Private admin page | Multiple languages |

## Pages and features

The site has ten public pages, with social links in the header or footer of every page.

| Page | Route | What it must show |
| --- | --- | --- |
| Home | `/` | Name, role, photo, short pitch, featured projects, buttons for resume and contact |
| About | `/about` | Biography, interests, current focus, location |
| Skills | `/skills` | Skills grouped by category, such as languages, frameworks and tools |
| Work experience | `/experience` | Timeline with company, role, dates, achievements and tech used |
| Education | `/education` | Degrees, institutions, dates, courses and certifications |
| Projects | `/projects` | Cards with filters by tag, each with a detail page, demo link and code link |
| Open source | `/open-source` | Contributions and own repositories, with stars and pull requests from the GitHub API |
| Achievements | `/achievements` | Awards, hackathons, publications and certificates with proof links |
| Resume | `/resume` | In-browser PDF view and download button |
| Contact | `/contact` | Form, email, social links and call booking |

**Social links**

- Supported: GitHub, LinkedIn, X (Twitter), Instagram, Gmail, YouTube and custom links.
- You paste each URL or email address in the admin page, and the matching icon appears.
- Empty links stay hidden. External links open in a new tab, and Gmail opens an email draft.

**Added to your list:** light and dark themes, a custom 404 page, search engine tags, a privacy note and basic visitor analytics.

## Talk with me

Visitors get three ways to reach you: an AI assistant for instant answers, a form and a call booking link.

**Contact form**

- Fields: name, email, subject and message.
- The backend validates input, saves the message and emails you.
- Spam protection: a hidden honeypot field and a limit of 5 submissions per IP address per hour.

**Call booking:** an embedded Cal.com or Calendly link.

**AI assistant**

- A chat button on every page answers questions about your skills, projects and experience.
- It answers only from your published portfolio content. If it does not know, it offers the contact form.
- It states that it is an AI and does not speak for you on salary, availability or commitments.
- Replies stream as they are generated.
- The Groq key stays on the backend and never reaches the browser.

**Models and limits**

Use `openai/gpt-oss-20b` first and `openai/gpt-oss-120b` as the fallback. Keep model names in environment variables, because Groq has [retired several models](https://console.groq.com/docs/deprecations) in 2026.

Each of these models allows 10 requests a minute, 100 a day, 8,000 tokens a minute and 200,000 tokens a day on the [free plan](https://console.groq.com/docs/rate-limits?tab=free). At about 4,000 tokens per question, that is roughly 2 answers a minute and 50 a day per model. Therefore:

- Limit each visitor to 10 questions a day and each question to 500 characters.
- Keep the portfolio context under 3,000 tokens and cache common answers.
- When limits are reached, show the contact form instead of an error.
- Move to the paid Developer plan if traffic grows. [Listed prices](https://console.groq.com/docs/models.md) per million input / output tokens are $0.17 / $0.36 for 20B and $0.33 / $0.71 for 120B.

## Admin and content management

A private `/admin` area lets you, as the only user, manage all content.

- Secure login with a hashed password and an expiring session cookie.
- Add, edit, delete, reorder and publish skills, experience, education, projects and achievements.
- Manage social links, profile text and photo.
- Upload a new resume PDF, which replaces the public one.
- Read contact messages and mark them as handled.
- Turn the AI assistant on or off and view its usage.

## Architecture and tech stack

The browser talks to Next.js, and FastAPI handles all data and outside services.

*Diagram: All data and secrets sit behind the FastAPI backend (system architecture)*

+ Browser · Visitors and you as admin
+ Next.js frontend · Pages, chat window, admin UI
+ FastAPI backend (highlighted) · Login, validation, rate limits
+ PostgreSQL · Content and messages
+ Groq API · AI assistant replies
+ Email and GitHub · Alerts and repository data
+ Browser → Next.js frontend
+ Next.js frontend → FastAPI backend
+ FastAPI backend → PostgreSQL, Groq API, Email and GitHub

| Layer | Choice |
| --- | --- |
| Frontend | Next.js 16 (latest patched release, App Router), TypeScript, Tailwind CSS, Node.js 24 LTS |
| Backend | Python, FastAPI, Pydantic, SQLAlchemy, Alembic |
| Database | PostgreSQL (hosted by Neon or Supabase) |
| File storage | Supabase Storage or S3-compatible storage for resume and images |
| AI | Groq Python SDK |
| Email | Resend or SMTP |
| Hosting | Vercel for the frontend, Render or Railway for the backend |
| Delivery | GitHub repository, GitHub Actions for tests and deployment |

Next.js ships [regular security releases](https://nextjs.org/blog), so keep it updated.

## Data model and API

| Table | Main fields |
| --- | --- |
| `profile` | name, headline, bio, photo URL, resume URL |
| `social_links` | platform, URL, order, visible |
| `skills` | name, category, level, order |
| `experiences` | company, role, start date, end date, description, tech |
| `education` | institution, degree, start date, end date, details |
| `projects` | title, slug, summary, description, tags, repository URL, demo URL, is open source, featured |
| `achievements` | title, issuer, date, description, proof URL |
| `messages` | name, email, subject, body, status, created at |
| `chat_logs` | session ID, question, answer, tokens used, created at |
| `admin_user` | email, password hash |

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| GET | `/api/v1/profile` | Profile and social links | Public |
| GET | `/api/v1/{resource}` | List skills, experiences, education, projects or achievements | Public |
| GET | `/api/v1/projects/{slug}` | One project | Public |
| GET | `/api/v1/github` | Cached repository and pull request data | Public |
| POST | `/api/v1/contact` | Send a message | Public, rate limited |
| POST | `/api/v1/chat` | Streamed AI reply | Public, rate limited |
| POST | `/api/v1/auth/login` | Admin sign in | Public, rate limited |
| POST, PUT, DELETE | `/api/v1/admin/{resource}` | Manage content and uploads | Admin |
| GET, PATCH | `/api/v1/admin/messages` | Read and update messages | Admin |

## Non-functional requirements

| Area | Requirement |
| --- | --- |
| Performance | Main content loads within 2.5 seconds on mobile; Lighthouse score of 90 or higher |
| Responsive design | Works from 360 px phones to desktop screens |
| Accessibility | Meets WCAG 2.2 AA, including keyboard use and image descriptions |
| Security | HTTPS, restricted CORS, input validation, secrets in environment variables |
| Privacy | Tell visitors chats are sent to Groq and logged; delete logs after 30 days |
| SEO | Server-rendered pages, sitemap, meta tags and social preview images |
| Reliability | Portfolio pages stay readable from cache if the backend or Groq is down |
| Testing | Pytest for the API, Playwright for key visitor and admin flows |

## Milestones and acceptance

The plan has five phases, estimated at about five weeks of part-time work.

| Phase | Work | Estimate |
| --- | --- | --- |
| 1 | Design, repository setup, database and API skeleton | 1 week |
| 2 | Public pages, social links and resume | 1.5 weeks |
| 3 | Admin area and content management | 1 week |
| 4 | Contact form, booking and AI assistant | 1 week |
| 5 | Testing, SEO, deployment and custom domain | 0.5 week |

**Version 1 is accepted when:**

- [ ] All ten pages work on phone and desktop.
- [ ] A content change in admin appears on the site without a new deployment.
- [ ] A contact message is saved and reaches your email.
- [ ] The assistant answers from your content and declines unrelated questions.
- [ ] Reaching a Groq limit shows the contact option.
- [ ] The Groq key is absent from all browser code and requests.

**Open questions**

- [ ] Which domain name will you use?
- [ ] Which visual style do you prefer: minimal, creative or developer terminal?
- [ ] Do you want a blog in version 1?
