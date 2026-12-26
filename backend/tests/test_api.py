import json
from datetime import date

import pytest
import httpx
from fastapi.testclient import TestClient

from app.config import Settings, parse_allowed_origins, parse_smtp_port
from app.main import create_app
from app.schemas import Profile


@pytest.fixture
def client() -> TestClient:
    return TestClient(create_app(Settings(allowed_origins=())))


def test_health_endpoint(client: TestClient) -> None:
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "portfolio-api"}


def test_portfolio_endpoint_serves_all_design_content(client: TestClient) -> None:
    response = client.get("/api/v1/portfolio")

    assert response.status_code == 200
    portfolio = response.json()
    assert portfolio["profile"]["name"] == "Sai Naga Raja"
    assert portfolio["profile"]["experience_years"] == client.get("/api/v1/profile").json()["experience_years"]
    assert len(portfolio["experience"]) == 2
    assert [project["slug"] for project in portfolio["projects"]] == [
        "gm-instrument-panel-cluster",
        "trip-splitter",
        "ai-enhanced-developer-portfolio",
        "banking-management-system",
        "aws-cloud-project",
    ]
    assert portfolio["projects"][0]["metrics"] == []
    assert portfolio["projects"][0]["image"] == "/images/gm-cabin-reference.webp"


def test_profile_and_education_endpoints_serve_portfolio_content(
    client: TestClient,
) -> None:
    profile = client.get("/api/v1/profile")
    education = client.get("/api/v1/education")

    assert profile.status_code == 200
    assert profile.json()["name"] == "Sai Naga Raja"
    assert profile.json()["headline"] == "Software Developer | Java Backend & C++"
    assert education.status_code == 200
    assert education.json()[0]["institution"] == "KL University"
    assert education.json()[0]["grade"] == "9.04 CGPA"


def test_portfolio_uses_resume_project_stacks_and_distinct_role_details(
    client: TestClient,
) -> None:
    portfolio = client.get("/api/v1/portfolio").json()
    projects = {project["slug"]: project for project in portfolio["projects"]}
    assert projects["banking-management-system"]["tags"] == [
        "Java", "React", "Spring Boot", "MySQL"
    ]
    assert projects["aws-cloud-project"]["tags"] == [
        "AWS", "S3", "Lambda", "DynamoDB", "API Gateway"
    ]
    associate = portfolio["experience"][0]
    assert len(associate["responsibilities"]) == 4
    assert len(portfolio["experience"]) == 2
    assert projects["trip-splitter"]["tags"] == ["HTML", "CSS", "JavaScript"]
    assert projects["trip-splitter"]["repository_url"] == (
        "https://github.com/Sainagaraja39022/Trip-Splitter"
    )
    assert projects["ai-enhanced-developer-portfolio"]["demo_url"] == (
        "https://sainagaraja.onrender.com/"
    )
    assert "40+" in " ".join(projects["gm-instrument-panel-cluster"]["contributions"])


@pytest.mark.parametrize(
    ("end", "expected"),
    [(date(2024, 6, 1), "0 months"), (date(2025, 5, 1), "11 months"),
     (date(2025, 6, 1), "1 year"), (date(2025, 7, 1), "1 year 1 month"),
     (date(2023, 12, 1), "0 months")],
)
def test_experience_month_boundaries_and_end_date(end: date, expected: str) -> None:
    profile = Profile(name="Test", headline="Test", employment_start=date(2024, 6, 1), employment_end=end)
    assert profile.experience_years == expected


def test_experience_updates_and_future_end_is_capped(monkeypatch: pytest.MonkeyPatch) -> None:
    class Today(date):
        current = date(2025, 5, 31)

        @classmethod
        def today(cls) -> date:
            return cls.current

    monkeypatch.setattr("app.schemas.date", Today)
    profile = Profile(name="Test", headline="Test", employment_start=date(2024, 6, 1), employment_end=date(2026, 1, 1))
    assert profile.experience_years == "11 months"
    Today.current = date(2025, 6, 1)
    assert profile.experience_years == "1 year"
    Today.current = date(2026, 2, 1)
    assert profile.experience_years == "1 year 7 months"


def test_legacy_project_redirect(client: TestClient) -> None:
    response = client.get("/api/v1/projects/single-plane-hud", follow_redirects=False)
    assert response.status_code == 308
    assert response.headers["location"] == "/api/v1/projects/gm-instrument-panel-cluster"


def test_learning_and_publication_are_in_assistant_context() -> None:
    from app.content import PROFILE
    from app.assistant_knowledge import portfolio_knowledge

    context = " ".join(
        f"{item.title} {item.text} {item.link}" for item in portfolio_knowledge()
    )
    assert "Scaler Academy" in context
    assert "AI agents" in context
    assert "Skills: AI learning" in context
    assert "Data Security Analysis in Cloud Computing Environment" in context
    assert "Quest Global" in context
    assert PROFILE.experience_years in context
    assert "https://doi.org/10.1109/ICCMC56507.2023.10083547" in context


@pytest.mark.parametrize(
    "path",
    [
        "/api/v1/skills",
        "/api/v1/experience",
        "/api/v1/projects",
        "/api/v1/achievements",
    ],
)
def test_published_content_collections_are_available(
    client: TestClient, path: str
) -> None:
    response = client.get(path)

    assert response.status_code == 200
    assert response.json()


def test_missing_project_detail_returns_not_found(client: TestClient) -> None:
    response = client.get("/api/v1/projects/not-published")

    assert response.status_code == 404
    assert response.json() == {"detail": "Project not found"}


def test_cors_allows_configured_origin_only() -> None:
    client = TestClient(
        create_app(Settings(allowed_origins=("https://portfolio.example",)))
    )

    allowed = client.get(
        "/api/v1/profile", headers={"Origin": "https://portfolio.example"}
    )
    disallowed = client.get(
        "/api/v1/profile", headers={"Origin": "https://other.example"}
    )

    assert allowed.headers.get("access-control-allow-origin") == (
        "https://portfolio.example"
    )
    assert "access-control-allow-origin" not in disallowed.headers


def test_cors_preflight_allows_contact_post() -> None:
    client = TestClient(
        create_app(Settings(allowed_origins=("https://portfolio.example",)))
    )

    response = client.options(
        "/api/v1/contact",
        headers={
            "Origin": "https://portfolio.example",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "content-type",
        },
    )

    assert response.status_code == 200
    assert response.headers["access-control-allow-methods"]


def test_contact_requires_configured_delivery(client: TestClient) -> None:
    response = client.post(
        "/api/v1/contact",
        json={
            "name": "Priya Sharma",
            "email": "priya@example.com",
            "subject": "Java Backend Developer Opportunity",
            "message": "Please share a few details about the role.",
            "inquiry_type": "Hiring",
        },
    )

    assert response.status_code == 503
    assert "not configured" in response.json()["detail"]


def test_contact_reports_success_only_after_email_delivery(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    sent_messages = []

    class FakeSMTP:
        def __init__(self, host: str, port: int, timeout: int) -> None:
            assert (host, port, timeout) == ("smtp.example.com", 587, 10)

        def __enter__(self) -> "FakeSMTP":
            return self

        def __exit__(self, *args: object) -> None:
            return None

        def starttls(self, context: object) -> None:
            return None

        def login(self, username: str, password: str) -> None:
            assert (username, password) == ("mailer", "secret")

        def send_message(self, message: object) -> None:
            sent_messages.append(message)

    monkeypatch.setattr("app.main.smtplib.SMTP", FakeSMTP)
    client = TestClient(
        create_app(
            Settings(
                allowed_origins=(),
                smtp_host="smtp.example.com",
                smtp_username="mailer",
                smtp_password="secret",
                smtp_from_email="portfolio@example.com",
                contact_to_email="owner@example.com",
            )
        )
    )
    response = client.post(
        "/api/v1/contact",
        json={
            "name": "Priya Sharma",
            "email": "priya@example.com",
            "subject": "Backend role",
            "message": "Please share role details and interview slots.",
        },
    )

    assert response.status_code == 200
    assert response.json()["status"] == "sent"
    assert len(sent_messages) == 1


@pytest.mark.parametrize(
    ("provider_status", "provider_body", "expected_status"),
    [
        (200, {"id": "message-123"}, 200),
        (403, {"message": "Rejected"}, 502),
        (200, {}, 502),
    ],
)
def test_contact_uses_resend_and_checks_provider_response(
    monkeypatch: pytest.MonkeyPatch,
    provider_status: int,
    provider_body: dict[str, str],
    expected_status: int,
) -> None:
    client = TestClient(
        create_app(
            Settings(
                allowed_origins=(),
                resend_api_key="test-key",
                resend_from_email="portfolio@example.com",
                contact_to_email="owner@example.com",
            )
        )
    )
    real_client = httpx.Client

    def resend_response(request: httpx.Request) -> httpx.Response:
        assert str(request.url) == "https://api.resend.com/emails"
        assert request.headers["Authorization"] == "Bearer test-key"
        payload = json.loads(request.content)
        assert payload["to"] == ["owner@example.com"]
        assert payload["reply_to"] == "priya@example.com"
        assert "Please share role details" in payload["text"]
        return httpx.Response(provider_status, json=provider_body)

    def mocked_client(timeout: int) -> httpx.Client:
        return real_client(transport=httpx.MockTransport(resend_response), timeout=timeout)

    monkeypatch.setattr("app.main.httpx.Client", mocked_client)
    response = client.post(
        "/api/v1/contact",
        json={
            "name": "Priya Sharma",
            "email": "priya@example.com",
            "subject": "Backend role",
            "message": "Please share role details and interview slots.",
        },
    )

    assert response.status_code == expected_status
    if expected_status == 200:
        assert response.json()["status"] == "sent"
        assert "delivered" not in response.json()["message"].lower()


def test_incomplete_resend_config_does_not_fall_back_to_smtp() -> None:
    client = TestClient(
        create_app(
            Settings(
                allowed_origins=(),
                resend_api_key="test-key",
                smtp_host="smtp.example.com",
                smtp_from_email="portfolio@example.com",
                contact_to_email="owner@example.com",
            )
        )
    )
    response = client.post(
        "/api/v1/contact",
        json={
            "name": "Priya Sharma",
            "email": "priya@example.com",
            "subject": "Backend role",
            "message": "Please share role details and interview slots.",
        },
    )

    assert response.status_code == 503


def test_contact_rejects_invalid_email_and_honeypot(client: TestClient) -> None:
    payload = {
        "name": "Priya Sharma",
        "email": "not-an-email",
        "subject": "A valid subject",
        "message": "A sufficiently long message body.",
    }
    invalid_email = client.post("/api/v1/contact", json=payload)
    payload["email"] = "priya@example.com"
    payload["website"] = "spam"
    honeypot = client.post("/api/v1/contact", json=payload)

    assert invalid_email.status_code == 422
    assert honeypot.status_code == 422


def test_chat_reports_missing_provider_configuration(client: TestClient) -> None:
    blank = client.post("/api/v1/chat", json={"message": "  "})
    response = client.post("/api/v1/chat", json={"message": "Tell me about his work"})

    assert blank.status_code == 422
    assert response.status_code == 503
    assert "not configured" in response.json()["detail"]


def test_chat_uses_groq_server_side(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    real_async_client = httpx.AsyncClient

    def groq_response(request: httpx.Request) -> httpx.Response:
        assert request.url.host == "api.groq.com"
        assert request.headers["Authorization"] == "Bearer test-key"
        return httpx.Response(
            200,
            json={"choices": [{"message": {"content": "Sai works on C++/Qt HUD software."}}]},
        )

    def mocked_client(timeout: int) -> httpx.AsyncClient:
        return real_async_client(
            transport=httpx.MockTransport(groq_response), timeout=timeout
        )

    monkeypatch.setattr("app.main.httpx.AsyncClient", mocked_client)
    client = TestClient(
        create_app(
            Settings(
                allowed_origins=(),
                groq_api_key="test-key",
            )
        )
    )
    response = client.post(
        "/api/v1/chat", json={"message": "Tell me about his production work"}
    )

    assert response.status_code == 200
    assert response.json() == {"answer": "Sai works on C++/Qt HUD software."}


def test_allowed_origins_are_deduplicated() -> None:
    assert parse_allowed_origins(
        "https://portfolio.example, https://portfolio.example"
    ) == ("https://portfolio.example",)


def test_smtp_port_is_validated() -> None:
    assert parse_smtp_port("465") == 465
    with pytest.raises(ValueError):
        parse_smtp_port("70000")
    with pytest.raises(ValueError):
        parse_smtp_port("not-a-port")


@pytest.mark.parametrize(
    "value",
    [
        "*",
        "https://portfolio.example/path",
        "https://user:password@portfolio.example",
        "https://portfolio.example:99999",
        "javascript://portfolio.example",
    ],
)
def test_invalid_allowed_origins_are_rejected(value: str) -> None:
    with pytest.raises(ValueError):
        parse_allowed_origins(value)
