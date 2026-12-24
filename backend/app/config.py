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


@dataclass(frozen=True)
class Settings:
    allowed_origins: tuple[str, ...]

    @classmethod
    def from_environment(cls) -> "Settings":
        load_dotenv(Path(__file__).resolve().parents[1] / ".env")
        return cls(
            allowed_origins=parse_allowed_origins(
                os.environ.get("ALLOWED_ORIGINS", "")
            )
        )
