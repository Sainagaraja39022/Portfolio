from datetime import date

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
        "I'm a software engineer with professional experience developing and improving "
        "production software for General Motors at Quest Global. My background in "
        "mechanical engineering led me to computer science, where I specialized in "
        "cloud computing. Working on instrument cluster software across multiple vehicle "
        "variants has strengthened my skills in C++, object-oriented design, debugging, "
        "performance optimization, testing and software quality. I'm expanding this "
        "foundation into Java backend development, data structures and algorithms, "
        "and AI-assisted engineering through Scaler Academy."
    ),
    employment_start=date(2024, 6, 1),
    vehicle_models="40+",
    coverage_improvement="8–10%",
    current_role="Associate Software Developer · Quest Global (Client: General Motors)",
    availability="Open to Java Backend and Software Developer opportunities",
)

EDUCATION = [
    EducationEntry(
        degree="B.Tech in Computer Science & Engineering",
        institution="KL University",
        completion_year=2024,
        grade="9.04 CGPA",
        details="2021–2024 · Cloud Computing specialization, AWS and Google Cloud learning, academic projects and research.",
    ),
    EducationEntry(
        degree="Diploma in Mechanical Engineering",
        institution="MIC College of Technology",
        completion_year=2020,
        grade="7.0 CGPA",
        details="2016–2020 · Engineering foundations and practical mechanical-field experience before transitioning to computer science.",
    ),
    EducationEntry(
        degree="Core Java, DSA & AI",
        institution="Scaler Academy",
        details=(
            "2026–present · Ongoing Scaler Academy learning in Core Java (including loops), "
            "data structures and algorithms, backend development, low-level design (LLD) "
            "and high-level design (HLD). "
            "AI & Agents training covered LLMs, prompting, safety, RAG, n8n/Zapier "
            "automation, agent systems, AI-assisted development and a capstone introduction."
        ),
    ),
]

SKILLS = [
    Skill(name="C++", category="Production engineering"),
    Skill(name="OOP", category="Production engineering"),
    Skill(name="Qt", category="Production engineering"),
    Skill(name="XML", category="Production engineering"),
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
    Skill(name="GCP", category="Frontend & cloud · project exposure"),
    Skill(name="Next.js", category="Frontend & cloud · project exposure"),
    Skill(name="TypeScript", category="Frontend & cloud · project exposure"),
    Skill(name="Tailwind", category="Frontend & cloud · project exposure"),
    Skill(name="FastAPI", category="Frontend & cloud · project exposure"),
    Skill(name="Framer Motion", category="Frontend & cloud · project exposure"),
    Skill(name="Groq", category="Frontend & cloud · project exposure"),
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
        organization="Quest Global · Client: General Motors · Hyderabad",
        period="Oct 2025 – Present",
        summary=(
            "Contributing to production software and quality improvements "
            "for General Motors."
        ),
        technologies=["C++", "Qt", "XML", "Parasoft", "SonarQube", "Git", "Jenkins", "SAS"],
        responsibilities=[
            "Develop and optimize production IPC software using C++, OOP, XML and Qt-based tools.",
            "Contributed with the team to reducing boot-up time by 2–5 seconds across most builds, with larger gains on selected clusters.",
            "Investigate defects, review static analysis and support System Automated Sanity validation and Jenkins CI/CD.",
            "Contribute to HMI and driver assistance across variants, including Single Plane HUD integration of 2D and 3D content.",
        ],
        current=True,
    ),
    ExperienceEntry(
        role="Junior Software Developer",
        organization="Quest Global · Client: General Motors · Hyderabad",
        period="Jun 2024 – Oct 2025",
        summary=(
            "Built and tested production C++ features for instrument cluster systems."
        ),
        technologies=["C++", "OOP", "Qt", "XML", "Google Test", "Bullseye", "Git", "Jenkins"],
        responsibilities=[
            "Developed and maintained C++/Qt instrument cluster software across 40+ vehicle models and display variants.",
            "Implemented HMI features for 8–54 inch displays, including welcome and approach animations, power modes, driver assistance, night vision and BEV functionality.",
            "Investigated defects and collaborated across teams to validate features.",
            "Developed Google Test unit tests, analysed Bullseye coverage and supported reviews, integration and validation.",
        ],
    ),
]

PROJECTS = [
    Project(
        slug="gm-instrument-panel-cluster",
        title="General Motors — Instrument Panel Cluster (IPC)",
        summary=(
            "Production automotive HMI contributions across 40+ models and variants, "
            "including performance, software quality and Single Plane HUD integration."
        ),
        tags=["C++", "OOP", "Qt-based tools", "Google Test", "Git", "Jenkins"],
        category="Production · Quest Global (GM)",
        period="Jun 2024 – Present",
        role="Production contribution",
        problem=(
            "Support reliable instrument cluster features and performance across diverse vehicle and display variants."
        ),
        contributions=[
            "Developed and maintained C++/Qt HMI features across 40+ vehicle models and variants.",
            "Contributed to Single Plane HUD functionality combining 2D and 3D content.",
            "Investigated defects and supported performance optimization, unit tests, static analysis and CI/CD.",
        ],
        approach=(
            "Use modular design, debugging, tests and review tools to support "
            "reliable production changes."
        ),
        results=(
            "Contributed to 2–5 seconds faster boot-up across most builds, with larger gains on selected clusters, and an 8–10% code coverage improvement."
        ),
        image="/images/gm-cabin-reference.webp",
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
        image="/images/trip-splitter-screenshot.png",
    ),
    Project(
        slug="ai-enhanced-developer-portfolio",
        title="AI-Enhanced Developer Portfolio",
        summary="A responsive portfolio with animated case studies, contact form and an interactive AI assistant.",
        tags=["Next.js", "TypeScript", "Tailwind", "Framer Motion", "FastAPI", "Groq", "Render"],
        category="Personal project",
        role="Personal project",
        repository_url="https://github.com/Sainagaraja39022/Portfolio",
        demo_url="https://sainagaraja.onrender.com/",
        problem="Present engineering work clearly and make it easy to start a conversation.",
        contributions=["Built responsive case studies, scroll-driven animation and an accessible contact experience.", "Connected a FastAPI backend to contact delivery and a Groq-powered portfolio assistant."],
        approach="Use Next.js and TypeScript for the interface, Framer Motion for animation and FastAPI for server-side integrations.",
        results="A deployed portfolio with project details, contact and an optional AI assistant.",
        image="/images/portfolio-screenshot.png",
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
        image="/images/banking-project.svg",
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
        image="/images/aws-project.svg",
    ),
]

ACHIEVEMENTS = [
    Achievement(
        title="Top Contributor Award",
        description="Recognized for contributions to the Quest Global / General Motors project in 2025.",
        date="2025",
        verification_url="/images/top-contributor-certificate.png",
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
        title="IPC Boot-up Optimization",
        description="Contributed to a 2–5 second reduction across most builds, with larger improvements on selected clusters.",
        category="Performance",
    ),
    Achievement(
        title="Static Code Analysis Reviewer",
        description="Reviewed static analysis findings to support production software quality.",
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
        title="Understand before building",
        description=(
            "Investigate requirements and root causes before proposing a fix."
        ),
    ),
    Principle(
        title="Design for maintainability",
        description=(
            "Favor modular code, clear interfaces and reliable behavior."
        ),
    ),
    Principle(
        title="Validate every change",
        description=(
            "Use unit tests, static code analysis, reviews and CI/CD."
        ),
    ),
    Principle(
        title="Improve continuously",
        description=(
            "Measure performance and quality, learn from feedback and iterate."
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
        "Spring Boot and backend fundamentals",
        "Software design fundamentals",
        "AI & Agentic Engineering · studied LLMs, prompting, RAG, agents and workflow automation",
    ],
)
