from app.schemas import (
    Achievement,
    EducationEntry,
    ExperienceEntry,
    Portfolio,
    Principle,
    Profile,
    Project,
    Skill,
)

PROFILE = Profile(
    name="Sai Naga Raja",
    headline="Software Developer | Java & Backend Engineering",
    location="Hyderabad, India",
    summary=(
        "I build safety-conscious C++ and Qt software for automotive Head-Up "
        "Display systems at People Tech Group, and am expanding into Java, "
        "Spring Boot, and backend engineering."
    ),
    experience_years="2.5",
    vehicle_models="40+",
    coverage_improvement="8–10%",
    current_role="Associate Software Developer · People Tech Group (GM)",
    availability="Open to opportunities · Hyderabad, IST",
)

EDUCATION = [
    EducationEntry(
        degree="B.Tech in Computer Science & Engineering",
        institution="KL University",
        completion_year=2024,
        grade="9.04 CGPA",
    ),
    EducationEntry(
        degree="Diploma in Mechanical Engineering",
        details="Engineering fundamentals & precision systems",
    ),
    EducationEntry(
        degree="Scaler Academy Learning Journey",
        details="Structured DSA, Java backend, low-level design & AI milestones",
    ),
]

SKILLS = [
    Skill(name="C++", category="Languages & DSA"),
    Skill(name="Qt / QML", category="Languages & DSA"),
    Skill(name="Data Structures & Algorithms", category="Languages & DSA"),
    Skill(name="Java", category="Backend"),
    Skill(name="Spring Boot", category="Backend"),
    Skill(name="REST APIs", category="Backend"),
    Skill(name="SQL / Relational DB", category="Backend"),
    Skill(name="React", category="Frontend"),
    Skill(name="TypeScript / Tailwind", category="Frontend"),
    Skill(name="Git", category="Cloud & DevOps"),
    Skill(name="Jenkins CI/CD", category="Cloud & DevOps"),
    Skill(name="AWS", category="Cloud & DevOps"),
    Skill(name="Unit Testing", category="Testing & Quality"),
    Skill(name="Static Analysis", category="Testing & Quality"),
]

EXPERIENCE = [
    ExperienceEntry(
        role="Associate Software Developer",
        organization="People Tech Group (General Motors)",
        period="Oct 2025 – Present",
        summary=(
            "Driving Single Plane HUD feature delivery and 2D/3D content "
            "integration across 40+ vehicle models."
        ),
        technologies=["C++", "Qt / QML", "Static Analysis"],
        responsibilities=[
            "Drive Single Plane HUD feature delivery and 2D/3D content integration across 40+ vehicle models.",
            "Resolve complex cross-layer rendering and state-management defects under strict automotive timelines.",
            "Lead static code analysis reviews and enforce quality gates before release.",
        ],
        current=True,
    ),
    ExperienceEntry(
        role="Junior Software Developer",
        organization="People Tech Group (General Motors)",
        period="Jun 2024 – Oct 2025",
        summary=(
            "Contributed to production automotive Head-Up Display software "
            "and quality improvements."
        ),
        technologies=["C++", "Qt / QML", "Unit Testing"],
        responsibilities=[
            "Integrated 2D and 3D HUD content modules across vehicle variants.",
            "Investigated cross-component defects affecting display state transitions.",
            "Expanded unit test coverage and supported production quality gates.",
        ],
    ),
]

PROJECTS = [
    Project(
        slug="single-plane-hud",
        title="Single Plane HUD",
        summary=(
            "Professional automotive Head-Up Display contribution integrating "
            "2D/3D content layers, resolving complex state bugs, and improving "
            "unit test coverage by 8–10%."
        ),
        tags=["C++", "Qt / QML", "40+ Models", "Static Analysis"],
        category="Production · People Tech Group (GM)",
        period="Oct 2025 – Present",
        role="Production contribution",
        problem=(
            "Automotive Head-Up Displays must project critical driver "
            "telemetry—speed, navigation vectors, and safety alerts—onto a "
            "single optical plane without visual overlap, frame drops, or "
            "variant-specific regressions across dozens of vehicle configurations."
        ),
        contributions=[
            "Integrated 2D and 3D HUD content modules in C++ and Qt/QML across 40+ vehicle models.",
            "Investigated and resolved cross-component defects affecting display state transitions.",
            "Conducted static code analysis reviews and authored unit tests that raised coverage by 8–10%.",
        ],
        approach=(
            "Isolated vehicle-specific layout parameters from core rendering "
            "logic, then paired every change with unit tests and Jenkins "
            "CI/CD static analysis checks."
        ),
        results=(
            "Delivered stable HUD behavior across 40+ supported vehicle models, "
            "improved module unit test coverage by 8–10%, and earned the Top "
            "Contributor Award for engineering ownership."
        ),
        image="/images/single-plane-hud.png",
        metrics=["40+ vehicle models", "8–10% test coverage improvement"],
    ),
    Project(
        slug="trip-splitter",
        title="Trip Splitter",
        summary=(
            "Browser-based group expense splitting application that calculates "
            "minimal settlement transfers client-side."
        ),
        tags=["JavaScript", "React", "Browser"],
        category="Personal project",
        role="Personal project",
        problem=(
            "Groups need a clear way to track shared expenses and work out "
            "who owes whom without making a series of unnecessary transfers."
        ),
        contributions=[
            "Designed a browser-based expense ledger and settlement view.",
            "Calculated minimal settlement transfers client-side.",
        ],
        approach=(
            "Keep expense calculations in the browser so the app can present "
            "settlements without backend latency."
        ),
        results="A browser-based expense splitting experience with a focused ledger and settlement workflow.",
        image="/images/trip-splitter.png",
    ),
    Project(
        slug="banking-management-system",
        title="Banking Management System",
        summary=(
            "Academic team project built with Java and Spring Boot, "
            "implementing account creation, transaction validation, and "
            "relational persistence."
        ),
        tags=["Java", "Spring Boot", "SQL"],
        category="Academic team project",
        role="Academic team project",
        problem=(
            "Model core account lifecycles and transaction operations with "
            "validation and persistent relational data."
        ),
        contributions=[
            "Implemented RESTful backend services using Java and Spring Boot.",
            "Worked on account creation and transaction validation flows.",
            "Used a relational database to persist application data.",
        ],
        approach="Structure account and transaction operations behind REST APIs and relational persistence.",
        results="A Spring Boot backend project demonstrating account and transaction workflows.",
        image="/images/banking-architecture.png",
    ),
    Project(
        slug="aws-cloud-project",
        title="AWS Cloud Project",
        summary=(
            "Academic cloud deployment exploring compute provisioning, object "
            "storage, and managed relational databases on AWS."
        ),
        tags=["AWS", "EC2", "S3", "RDS"],
        category="Academic cloud project",
        role="Academic project",
        problem=(
            "Explore how compute, object storage, and managed relational "
            "database services fit together in a cloud deployment."
        ),
        contributions=[
            "Explored compute provisioning with Amazon EC2.",
            "Used Amazon S3 for object storage and Amazon RDS for relational data.",
        ],
        approach="Map application compute, object storage, and relational data to AWS services.",
        results="An academic cloud deployment project using AWS compute, storage, and database services.",
        image="/images/aws-architecture.png",
    ),
]

ACHIEVEMENTS = [
    Achievement(
        title="Top Contributor Award",
        description=(
            "Recognized for consistent delivery and critical defect resolution "
            "on General Motors HUD modules."
        ),
        category="Award",
    ),
    Achievement(
        title="8–10% Code Coverage Improvement",
        description=(
            "Expanded unit test suites and static analysis compliance across "
            "production C++/Qt components."
        ),
        category="Quality",
    ),
    Achievement(
        title="IEEE Research Publication",
        description="Peer-reviewed engineering research paper published in IEEE.",
        category="Research",
    ),
    Achievement(
        title="Scaler DSA & AI Learning Milestones",
        description=(
            "Completed structured Data Structures, Algorithms, and applied "
            "AI engineering modules."
        ),
        category="Learning",
    ),
]

PRINCIPLES = [
    Principle(
        title="Understand the problem.",
        description=(
            "Isolate root causes in logs, memory, and requirements before "
            "proposing a fix."
        ),
    ),
    Principle(
        title="Design a solution.",
        description=(
            "Favor clear boundaries, clean abstractions, and predictable "
            "failure modes."
        ),
    ),
    Principle(
        title="Ensure quality.",
        description=(
            "Enforce unit tests, static code analysis, and peer reviews as "
            "non-negotiable defaults."
        ),
    ),
    Principle(
        title="Measure results.",
        description=(
            "Verify coverage gains, defect reduction, and runtime stability "
            "after every release."
        ),
    ),
]

PORTFOLIO = Portfolio(
    profile=PROFILE,
    education=EDUCATION,
    skills=SKILLS,
    experience=EXPERIENCE,
    projects=PROJECTS,
    achievements=ACHIEVEMENTS,
    principles=PRINCIPLES,
    interests=[
        "Exploring distributed systems and JVM internals",
        "Automotive cockpit ergonomics and telemetry",
        "Daily algorithmic problem solving and reading",
    ],
)
