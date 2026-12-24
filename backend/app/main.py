from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app import content
from app.config import Settings
from app.schemas import (
    Achievement,
    EducationEntry,
    ExperienceEntry,
    HealthResponse,
    Profile,
    Project,
    Skill,
)


def create_app(settings: Settings | None = None) -> FastAPI:
    app_settings = settings or Settings.from_environment()
    application = FastAPI(
        title="Sai Naga Raja Portfolio API",
        version="0.1.0",
        description=(
            "Public portfolio content and service health. Contact, resume "
            "delivery, and AI chat are not implemented."
        ),
    )

    if app_settings.allowed_origins:
        application.add_middleware(
            CORSMiddleware,
            allow_origins=list(app_settings.allowed_origins),
            allow_credentials=False,
            allow_methods=["GET"],
            allow_headers=[],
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
    def get_project(slug: str) -> Project:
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

    return application


app = create_app()
