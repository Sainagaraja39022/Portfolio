import os
from dataclasses import dataclass
from pathlib import Path
from urllib.parse import urlsplit

from dotenv import load_dotenv


def parse_allowed_origins(value: str) -> tuple[str, ...]:
    origins = []
    for raw_origin in value.split(","):
        origin = raw_origin.strip()
        if not origin:
            continue
        if origin == "*":
            raise ValueError("ALLOWED_ORIGINS must not contain a wildcard")

        parsed = urlsplit(origin)
        if (
            parsed.scheme not in {"http", "https"}
            or not parsed.netloc
            or parsed.path
            or parsed.query
            or parsed.fragment
            or parsed.username
            or parsed.password
        ):
            raise ValueError(
                f"Invalid origin {origin!r}; use an exact http(s) origin "
                "without a path, query, or credentials"
            )
        try:
            port = parsed.port
        except ValueError as exc:
            raise ValueError(f"Invalid origin {origin!r}: invalid port") from exc
        if port is not None and not 1 <= port <= 65535:
            raise ValueError(f"Invalid origin {origin!r}: port is out of range")
        origins.append(origin)

    return tuple(dict.fromkeys(origins))


def parse_smtp_port(value: str) -> int:
    try:
        port = int(value)
    except ValueError as exc:
        raise ValueError("SMTP_PORT must be an integer") from exc
    if not 1 <= port <= 65535:
        raise ValueError("SMTP_PORT must be between 1 and 65535")
    return port


@dataclass(frozen=True)
class Settings:
    allowed_origins: tuple[str, ...]
    groq_api_key: str | None = None
    groq_model: str = "openai/gpt-oss-20b"
    smtp_host: str | None = None
    smtp_port: int = 587
    smtp_username: str | None = None
    smtp_password: str | None = None
    smtp_from_email: str | None = None
    contact_to_email: str | None = None
    resend_api_key: str | None = None
    resend_from_email: str | None = None

    @classmethod
    def from_environment(cls) -> "Settings":
        load_dotenv(Path(__file__).resolve().parents[1] / ".env")
        return cls(
            allowed_origins=parse_allowed_origins(
                os.environ.get("ALLOWED_ORIGINS", "")
            ),
            groq_api_key=os.environ.get("GROQ_API_KEY") or None,
            groq_model=os.environ.get("GROQ_MODEL", "openai/gpt-oss-20b"),
            smtp_host=os.environ.get("SMTP_HOST") or None,
            smtp_port=parse_smtp_port(os.environ.get("SMTP_PORT", "587")),
            smtp_username=os.environ.get("SMTP_USERNAME") or None,
            smtp_password=os.environ.get("SMTP_PASSWORD") or None,
            smtp_from_email=os.environ.get("SMTP_FROM_EMAIL") or None,
            contact_to_email=os.environ.get("CONTACT_TO_EMAIL") or None,
            resend_api_key=os.environ.get("RESEND_API_KEY") or None,
            resend_from_email=os.environ.get("RESEND_FROM_EMAIL") or None,
        )
