import logging
import smtplib
import ssl
from email.message import EmailMessage

import httpx
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse

from app import content
from app.config import Settings
from app.schemas import (
    Achievement,
    ChatRequest,
    ChatResponse,
    ContactRequest,
    ContactResponse,
    EducationEntry,
    ExperienceEntry,
    HealthResponse,
    Portfolio,
    Profile,
    Project,
    Skill,
)

logger = logging.getLogger(__name__)


def _send_contact_email(settings: Settings, request: ContactRequest) -> None:
    if settings.resend_api_key or settings.resend_from_email:
        if not (
            settings.resend_api_key
            and settings.resend_from_email
            and settings.contact_to_email
        ):
            raise HTTPException(
                status_code=503,
                detail="Contact delivery is not configured. Please try again later.",
            )
        try:
            with httpx.Client(timeout=10) as client:
                response = client.post(
                    "https://api.resend.com/emails",
                    headers={"Authorization": f"Bearer {settings.resend_api_key}"},
                    json={
                        "from": settings.resend_from_email,
                        "to": [settings.contact_to_email],
                        "reply_to": request.email,
                        "subject": f"Portfolio inquiry: {request.subject}",
                        "text": (
                            f"Name: {request.name}\n"
                            f"Email: {request.email}\n"
                            f"Inquiry type: {request.inquiry_type}\n\n"
                            f"{request.message}"
                        ),
                    },
                )
                response.raise_for_status()
                result = response.json()
                if (
                    not isinstance(result, dict)
                    or not isinstance(result.get("id"), str)
                    or not result["id"].strip()
                ):
                    raise ValueError("Email provider did not return a message ID")
        except (httpx.HTTPError, ValueError):
            logger.exception("Contact email provider request failed")
            raise HTTPException(
                status_code=502,
                detail="The message could not be submitted. Please try again later.",
            ) from None
        return

    required_settings = (
        settings.smtp_host,
        settings.smtp_from_email,
        settings.contact_to_email,
    )
    if not all(required_settings) or bool(settings.smtp_username) != bool(
        settings.smtp_password
    ):
        raise HTTPException(
            status_code=503,
            detail="Contact delivery is not configured. Please try again later.",
        )

    message = EmailMessage()
    message["From"] = settings.smtp_from_email
    message["To"] = settings.contact_to_email
    message["Reply-To"] = request.email
    message["Subject"] = f"Portfolio inquiry: {request.subject}"
    message.set_content(
        f"Name: {request.name}\n"
        f"Email: {request.email}\n"
        f"Inquiry type: {request.inquiry_type}\n\n"
        f"{request.message}"
    )

    try:
        if settings.smtp_port == 465:
            with smtplib.SMTP_SSL(
                settings.smtp_host,
                settings.smtp_port,
                timeout=10,
                context=ssl.create_default_context(),
            ) as client:
                if settings.smtp_username and settings.smtp_password:
                    client.login(settings.smtp_username, settings.smtp_password)
                client.send_message(message)
        else:
            with smtplib.SMTP(
                settings.smtp_host, settings.smtp_port, timeout=10
            ) as client:
                client.starttls(context=ssl.create_default_context())
                if settings.smtp_username and settings.smtp_password:
                    client.login(settings.smtp_username, settings.smtp_password)
                client.send_message(message)
    except (OSError, smtplib.SMTPException):
        logger.exception("Contact email delivery failed")
        raise HTTPException(
            status_code=502,
            detail="The message could not be delivered. Please try again later.",
        ) from None


def _chat_context() -> str:
    projects = "\n".join(
        f"- {project.title}: {project.summary} Contributions: {'; '.join(project.contributions)} "
        f"Outcome: {project.results or ''} Links: {project.repository_url or ''} {project.demo_url or ''}"
        for project in content.PROJECTS
    )
    roles = "\n".join(
        f"- {entry.role} at {entry.organization} ({entry.period}): {entry.summary} "
        f"{'; '.join(entry.responsibilities)}"
        for entry in content.EXPERIENCE
    )
    education = "\n".join(
        f"- {entry.degree}, {entry.institution}: {entry.details or ''} "
        f"{entry.grade or ''}"
        for entry in content.EDUCATION
    )
    skills = "\n".join(
        f"- {skill.name} ({skill.category})" for skill in content.SKILLS
    )
    achievements = "\n".join(
        f"- {entry.title}: {entry.description} {entry.verification_url or ''}"
        for entry in content.ACHIEVEMENTS
    )
    return (
        f"Name: {content.PROFILE.name}\n"
        f"Headline: {content.PROFILE.headline}\n"
        f"Location: {content.PROFILE.location}\n"
        f"Summary: {content.PROFILE.summary}\n"
        f"Completed experience: {content.PROFILE.experience_years}\n"
        f"Experience:\n{roles}\nProjects:\n{projects}\n"
        f"Education:\n{education}\nSkills:\n{skills}\n"
        f"Achievements:\n{achievements}\n"
        "Answer only from this portfolio information. If the information does "
        "not answer a question, say so and suggest contacting Sai. Do not "
        "invent contact details, availability commitments, or credentials."
    )


def create_app(settings: Settings | None = None) -> FastAPI:
    app_settings = settings or Settings.from_environment()
    application = FastAPI(
        title="Sai Naga Raja Portfolio API",
        version="0.2.0",
        description=(
            "Public portfolio content, contact email delivery, and an optional "
            "Groq-powered portfolio assistant."
        ),
    )

    if app_settings.allowed_origins:
        application.add_middleware(
            CORSMiddleware,
            allow_origins=list(app_settings.allowed_origins),
            allow_credentials=False,
            allow_methods=["GET", "POST"],
            allow_headers=["Content-Type"],
        )

    @application.get("/api/health", response_model=HealthResponse, tags=["health"])
    def health() -> HealthResponse:
        return HealthResponse(status="ok", service="portfolio-api")

    @application.get(
        "/api/v1/profile", response_model=Profile, tags=["public content"]
    )
    def get_profile() -> Profile:
        return content.PROFILE

    @application.get(
        "/api/v1/portfolio", response_model=Portfolio, tags=["public content"]
    )
    def get_portfolio() -> Portfolio:
        return content.PORTFOLIO

    @application.get(
        "/api/v1/education",
        response_model=list[EducationEntry],
        tags=["public content"],
    )
    def get_education() -> list[EducationEntry]:
        return content.EDUCATION

    @application.get(
        "/api/v1/skills", response_model=list[Skill], tags=["public content"]
    )
    def get_skills() -> list[Skill]:
        return content.SKILLS

    @application.get(
        "/api/v1/experience",
        response_model=list[ExperienceEntry],
        tags=["public content"],
    )
    def get_experience() -> list[ExperienceEntry]:
        return content.EXPERIENCE

    @application.get(
        "/api/v1/projects", response_model=list[Project], tags=["public content"]
    )
    def get_projects() -> list[Project]:
        return content.PROJECTS

    @application.get(
        "/api/v1/projects/{slug}", response_model=Project, tags=["public content"]
    )
    def get_project(slug: str) -> Project | RedirectResponse:
        if slug == "single-plane-hud":
            return RedirectResponse(
                "/api/v1/projects/gm-instrument-panel-cluster", status_code=308
            )
        for project in content.PROJECTS:
            if project.slug == slug:
                return project
        raise HTTPException(status_code=404, detail="Project not found")

    @application.get(
        "/api/v1/achievements",
        response_model=list[Achievement],
        tags=["public content"],
    )
    def get_achievements() -> list[Achievement]:
        return content.ACHIEVEMENTS

    @application.post(
        "/api/v1/contact", response_model=ContactResponse, tags=["contact"]
    )
    def send_contact(request: ContactRequest) -> ContactResponse:
        if request.website:
            raise HTTPException(status_code=422, detail="Invalid contact request")
        _send_contact_email(app_settings, request)
        return ContactResponse(
            status="sent",
            message="Your message was submitted. Thank you for reaching out.",
        )

    @application.post("/api/v1/chat", response_model=ChatResponse, tags=["assistant"])
    async def chat(request: ChatRequest) -> ChatResponse:
        if not app_settings.groq_api_key:
            raise HTTPException(
                status_code=503,
                detail="The portfolio assistant is not configured yet.",
            )

        try:
            async with httpx.AsyncClient(timeout=20) as client:
                response = await client.post(
                    "https://api.groq.com/openai/v1/chat/completions",
                    headers={
                        "Authorization": f"Bearer {app_settings.groq_api_key}",
                    },
                    json={
                        "model": app_settings.groq_model,
                        "messages": [
                            {"role": "system", "content": _chat_context()},
                            {"role": "user", "content": request.message},
                        ],
                        "temperature": 0.2,
                        "max_tokens": 400,
                    },
                )
                response.raise_for_status()
                answer = response.json()["choices"][0]["message"]["content"]
                if not isinstance(answer, str) or not answer.strip():
                    raise ValueError("Groq returned an empty response")
        except (httpx.HTTPError, KeyError, IndexError, TypeError, ValueError):
            logger.exception("Portfolio assistant request failed")
            raise HTTPException(
                status_code=502,
                detail="The portfolio assistant could not answer right now.",
            ) from None

        return ChatResponse(answer=answer.strip())

    return application


app = create_app()
