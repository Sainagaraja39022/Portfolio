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
    headline="Software Developer | Java Backend & C++",
    location="Hyderabad, India",
    summary=(
        "My journey began in mechanical engineering and led me to computer "
        "science at KL University. At People Tech Group, I contribute to "
        "General Motors instrument cluster software, developing and maintaining "
        "production features in C++. Working across complex vehicle variants "
        "has strengthened my problem-solving, debugging and quality-focused "
        "engineering skills. I'm building on this foundation through Core Java, "
        "data structures and algorithms, and backend development at Scaler "
        "Academy. My goal is to build dependable, maintainable software that "
        "solves real problems."
    ),
    experience_years="2.5",
    vehicle_models="40+",
    coverage_improvement="8–10%",
    current_role="Associate Software Developer · People Tech Group (GM)",
    availability="Open to Java Backend and Software Developer opportunities",
)

EDUCATION = [
    EducationEntry(
        degree="B.Tech in Computer Science & Engineering",
        institution="KL University",
        completion_year=2024,
        grade="9.04 CGPA",
        details="2021–2024",
    ),
    EducationEntry(
        degree="Diploma in Mechanical Engineering",
        institution="MIC College of Technology",
        completion_year=2020,
        grade="7.0 CGPA",
        details="2016–2020",
    ),
    EducationEntry(
        degree="Scaler Academy Learning Journey",
        institution="Scaler Academy",
        details=(
            "2026–present · Core Java and DSA training; Generative AI and "
            "Agentic AI learning completed; advanced DSA and backend learning ongoing."
        ),
    ),
]

SKILLS = [
    Skill(name="C++", category="Production engineering"),
    Skill(name="OOP", category="Production engineering"),
    Skill(name="Qt", category="Production engineering"),
    Skill(name="Debugging", category="Production engineering"),
    Skill(name="Git", category="Production engineering"),
    Skill(name="Jenkins CI/CD", category="Production engineering"),
    Skill(name="Core Java", category="Java & DSA · currently developing"),
    Skill(name="Data structures", category="Java & DSA · currently developing"),
    Skill(name="Algorithms", category="Java & DSA · currently developing"),
    Skill(name="Problem solving", category="Java & DSA · currently developing"),
    Skill(name="Spring Boot", category="Backend · project exposure"),
    Skill(name="REST APIs", category="Backend · project exposure"),
    Skill(name="MySQL", category="Backend · project exposure"),
    Skill(name="HTML", category="Frontend & cloud · project exposure"),
    Skill(name="CSS", category="Frontend & cloud · project exposure"),
    Skill(name="JavaScript", category="Frontend & cloud · project exposure"),
    Skill(name="React", category="Frontend & cloud · project exposure"),
    Skill(name="AWS serverless", category="Frontend & cloud · project exposure"),
    Skill(name="Next.js", category="Frontend & cloud · project exposure"),
    Skill(name="TypeScript", category="Frontend & cloud · project exposure"),
    Skill(name="Tailwind", category="Frontend & cloud · project exposure"),
    Skill(name="Google Test", category="Testing & quality"),
    Skill(name="JUnit · learning", category="Testing & quality"),
    Skill(name="Bullseye", category="Testing & quality"),
    Skill(name="Parasoft", category="Testing & quality"),
    Skill(name="SonarQube", category="Testing & quality"),
    Skill(name="Static analysis", category="Testing & quality"),
    Skill(name="LLM fundamentals", category="AI learning"),
    Skill(name="Prompt engineering", category="AI learning"),
    Skill(name="RAG", category="AI learning"),
    Skill(name="AI agents", category="AI learning"),
    Skill(name="n8n automation", category="AI learning"),
]

EXPERIENCE = [
    ExperienceEntry(
        role="Associate Software Developer",
        organization="People Tech Group · Client: General Motors",
        period="Oct 2025 – Present",
        summary=(
            "Contributing to production software and quality improvements "
            "for General Motors."
        ),
        technologies=["C++", "Qt", "Parasoft", "SonarQube"],
        responsibilities=[
            "Contributed to Single Plane HUD functionality integrating 2D and 3D content, with positive stakeholder feedback.",
            "Investigate complex production defects and deliver reliable C++ solutions using modular design.",
            "Review static code analysis with Parasoft, SonarQube and peer reviews to improve code quality.",
        ],
        current=True,
    ),
    ExperienceEntry(
        role="Junior Software Developer",
        organization="People Tech Group · Client: General Motors",
        period="Jun 2024 – Oct 2025",
        summary=(
            "Built and tested production C++ features for instrument cluster systems."
        ),
        technologies=["C++", "Google Test", "Bullseye", "Git", "Jenkins"],
        responsibilities=[
            "Implemented C++ features for GM instrument cluster systems across vehicle variants.",
            "Debugged production issues and collaborated with QA to validate fixes.",
            "Developed Google Test unit tests, analysed coverage with Bullseye and supported Git/Jenkins integration.",
        ],
    ),
]

PROJECTS = [
    Project(
        slug="single-plane-hud",
        title="Single Plane HUD",
        summary=(
            "Contributed to a unified 2D/3D heads-up display, resolved production "
            "issues and supported code quality improvements."
        ),
        tags=["C++", "OOP", "Qt-based tools", "Google Test", "Git", "Jenkins"],
        category="Production · People Tech Group (GM)",
        period="Oct 2025 – Present",
        role="Production contribution",
        problem=(
            "Bring 2D and 3D visual content together in production heads-up "
            "display functionality while maintaining software quality."
        ),
        contributions=[
            "Contributed to Single Plane HUD functionality combining 2D and 3D content.",
            "Investigated production defects and implemented C++ solutions.",
            "Supported code quality through testing and static analysis reviews.",
        ],
        approach=(
            "Use modular design, debugging, tests and review tools to support "
            "reliable production changes."
        ),
        results=(
            "Contributed to HUD functionality that received positive stakeholder "
            "feedback and to broader software quality improvements."
        ),
        image="/images/single-plane-hud.png",
    ),
    Project(
        slug="trip-splitter",
        title="Trip Splitter",
        summary=(
            "Browser-based shared expense tool for equal splits, individual "
            "balances and suggested settlement transfers."
        ),
        tags=["HTML", "CSS", "JavaScript"],
        category="Personal project",
        role="Personal project",
        repository_url="https://github.com/Sainagaraja39022/Trip-Splitter",
        problem=(
            "Groups need a clear way to track shared expenses and work out "
            "who owes whom after splitting costs equally."
        ),
        contributions=[
            "Built a browser-based expense ledger and settlement view.",
            "Calculated individual balances and suggested settlement transfers.",
        ],
        approach=(
            "Calculate expenses in the browser using integer paise for exact "
            "currency arithmetic. Data clears on reload."
        ),
        results="A client-side expense splitting workflow without a backend.",
        image="/images/trip-splitter.png",
    ),
    Project(
        slug="banking-management-system",
        title="Banking Management System",
        summary=(
            "Academic team application using Java, Spring Boot, React and "
            "MySQL, with exposure to backend, frontend and database interaction."
        ),
        tags=["Java", "React", "Spring Boot", "MySQL"],
        category="Academic team project",
        period="July 2023",
        role="Academic team project",
        problem=(
            "Explore how a team application can connect a frontend, backend "
            "and relational database."
        ),
        contributions=[
            "Contributed to an academic team application.",
            "Gained exposure to Java, Spring Boot, React and MySQL working together.",
        ],
        approach="Learn how application layers interact through a team project.",
        results="Practical exposure to frontend, backend and database integration.",
        image="/images/banking-architecture.png",
    ),
    Project(
        slug="aws-cloud-project",
        title="AWS Cloud Project",
        summary=(
            "Academic cloud project exploring storage, serverless compute, "
            "database services, and API integration on AWS."
        ),
        tags=["AWS", "S3", "Lambda", "DynamoDB", "API Gateway"],
        category="Academic cloud project",
        period="March 2023",
        role="Academic project",
        problem=(
            "Explore how cloud storage, serverless compute, databases, and "
            "APIs fit together in a cloud application."
        ),
        contributions=[
            "Worked with Amazon S3, Lambda, DynamoDB, and API Gateway.",
            "Gained exposure to cloud storage, serverless computing, and API integration.",
        ],
        approach="Explore application storage, serverless processing, databases, and APIs with AWS services.",
        results="Learned how AWS storage, serverless compute, databases and APIs can support a cloud application.",
        image="/images/aws-architecture.png",
    ),
]

ACHIEVEMENTS = [
    Achievement(
        title="Top Contributor Award",
        description="Recognized by People Tech Group in 2025.",
        date="2025",
        category="Award",
    ),
    Achievement(
        title="8–10% Code Coverage Improvement",
        description=(
            "Contributed to an 8–10% improvement in code coverage."
        ),
        category="Quality",
    ),
    Achievement(
        title="Data Security Analysis in Cloud Computing Environment",
        description="IEEE ICCMC 2023 research publication · co-author.",
        date="2023",
        verification_url="https://doi.org/10.1109/ICCMC56507.2023.10083547",
        category="Research",
    ),
]

PRINCIPLES = [
    Principle(
        title="Understand the problem.",
        description=(
            "Investigate requirements and root causes before proposing a fix."
        ),
    ),
    Principle(
        title="Design a solution.",
        description=(
            "Favor clear boundaries and maintainable solutions."
        ),
    ),
    Principle(
        title="Ensure quality.",
        description=(
            "Use testing, static analysis and peer reviews."
        ),
    ),
    Principle(
        title="Measure results.",
        description=(
            "Check outcomes and learn from feedback."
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
        "Core Java & Advanced DSA",
        "Backend development and Spring Boot",
        "Software design fundamentals",
        "Generative AI and AI agents",
    ],
)
