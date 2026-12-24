import pytest
from fastapi.testclient import TestClient

from app.config import Settings, parse_allowed_origins
from app.main import create_app


@pytest.fixture
def client() -> TestClient:
    return TestClient(create_app(Settings(allowed_origins=())))


def test_health_endpoint(client: TestClient) -> None:
    response = client.get("/api/health")

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "portfolio-api"}


def test_profile_and_education_only_expose_documented_details(
    client: TestClient,
) -> None:
    profile = client.get("/api/v1/profile")
    education = client.get("/api/v1/education")

    assert profile.status_code == 200
    assert profile.json() == {
        "name": "Sai Naga Raja Agraharapu",
        "headline": "Software Developer",
        "location": "Hyderabad, Telangana, India",
    }
    assert education.status_code == 200
    assert education.json() == [
        {
            "degree": "B.Tech in Computer Science and Engineering",
            "institution": "KL University",
            "completion_year": 2024,
        }
    ]


@pytest.mark.parametrize(
    "path",
    [
        "/api/v1/skills",
        "/api/v1/experience",
        "/api/v1/projects",
        "/api/v1/achievements",
    ],
)
def test_unverified_content_collections_are_empty(
    client: TestClient, path: str
) -> None:
    response = client.get(path)

    assert response.status_code == 200
    assert response.json() == []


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


def test_cors_preflight_rejects_non_get_methods() -> None:
    client = TestClient(
        create_app(Settings(allowed_origins=("https://portfolio.example",)))
    )

    response = client.options(
        "/api/v1/profile",
        headers={
            "Origin": "https://portfolio.example",
            "Access-Control-Request-Method": "POST",
        },
    )

    assert response.status_code == 400


def test_allowed_origins_are_deduplicated() -> None:
    assert parse_allowed_origins(
        "https://portfolio.example, https://portfolio.example"
    ) == ("https://portfolio.example",)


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
