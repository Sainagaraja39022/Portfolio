from app.schemas import (
    Achievement,
    EducationEntry,
    ExperienceEntry,
    Profile,
    Project,
    Skill,
)

# Only identity and education details explicitly stated in the project PRDs
# are published here. Proposed examples, unverified skills, and conflicting
# employment or achievement claims are intentionally omitted.
PROFILE = Profile(
    name="Sai Naga Raja Agraharapu",
    headline="Software Developer",
    location="Hyderabad, Telangana, India",
)

EDUCATION = [
    EducationEntry(
        degree="B.Tech in Computer Science and Engineering",
        institution="KL University",
        completion_year=2024,
    )
]

# These are intentionally empty until verified public content is supplied.
SKILLS: list[Skill] = []
EXPERIENCE: list[ExperienceEntry] = []
PROJECTS: list[Project] = []
ACHIEVEMENTS: list[Achievement] = []
