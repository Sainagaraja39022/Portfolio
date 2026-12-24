# Project Requirement Document (PRD): Personal Portfolio Website

**Owner:** Sai Naga Raja Agraharapu  
**Location:** Hyderabad, Telangana, India  
**Date:** December 24, 2026  
**Architecture:** Decoupled Full-Stack — Next.js (Node.js) Frontend + FastAPI (Python) Backend + Groq API  

---

## 1. Project Overview & Goals
A modern, fast, responsive personal portfolio website for Sai Naga Raja Agraharapu (Software Developer with 2+ years of experience in automotive HMI/IPC cluster development, C++, Python, Java, and AI workflow prototyping). The site showcases technical expertise, work experience, education, open-source contributions, achievements, and an interactive **Talk With Me** experience powered by Groq API so recruiters, hiring managers, and collaborators can get instant answers about Sai’s background or send inquiries directly.

---

## 2. Technology Stack

| Layer | Technology | Role & Notes |
| :--- | :--- | :--- |
| **Frontend** | **Next.js 16.5 (Node.js runtime)** | App Router, Server & Client Components, Turbopack builds, React, TypeScript, Tailwind CSS, `lucide-react` icons, Framer Motion (subtle animations) |
| **Backend** | **FastAPI 0.168+ (Python 3.12/3.13)** | Async REST API, Pydantic validation, CORS middleware, rate limiting, Swagger/OpenAPI docs |
| **AI Integration** | **Groq API** | Powers the “Talk With Me” AI assistant, resume Q&A, and contact message categorization using fast inference models (e.g., `GPT OSS 20B` or `GPT OSS 120B`, with `Llama Prompt Guard 2` optionally screening inputs) |
| **Database / Storage** | **SQLite / PostgreSQL (optional)** | Stores contact form submissions, chat session logs (if enabled), and resume download counts |
| **Email Service** | **Resend / SMTP** | Delivers contact form messages directly to Gmail |

---

## 3. Core Pages & Functional Requirements

### A. Requested Sections
* **Home / Hero Section:** Brief introduction, role title (*Software Developer | C++, Java, Python & AI Workflows*), location (Hyderabad, India), concise value proposition, and primary CTAs (*View Resume*, *Talk With Me*, *Contact Me*).
* **About Page:** Narrative covering professional journey, B.Tech background from K L University (2024), transition into software engineering and automotive HMI/IPC systems, upskilling in Data Structures & Algorithms (Scaler Academy), and interest in AI automation.
* **Work Experience:** Chronological timeline featuring role title, company, dates, key responsibilities, impact metrics, and tech stack tags.
* **Education:** Academic timeline including B.Tech degree from K L University (2024), relevant coursework, and continuous learning certifications/programs (e.g., Scaler Academy Intermediate DSA).
* **Skills Section:** Categorized visual grid with proficiency indicators or tags:
  * *Languages:* C++, Python, Java, TypeScript/JavaScript
  * *Core CS & Embedded:* Data Structures & Algorithms, Multithreading, Automotive HMI/IPC, Google Test
  * *Web & APIs:* Next.js, FastAPI, REST APIs, Node.js
  * *AI & Automation:* Groq API, Gemini API, Google AI Studio, n8n, Prompt Engineering
  * *Tools:* Git, GitHub, Docker, Linux
* **Open Source & Open Source Projects:** Dedicated cards linking to GitHub repositories, highlighting problem solved, tech stack, role/contributions, stars/forks (fetched via FastAPI from the GitHub API and cached), and live demo links.
* **Achievements:** Hackathons, academic honors, problem-solving milestones, completed programs, and project recognitions.
* **Resume Section:**
  * Inline PDF viewer/preview inside the browser.
  * One-click **Download PDF** button.
  * Print-friendly layout summary.
* **Dedicated Social Media Section:** Prominent, standalone bar/grid with crisp icons, handle labels, and external links (opening in a new tab with `rel="noopener noreferrer"`):
  * **GitHub** (code & open source)
  * **LinkedIn** (professional networking)
  * **X / Twitter** (thoughts & tech updates)
  * **Instagram** (personal photography & updates)
  * **Gmail** (`mailto:` link + one-click copy-email button with toast feedback)
* **Contact Me & “Talk With Me” Experience:**
  * **Direct Contact Form:** Name, Email, Subject, Message, optional inquiry type (*Hiring*, *Collaboration*, *General*). Validated on frontend and backend; sends email notification via FastAPI.
  * **Interactive AI Assistant (“Talk With Me”):** Floating widget or dedicated `/chat` section where visitors can ask questions about Sai’s experience, projects, skills, or availability. FastAPI injects a curated system prompt (built from Sai’s resume and project data) and streams responses from the Groq API.

### B. Recommended Additions (Previously Missed)
* **Featured Engineering Projects:** Separate showcase for personal/professional projects that aren’t strictly open-source (e.g., n8n automation workflows, Gemini API prototypes, embedded/system design demos) with architecture diagrams and case studies.
* **Certifications & Courses:** Dedicated sub-section under Education or Achievements for verifiable credentials.
* **Engineering Notes / Blog:** Optional MDX-powered section for sharing C++/Java deep dives, DSA notes, or AI workflow tutorials.
* **Theme Toggle:** Dark Mode (default for developer portfolios) and Light Mode with persisted preference.
* **Availability Status Badge:** e.g., *"Open to Software Engineer opportunities"* toggleable via backend config.
* **SEO & Social Previews:** Dynamic Open Graph (`og:image`), meta descriptions, `sitemap.xml`, `robots.txt`, and JSON-LD `Person` schema.
* **Command Palette (`Ctrl+K` / `Cmd+K`):** Quick keyboard navigation across sections, resume download, and social links.
* **Analytics & Telemetry:** Privacy-friendly pageview and button-click tracking (resume downloads, social clicks) without heavy cookies.

---

## 4. Backend API Specification (FastAPI)

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/health` | `GET` | Health check for monitoring |
| `/api/chat` | `POST` | Sends visitor message + brief conversation history to Groq API with Sai’s portfolio context; supports streaming (SSE) |
| `/api/contact` | `POST` | Validates form payload via Pydantic, optionally tags urgency/category via Groq API, stores submission, and triggers email |
| `/api/github/repos` | `GET` | Fetches and caches public open-source repositories & contribution stats from GitHub API |
| `/api/resume` | `GET` | Serves the latest PDF resume and increments a download counter |
| `/api/profile` | `GET` | Optional endpoint serving structured JSON data for experience, education, skills, and achievements |

---

## 5. Non-Functional Requirements
* **Performance:** Lighthouse score ≥ 90 across Performance, Accessibility, Best Practices, and SEO. Use Next.js Image Optimization and static generation (SSG/ISR) for content pages.
* **Security:**
  * Keep `GROQ_API_KEY` and email credentials strictly in FastAPI environment variables (`.env`), never exposed to the Next.js client.
  * Configure strict **CORS** on FastAPI allowing only the portfolio frontend domain.
  * Add **rate limiting** (e.g., `slowapi`) on `/api/chat` and `/api/contact` to prevent API quota abuse.
  * Add a honeypot field or Turnstile/reCAPTCHA on the contact form to block spam.
* **Responsiveness:** Mobile-first design tested across mobile (375px), tablet (768px), and desktop (1280px+).
* **Accessibility:** Semantic HTML, ARIA labels on icon-only social links, keyboard navigation, and WCAG AA color contrast.

---

## 6. Deployment & Environment Setup
* **Frontend (Next.js / Node.js):** Vercel, Railway, or Render. Environment variable: `NEXT_PUBLIC_API_BASE_URL`.
* **Backend (FastAPI):** Render, Railway, Fly.io, or a Docker container on a VPS. Environment variables: `GROQ_API_KEY`, `GITHUB_TOKEN` (optional, for higher rate limits), `SMTP_HOST`/`RESEND_API_KEY`, `ALLOWED_ORIGINS`.

---

## 7. Development Roadmap
1. **Phase 1 — Foundation:** Initialize Next.js 16.5 (TypeScript + Tailwind CSS) and FastAPI 0.168+ repositories; set up CORS, `/api/health`, and shared layout with dark/light theme and social icon bar.
2. **Phase 2 — Core Content Pages:** Build Hero, About, Work Experience, Education, Skills, Achievements, and Resume viewer/download.
3. **Phase 3 — API Integrations:** Connect FastAPI to GitHub API (Open Source section), build `/api/contact` with email delivery, and integrate Groq API for the “Talk With Me” AI chat widget.
4. **Phase 4 — Polish & Launch:** Add SEO metadata, Open Graph cards, rate limiting, mobile responsiveness QA, and deploy frontend + backend.