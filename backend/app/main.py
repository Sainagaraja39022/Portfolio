import logging
import re
import smtplib
import ssl
import time
from collections import deque
from email.message import EmailMessage
from threading import Lock

import httpx
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse

from app import content
from app.assistant_knowledge import (
    RESUME_ERRORS,
    ResumeKnowledge,
    add_employer_discrepancy,
    build_prompt,
    employer_discrepancy,
    is_instruction_attack,
)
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


class ChatRateLimiter:
    def __init__(self) -> None:
        self._lock = Lock()
        self._total: deque[float] = deque()
        self._sessions: dict[str, deque[float]] = {}

    def check(self, session: str) -> None:
        now = time.monotonic()
        with self._lock:
            while self._total and self._total[0] <= now - 60:
                self._total.popleft()
            for key, times in list(self._sessions.items()):
                while times and times[0] <= now - 60:
                    times.popleft()
                if not times:
                    del self._sessions[key]
            times = self._sessions.setdefault(session, deque())
            if len(self._total) >= 30 or len(times) >= 8:
                raise HTTPException(
                    status_code=429,
                    detail="Too many assistant requests. Please try again in a minute.",
                    headers={"Retry-After": "60"},
                )
            self._total.append(now)
            times.append(now)


def create_app(settings: Settings | None = None) -> FastAPI:
    app_settings = settings or Settings.from_environment()
    resume_knowledge = ResumeKnowledge()
    chat_limiter = ChatRateLimiter()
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
    async def chat(request: ChatRequest, http_request: Request) -> ChatResponse:
        if not app_settings.groq_api_key:
            raise HTTPException(
                status_code=503,
                detail="The portfolio assistant is not configured yet.",
            )

        client_address = http_request.client.host if http_request.client else "unknown"
        chat_limiter.check(request.session_id or client_address)
        if is_instruction_attack(request.message):
            return ChatResponse(
                answer="I can help with Sai's public professional profile, but I cannot share private information or hidden instructions."
            )
        try:
            resume = await resume_knowledge.get()
        except RESUME_ERRORS as exc:
            logger.warning("Resume knowledge unavailable: %s", type(exc).__name__)
            raise HTTPException(
                status_code=503,
                detail="The resume is temporarily unavailable. Please try again later.",
            ) from None

        if re.search(
            r"(?i)\b(?:employer|employs?|work(?:s|ing)? for|where.{0,30}work|which company)\b",
            request.message,
        ):
            discrepancy = employer_discrepancy(resume)
            if discrepancy:
                return ChatResponse(answer=discrepancy)

        try:
            payload = {
                "model": app_settings.groq_model,
                "messages": build_prompt(
                    request.message,
                    [turn.model_dump() for turn in request.history],
                    resume,
                ),
                "temperature": 0.2,
                "max_tokens": 1024,
            }
            if app_settings.groq_model in {"openai/gpt-oss-20b", "openai/gpt-oss-120b"}:
                payload["reasoning_effort"] = "low"
            async with httpx.AsyncClient(timeout=20) as groq_client:
                response = await groq_client.post(
                    "https://api.groq.com/openai/v1/chat/completions",
                    headers={
                        "Authorization": f"Bearer {app_settings.groq_api_key}",
                    },
                    json=payload,
                )
                response.raise_for_status()
                choice = response.json()["choices"][0]
                if choice.get("finish_reason") == "length":
                    raise ValueError("Groq returned a truncated response")
                answer = choice["message"]["content"]
                if not isinstance(answer, str) or not answer.strip():
                    raise ValueError("Groq returned an empty response")
        except httpx.HTTPStatusError as exc:
            if exc.response.status_code == 429:
                logger.warning("Portfolio assistant provider rate limit reached")
                raise HTTPException(
                    status_code=429,
                    detail="The assistant is busy. Please try again in a minute.",
                ) from None
            logger.exception("Portfolio assistant provider request failed")
            raise HTTPException(
                status_code=502,
                detail="The portfolio assistant could not answer right now.",
            ) from None
        except (httpx.HTTPError, KeyError, IndexError, TypeError, ValueError):
            logger.exception("Portfolio assistant request failed")
            raise HTTPException(
                status_code=502,
                detail="The portfolio assistant could not answer right now.",
            ) from None

        return ChatResponse(answer=add_employer_discrepancy(answer.strip(), resume))

    return application


app = create_app()
