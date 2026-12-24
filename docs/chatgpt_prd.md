# **Project Requirements Document (PRD)**

## **AI-Powered Personal Portfolio Website – Sai Naga Raja**

The objective is to build a modern, professional, full-stack portfolio website that showcases your technical expertise, professional experience, education, achievements, and open-source contributions while helping recruiters discover your profile and connect with you.

Rather than building a traditional static portfolio, we will build an **AI-powered interactive developer portfolio** using Next.js, Node.js, FastAPI, and Groq API. This can also serve as a full-stack project to showcase during your interviews.

## **1. Project overview**

| Attribute        | Description                                                          |
| ---------------- | -------------------------------------------------------------------- |
| Project name     | Sai Naga Raja – Developer Portfolio                                  |
| Project type     | AI-powered full-stack web application                                |
| Frontend         | Next.js, React, TypeScript                                           |
| Frontend runtime | Node.js                                                              |
| Backend          | Python, FastAPI                                                      |
| AI integration   | Groq API                                                             |
| Database         | PostgreSQL                                                           |
| Target audience  | Recruiters, hiring managers, developers and professional connections |
| Architecture     | Decoupled frontend and backend                                       |
| Design           | Modern, premium, responsive and minimalistic                         |
| Deployment       | Cloud-based                                                          |

## **2. Technology stack**

[Making a custom 404 page in Next.js - DEV Community](https://images.openai.com/static-rsc-4/bLlalbNp6jrlR_MDbXrZboKQVewUYbl540tPaxrKHfeYhkUuIbcY24EuZwqdvoz2T6syE51AVhW2nzEAnbXMhFU1S9FS9hfRUHcmE0rqe4-MftFGYbc3hxELPbunRQ4RO1h7brQUYFBkCbuY4CGkHzzUDPnQR728ILI1Y17qp2M?purpose=inline)

**Next.js + React**

Frontend framework and server-side rendering

[Node.js Status](https://images.openai.com/static-rsc-4/nYwqzNyzbBHp6kQ_Swy138pqjZ0cc1VtuPT0d9VfRpJLhg8oA7-k5fSh1h1ioH1tSnRHvPPXdi77ArGl9qSL46NPbjPvipFQUk4GOBLXTtWzV0fuR3qiJ5Vfn9O_deRW1u9g0VL8HrCcb9zBUzuQar1mdfTMnzSYkIOjxHoDezE?purpose=inline)

**Node.js**

Frontend development and server runtime

[Fastapi Icon & Logo | Dashboard Icons & Logos](https://images.openai.com/static-rsc-4/A-bFeoTW5Lb-BjpbQmZqGnP5_9VzbT8fAJCN_lfo2NcYm9rhgnBgJJjnjA6sMlzcFceYmRy0xups7OFlrnFvSKq_gjeA-ldzqef4RlSdgpyVCJ8MrRwpfz1ZxLB_00ZP3S1r0SBn4NS_J3jAK7Gwg2jxBimkvnEEq6XRoSqNJGM?purpose=inline)

**FastAPI + Python**

REST APIs, business logic and integrations

[Groq | Web Summit](https://images.openai.com/static-rsc-4/d8Qjzn7WLh5j3IpQu3J6VbKTlHI_sJ8k4bDOOLJJW9NRxHc-kJ1zkj_bRYr5gRmRur7iMg6kQ9yrRmUW9Z1mOuVri4MZtXge6rwFSzQz6m4lg6_hEF3PpvuT_NamSN-I54O_hArpUIf_ElGzhDxRBfLQKwmPkw6hn3azLANP2f0?purpose=inline)

**Groq API**

AI-powered portfolio assistant

[PostgreSQL: Re: GUC flags](https://images.openai.com/static-rsc-4/tYM9k7ZsqTOZnRFn4YRgLAmPkpI9gfBEnrEqdv4H-U9dGKqEu-kXlYUaCIa4i1sBU4XehiMrj-Xg6mb10--iiswKea7Nrlw_0pwZo0fQkGzbuRmqzUHZjFEeST62wR3dXVkgB5WiAL2eMz5eizuwHA-RLh5hIGa0jC-UMulY4VA?purpose=inline)

**PostgreSQL**

Contact messages and dynamic portfolio data

### **Additional technologies**

| Category              | Technology                    |
| --------------------- | ----------------------------- |
| Programming languages | TypeScript, Python            |
| Styling               | Tailwind CSS                  |
| UI components         | shadcn/ui                     |
| Animations            | Motion (Framer Motion)        |
| Icons                 | Lucide, React Icons           |
| API communication     | Fetch API / Axios             |
| ORM                   | SQLAlchemy                    |
| Data validation       | Pydantic                      |
| Database migrations   | Alembic                       |
| Authentication        | JWT or managed authentication |
| Email integration     | Resend / SMTP                 |
| Version control       | Git and GitHub                |
| Containerization      | Docker                        |
| CI/CD                 | GitHub Actions                |
| Monitoring            | Sentry                        |
| Frontend hosting      | Vercel                        |
| Backend hosting       | Render / Railway              |
| Database hosting      | Supabase / Neon               |

Next.js already runs on Node.js, so there is no requirement to build an additional Express.js backend. FastAPI will handle the backend responsibilities.

## **3. Website structure and navigation**

The website should have the following main pages and sections.

**AI Portfolio Assistant**

Accessible from every page

## **4. Functional requirements**

### **FR-01 — Home / Hero section**

The home page should immediately communicate your professional identity.

**SAI.DEV**

About · Projects · Contact

HELLO, WORLD! I'M

# **Sai Naga Raja.**

## **Software Engineer & Developer**

Building reliable software, intelligent applications and meaningful digital experiences.

Explore My Work

Resume

Proposed homepage design concept

Required features:

- Professional profile photograph.
- Name and professional designation.
- Animated introduction.
- Short professional summary.
- Open-to-work status, configurable by admin.
- View projects button.
- Download resume button.
- Social media icons.
- AI assistant floating button.
- Dark and light mode.

### **FR-02 — About Me**

This section should describe your professional journey, interests and career goals.

Content should include your introduction, automotive software development background, embedded systems experience, full-stack development interests, problem-solving abilities, professional goals, hobbies and volunteering activities.

### **FR-03 — Technical Skills**

Skills should be categorized instead of displaying everything in a single list.

**Programming Languages**

C++

Java

Python

JavaScript

TypeScript

**Frontend Development**

React

Next.js

HTML5

CSS3

Tailwind CSS

**Backend Development**

FastAPI

Node.js

Spring Boot

REST APIs

**Embedded & Automotive**

Qt

QNX

HMI

IPC

HUD

Altia

**Database Technologies**

PostgreSQL

MySQL

MongoDB

**Cloud & DevOps**

AWS

GCP

Docker

Jenkins

GitHub Actions

**Engineering Fundamentals**

DSA

OOP

LLD

System Design

Unit Testing

The above is a proposed skills catalog. Only verified skills should be published, with optional classifications such as proficient, familiar and currently learning.

### **FR-04 — Professional Experience**

Display professional experience using a vertical timeline.

## **Software Developer**

**Quest Global — General Motors Project**

Employment dates to be confirmed

Automotive software development · IPC Cluster · HUD

- Instrument cluster and HMI development.
- Single-plane HUD with 2D and 3D content.
- Boot performance optimization.
- Driver assistance and Super Cruise features.
- Static code analysis and CI/CD validation.
- Unit testing and software quality improvements.

Each experience entry must support company logo, designation, duration, location, responsibilities, technologies, key achievements and measurable business impact.

### **FR-05 — Education**

1. **B.Tech — Computer Science and Engineering**

   KL University

   2024 · CGPA: 9.04
2. **Diploma — Mechanical Engineering**

   MIC College

   CGPA: 6.5
3. **Secondary School Education**

   Nagarjuna English Medium High School

   CGPA: 8.5

The education section should also support coursework, academic achievements and relevant academic projects.

### **FR-06 — Personal Projects**

Every project should be displayed using a professional project card.

AI Portfolio

**AI-Powered Portfolio**

Next.js · FastAPI · Groq

An intelligent portfolio with an interactive AI assistant.

Source code

Trip Splitter

**Trip Expense Splitter**

Potential project showcase

Expense management and group payment calculations.

Source code

| Project field            | Requirement             |
| ------------------------ | ----------------------- |
| Project name             | Mandatory               |
| Description              | Mandatory               |
| Thumbnail                | Mandatory               |
| Technology stack         | Mandatory               |
| GitHub repository        | Optional                |
| Live demo                | Optional                |
| Architecture diagram     | Optional                |
| Screenshots              | Optional                |
| Challenges and solutions | Recommended             |
| Project status           | Completed / In progress |
| Featured project         | Configurable            |

Users should be able to filter projects by Full Stack, Backend, AI/ML, Embedded Systems and Open Source.

### **FR-07 — Open Source Contributions**

Integrate the GitHub API to automatically retrieve public contribution information.

| Feature               | Requirement                           |
| --------------------- | ------------------------------------- |
| GitHub profile        | Display profile information           |
| Public repositories   | Automatically fetch repositories      |
| GitHub stars          | Display repository stars              |
| Forks                 | Display fork counts                   |
| Pull requests         | Display relevant public contributions |
| Programming languages | Display language distribution         |
| Contribution graph    | Display contribution activity         |
| Featured repositories | Manually configurable                 |
| Last updated          | Display synchronization timestamp     |

GitHub responses should be cached to avoid unnecessary API requests and rate-limit issues.

### **FR-08 — Achievements**

Showcase measurable professional and academic achievements.

# **8–10s**

**Boot time improvement**

Reported maximum improvement on selected display variants

# **40+**

**Vehicle variants**

Automotive software development exposure

# **9.04**

**B.Tech CGPA**

Computer Science and Engineering

## **2D + 3D**

**Single-plane HUD**

Automotive display development

Professional achievements should be published only after verifying accuracy and ensuring they do not disclose confidential client information.

### **FR-09 — Certifications**

The certifications section should support certification name, issuing organization, issue date, expiry date, credential ID, certificate image and verification link.

AWS, Google Cloud, Red Hat, Scaler and other certifications can be included once their completion and credential details are verified.

### **FR-10 — Resume**

Provide a dedicated resume page rather than just a download button.

| Feature                       | Priority |
| ----------------------------- | -------- |
| Online PDF preview            | High     |
| Download resume               | High     |
| Mobile-friendly viewer        | High     |
| Resume last updated date      | Medium   |
| Admin resume upload           | High     |
| Multiple resume versions      | Medium   |
| Anonymous download statistics | Low      |

You could maintain different resume versions for software engineering, full-stack development and embedded software development.

### **FR-11 — Social Media**

Create a dedicated social media section and also display social icons in the header and footer.

**LinkedIn**

Professional networking

**GitHub**

Repositories and contributions

**X / Twitter**

Technology and personal updates

**Gmail**

Professional email communication

**Instagram**

Personal and social activities

**LeetCode**

Problem-solving profile

**HackerRank**

Coding challenges

**WhatsApp**

Optional direct communication

All social links should be configurable without modifying the source code. Unconfigured profiles should remain hidden.

### **FR-12 — Contact Me**

Visitors should be able to send messages directly through the website.

# **Let's connect!**

Interested in working together, discussing opportunities or collaborating on a project?

Full name

Email address

Company / Organization

Reason for contactingSelect a reasonMessage

&#x20;Send MessageProposed contact form interface

Backend requirements include input validation, database storage, email notification to you, optional acknowledgement to the sender, spam protection and rate limiting.

### **FR-13 — Schedule a Meeting**

Recruiters and visitors should be able to schedule a conversation with you.

The website can integrate Calendly or Google Calendar appointment scheduling. Visitors can select an available slot, provide meeting details and receive confirmation without exposing your private calendar information.

## **5. AI Portfolio Assistant — Groq API**

This should be the standout feature of your portfolio.

Instead of recruiters manually searching through your resume, they can interact with an AI assistant that answers questions about your professional profile.

**Ask Sai AI**

AI-powered portfolio assistant

Demo

Hi! I'm Sai's AI portfolio assistant. Ask me anything about his experience, technical skills, projects or achievements.

What is Sai's biggest technical achievement?

Sai worked on automotive cluster boot performance optimization, achieving improvements of up to approximately 8–10 seconds on selected display variants.

Suggested questions

What are his skills?

Show his projects

Explain his experience

How can I contact him?

Illustrative conversation — not a live Groq integration

### **AI functional requirements**

| ID    | Requirement                                      |
| ----- | ------------------------------------------------ |
| AI-01 | Answer questions about your professional profile |
| AI-02 | Explain technical skills and experience          |
| AI-03 | Summarize your resume                            |
| AI-04 | Recommend relevant projects to recruiters        |
| AI-05 | Provide contact and meeting information          |
| AI-06 | Maintain conversation context                    |
| AI-07 | Support streaming responses                      |
| AI-08 | Provide suggested questions                      |
| AI-09 | Avoid fabricated information                     |
| AI-10 | Reject unrelated or inappropriate requests       |
| AI-11 | Protect against prompt injection                 |
| AI-12 | Apply token limits and rate limiting             |
| AI-13 | Never expose private data or API keys            |

### **AI knowledge base**

The AI assistant should retrieve information exclusively from approved portfolio content, including your resume, professional experience, projects, education, achievements, certifications and FAQs.

For the initial version, structured JSON or Markdown files can serve as the knowledge base. Later, Retrieval-Augmented Generation (RAG) using PostgreSQL with pgvector can be implemented.

Groq should be called exclusively from the FastAPI backend. The API key must never be exposed to the browser.

## **6. System architecture**

### **Architecture principles**

- Separation of frontend and backend responsibilities.
- Modular and reusable components.
- RESTful API architecture.
- Independent frontend and backend deployment.
- Secure server-side third-party integrations.
- Extensible architecture for future enhancements.

A modular monolith backend is recommended initially rather than introducing unnecessary microservices for a personal portfolio.

## **7. Backend API requirements**

All APIs should use the versioned prefix `/api/v1`.

| Method | Endpoint               | Purpose                   |
| ------ | ---------------------- | ------------------------- |
| GET    | `/profile`             | Personal profile          |
| GET    | `/skills`              | Technical skills          |
| GET    | `/experience`          | Work experience           |
| GET    | `/education`           | Education details         |
| GET    | `/projects`            | List projects             |
| GET    | `/projects/{slug}`     | Project details           |
| GET    | `/achievements`        | Achievements              |
| GET    | `/certifications`      | Certifications            |
| GET    | `/socials`             | Social media links        |
| GET    | `/github/stats`        | GitHub statistics         |
| GET    | `/github/repos`        | Public repositories       |
| GET    | `/resume`              | Resume metadata           |
| GET    | `/resume/download`     | Download resume           |
| POST   | `/contact`             | Submit contact message    |
| POST   | `/chat`                | AI assistant conversation |
| GET    | `/health`              | Backend health check      |
| POST   | `/admin/login`         | Admin authentication      |
| GET    | `/admin/messages`      | View contact messages     |
| POST   | `/admin/projects`      | Create project            |
| PUT    | `/admin/projects/{id}` | Update project            |
| DELETE | `/admin/projects/{id}` | Delete project            |

Additional authenticated CRUD endpoints should be implemented for all admin-managed content.

FastAPI should automatically generate Swagger and ReDoc documentation.

## **8. Database design**

Additional database tables:

| Table              | Purpose                                  |
| ------------------ | ---------------------------------------- |
| `social_links`     | Social media URLs                        |
| `contact_messages` | Visitor enquiries                        |
| `resumes`          | Resume versions                          |
| `admin_users`      | Administrator accounts                   |
| `chat_sessions`    | Optional anonymous conversation sessions |
| `chat_messages`    | Optional conversation history            |
| `github_cache`     | Cached GitHub data                       |
| `site_settings`    | Website configuration                    |
| `testimonials`     | Approved professional recommendations    |
| `analytics_events` | Privacy-conscious website statistics     |

## **9. Admin dashboard**

This is an important feature that is often missing from portfolio websites. You should be able to update your portfolio without changing the code or redeploying the application.

**Portfolio Admin**

Dashboard layout preview

# **1,248**

Website visitors

# **86**

Resume downloads

# **12**

Contact messages

# **154**

AI conversations

**Content management**

Manage profile

Manage skills and experience

Manage projects

Upload resume

Contact inbox

Manage social links

AI knowledge base

Website settings

Illustrative dashboard with sample statistics

The admin dashboard must be protected by authentication. Public visitors must not have access to admin operations.

## **10. Additional features**

These are the features I would add beyond your original requirements.

| Feature                   | Priority | Purpose                                      |
| ------------------------- | -------- | -------------------------------------------- |
| Testimonials              | High     | Recommendations from managers and colleagues |
| Technical blog            | Medium   | Publish engineering articles                 |
| Coding profiles           | High     | LeetCode and other platforms                 |
| Schedule a meeting        | High     | Recruiter communication                      |
| Professional case studies | High     | Demonstrate technical problem-solving        |
| Website analytics         | Medium   | Understand visitor engagement                |
| Volunteering section      | Medium   | Showcase social contributions                |
| Dark/light mode           | High     | Improve user experience                      |
| SEO optimization          | High     | Improve search visibility                    |
| Custom domain             | High     | Establish professional identity              |
| AI resume matching        | Future   | Match your profile against a job description |
| Real-time chat            | Future   | Direct live communication with visitors      |

For the initial release, the contact form and meeting scheduler are sufficient for human communication. Real-time person-to-person chat would require additional WebSocket infrastructure and online presence management.

## **11. UI/UX design requirements**

SAI.DEV

SOFTWARE ENGINEER

# **Build. Learn. Innovate.**

Featured projects

Dark mode

SAI.DEV

SOFTWARE ENGINEER

# **Build. Learn. Innovate.**

Featured projects

Light mode

Background

\#0b1120

Primary

\#6366f1

Accent

\#8b5cf6

Secondary

\#14b8a6

Light

\#f8fafc

| Design element | Requirement                            |
| -------------- | -------------------------------------- |
| Typography     | Inter / Geist                          |
| Layout         | Clean, modern developer portfolio      |
| Navigation     | Sticky responsive navbar               |
| Animations     | Subtle scroll and hover animations     |
| Mobile support | Fully responsive                       |
| Accessibility  | WCAG 2.2 AA target                     |
| Cards          | Modern minimalistic styling            |
| Icons          | Consistent icon library                |
| Theme          | Dark, light and system preference      |
| Footer         | Social links, navigation and copyright |

## **12. Recommended project folder structure**

Use a monorepo containing both the frontend and backend.

**sai-portfolio/**

├── frontend/\
│   ├── src/\
│   │   ├── app/\
│   │   │   ├── about/\
│   │   │   ├── experience/\
│   │   │   ├── education/\
│   │   │   ├── projects/\
│   │   │   ├── open-source/\
│   │   │   ├── achievements/\
│   │   │   ├── certifications/\
│   │   │   ├── resume/\
│   │   │   ├── blog/\
│   │   │   ├── contact/\
│   │   │   └── admin/\
│   │   ├── components/\
│   │   │   ├── ui/\
│   │   │   ├── layout/\
│   │   │   ├── sections/\
│   │   │   └── chatbot/\
│   │   ├── hooks/\
│   │   ├── services/\
│   │   ├── lib/\
│   │   ├── types/\
│   │   └── styles/\
│   ├── public/\
│   ├── tests/\
│   ├── package.json\
│   ├── next.config.ts\
│   └── .env.example\
│\
├── backend/\
│   ├── app/\
│   │   ├── main.py\
│   │   ├── api/\
│   │   │   └── v1/\
│   │   ├── core/\
│   │   ├── models/\
│   │   ├── schemas/\
│   │   ├── repositories/\
│   │   ├── services/\
│   │   │   ├── groq_service.py\
│   │   │   ├── github_service.py\
│   │   │   └── email_service.py\
│   │   ├── knowledge_base/\
│   │   ├── database/\
│   │   └── utils/\
│   ├── tests/\
│   ├── alembic/\
│   ├── requirements.txt\
│   ├── Dockerfile\
│   └── .env.example\
│\
├── docs/\
│   ├── PRD.md\
│   ├── ARCHITECTURE.md\
│   ├── API_DOCUMENTATION.md\
│   └── DATABASE_DESIGN.md\
│\
├── .github/\
│   └── workflows/\
├── docker-compose.yml\
├── .gitignore\
└── README.md

## **13. Environment configuration**

**Frontend —&#x20;**`.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**Backend —&#x20;**`.env`

```env
APP_NAME=Sai Portfolio API
APP_ENV=development

DATABASE_URL=
GROQ_API_KEY=
GROQ_MODEL=
GITHUB_USERNAME=
GITHUB_TOKEN=

SECRET_KEY=
ALLOWED_ORIGINS=http://localhost:3000

SMTP_HOST=
SMTP_PORT=
SMTP_USERNAME=
SMTP_PASSWORD=
CONTACT_EMAIL=
```

The Groq model should be configurable so that you can switch between supported models without modifying the application code.

Actual `.env` files must be excluded from Git.

## **14. Non-functional requirements**

| Category         | Requirement                                                 |
| ---------------- | ----------------------------------------------------------- |
| Performance      | LCP target of 2.5 seconds or less                           |
| Interactivity    | INP target of 200 ms or less                                |
| Visual stability | CLS target of 0.1 or less                                   |
| API performance  | Target under 500 ms for cached non-AI reads                 |
| Security         | HTTPS, authentication, input validation                     |
| AI security      | Prompt injection protection and approved knowledge base     |
| Scalability      | Support concurrent visitors and configurable request limits |
| Availability     | Graceful fallback when third-party APIs fail                |
| Accessibility    | Keyboard navigation and screen reader support               |
| Maintainability  | Modular code and documentation                              |
| Privacy          | Minimal collection of personal information                  |
| Compatibility    | Chrome, Safari, Firefox and Edge                            |
| SEO              | Sitemap, robots.txt, metadata and Open Graph                |
| Reliability      | Error handling, logging and database backups                |

## **15. Testing requirements**

| Testing type          | Recommended tool                          |
| --------------------- | ----------------------------------------- |
| Frontend unit testing | Vitest                                    |
| Component testing     | React Testing Library                     |
| Backend unit testing  | Pytest                                    |
| API testing           | FastAPI TestClient / HTTPX                |
| End-to-end testing    | Playwright                                |
| Manual API testing    | Postman                                   |
| Performance testing   | Lighthouse                                |
| Accessibility testing | axe-core                                  |
| Security testing      | Dependency scanning and OWASP checks      |
| AI testing            | Predefined question-and-answer evaluation |

Critical scenarios include successful contact submission, failed email delivery, invalid admin credentials, resume download, GitHub API rate limits, Groq API failures, hallucination prevention and responsive navigation.

## **16. Development roadmap**

Since you have a holiday period available, you could target a working MVP in 10 focused development days.

## **10-day development tracker**

0/10

Day 1 — Project setup

Next.js, FastAPI, GitHub repository, database and architecture

Day 2 — Frontend foundation

Navbar, footer, themes, responsive layout and hero section

Day 3 — Portfolio sections

About, skills, experience and education

Day 4 — Projects and resume

Project cards, achievements, certifications and resume viewer

Day 5 — Backend development

Database models, migrations, schemas and REST APIs

Day 6 — Contact and integrations

Contact form, email notifications and GitHub API

Day 7 — Groq AI assistant

Knowledge base, chat API and streaming chat UI

Day 8 — Admin dashboard

Authentication and essential content management

Day 9 — Testing and optimization

API tests, security, responsiveness and SEO

Day 10 — Deployment

Cloud deployment, documentation and final validation

0% of development milestones completed

This is an ambitious MVP schedule, not a guarantee that all production-ready features can be completed in ten days. Advanced admin functionality, RAG, blogging and real-time chat can be developed afterward.

## **17. Estimated deployment costs**

| Service            | Provider         | Initial cost                        |
| ------------------ | ---------------- | ----------------------------------- |
| Frontend hosting   | Vercel           | Free tier, if eligible              |
| Backend hosting    | Render           | Free tier, if available             |
| Database           | Neon / Supabase  | Free tier                           |
| AI integration     | Groq             | Free developer limits, if available |
| GitHub integration | GitHub API       | Free within limits                  |
| Email service      | Resend           | Free tier within limits             |
| Monitoring         | Sentry           | Free tier                           |
| Custom domain      | Domain registrar | ₹800–₹1,500/year approx.            |

**Estimated starting cost: ₹0 without a custom domain**, assuming the project stays within applicable free-tier limits. Hosting availability, usage limits and pricing should be verified before deployment.

## **18. Project acceptance criteria**

The project will be considered MVP-complete when:

- All core portfolio sections are implemented and responsive.
- Frontend communicates successfully with FastAPI.
- PostgreSQL stores dynamic portfolio content.
- GitHub public repositories are displayed.
- Visitors can view and download your resume.
- Contact messages are stored and email notifications are sent.
- Groq-powered AI assistant answers questions using verified portfolio information.
- Admin can securely update essential portfolio content.
- API keys and sensitive information are protected.
- The application is deployed publicly.
- GitHub repository includes setup instructions, architecture and API documentation.

## **19. Final project scope**

# **13+**

Portfolio sections

# **20+**

REST API operations

# **3+**

External integrations

# **1**

Intelligent AI assistant

**Core architecture**

Next.js + Node.js + TypeScript + FastAPI + Python + PostgreSQL + Groq API + Docker + GitHub Actions

My recommendation is to build this as a **production-quality full-stack engineering project**, not simply a portfolio website. It will demonstrate frontend development, backend development, database design, REST APIs, AI integration, authentication, system design, testing and cloud deployment.

I have proposed PostgreSQL, Tailwind CSS, an admin dashboard, GitHub integration, meeting scheduling and a purple-based design theme as additional requirements. These are architectural and design recommendations rather than mandatory choices you specified. Your employment dates, social media URLs, resume, certifications and public project details still need to be confirmed before publishing.

The next development step should be creating the **Software Requirements Specification (SRS), Low-Level Design (LLD), and initial frontend and backend project scaffolding** based on this PRD.