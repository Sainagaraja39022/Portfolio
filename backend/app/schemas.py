import re
from datetime import date
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, computed_field, field_validator


class PublicContent(BaseModel):
    model_config = ConfigDict(extra="forbid")


class Profile(PublicContent):
    name: str
    headline: str
    location: str | None = None
    summary: str = ""
    employment_start: date
    employment_end: date | None = None
    vehicle_models: str | None = None
    coverage_improvement: str | None = None
    current_role: str | None = None
    availability: str | None = None

    @computed_field
    @property
    def experience_years(self) -> str:
        today = date.today()
        end = min(today, self.employment_end) if self.employment_end else today
        months = max(
            0,
            (end.year - self.employment_start.year) * 12
            + end.month
            - self.employment_start.month,
        )
        years, remaining = divmod(months, 12)
        parts = []
        if years:
            parts.append(f"{years} {'year' if years == 1 else 'years'}")
        if remaining or not years:
            parts.append(f"{remaining} {'month' if remaining == 1 else 'months'}")
        return " ".join(parts)


class EducationEntry(PublicContent):
    degree: str
    institution: str | None = None
    completion_year: int | None = None
    grade: str | None = None
    details: str | None = None


class Skill(PublicContent):
    name: str
    category: str


class ExperienceEntry(PublicContent):
    role: str
    organization: str
    period: str | None = None
    summary: str
    technologies: list[str]
    responsibilities: list[str] = Field(default_factory=list)
    current: bool = False


class Project(PublicContent):
    slug: str
    title: str
    summary: str
    tags: list[str]
    repository_url: str | None = None
    demo_url: str | None = None
    category: str = "Project"
    period: str | None = None
    role: str | None = None
    problem: str | None = None
    contributions: list[str] = Field(default_factory=list)
    approach: str | None = None
    results: str | None = None
    image: str | None = None
    metrics: list[str] = Field(default_factory=list)


class Achievement(PublicContent):
    title: str
    description: str
    date: str | None = None
    verification_url: str | None = None
    category: str | None = None


class Principle(PublicContent):
    title: str
    description: str


class Portfolio(PublicContent):
    profile: Profile
    education: list[EducationEntry]
    skills: list[Skill]
    experience: list[ExperienceEntry]
    projects: list[Project]
    achievements: list[Achievement]
    principles: list[Principle]
    interests: list[str]


class HealthResponse(PublicContent):
    status: str
    service: str


class ContactRequest(PublicContent):
    name: str = Field(min_length=2, max_length=100)
    email: str = Field(min_length=3, max_length=254)
    subject: str = Field(min_length=3, max_length=160)
    message: str = Field(min_length=10, max_length=5000)
    inquiry_type: Literal["Hiring", "Collaboration", "General"] = "General"
    website: str = Field(default="", max_length=200)

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", value):
            raise ValueError("Enter a valid email address")
        return value

    @field_validator("subject")
    @classmethod
    def validate_subject(cls, value: str) -> str:
        if "\r" in value or "\n" in value:
            raise ValueError("Subject must be a single line")
        return value


class ContactResponse(PublicContent):
    status: Literal["sent"]
    message: str


class ChatTurn(PublicContent):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=1000)

    @field_validator("content")
    @classmethod
    def strip_content(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Conversation content must not be blank")
        return value


class ChatRequest(PublicContent):
    message: str = Field(min_length=2, max_length=1000)
    history: list[ChatTurn] = Field(default_factory=list, max_length=8)
    session_id: str | None = Field(default=None, pattern=r"^[A-Za-z0-9_-]{16,64}$")

    @field_validator("message")
    @classmethod
    def strip_message(cls, value: str) -> str:
        value = value.strip()
        if len(value) < 2:
            raise ValueError("Message must contain at least two non-space characters")
        return value


class ChatResponse(PublicContent):
    answer: str
