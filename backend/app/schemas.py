from pydantic import BaseModel, ConfigDict


class PublicContent(BaseModel):
    model_config = ConfigDict(extra="forbid")


class Profile(PublicContent):
    name: str
    headline: str
    location: str | None = None


class EducationEntry(PublicContent):
    degree: str
    institution: str
    completion_year: int | None = None


class Skill(PublicContent):
    name: str
    category: str


class ExperienceEntry(PublicContent):
    role: str
    organization: str
    period: str | None = None
    summary: str
    technologies: list[str]


class Project(PublicContent):
    slug: str
    title: str
    summary: str
    tags: list[str]
    repository_url: str | None = None
    demo_url: str | None = None


class Achievement(PublicContent):
    title: str
    description: str
    date: str | None = None
    verification_url: str | None = None


class HealthResponse(PublicContent):
    status: str
    service: str
