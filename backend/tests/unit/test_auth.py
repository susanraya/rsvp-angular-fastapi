"""Unit tests for the registration domain logic in app/auth.py.

A throwaway SQLite database (never the PostgreSQL the integration tests need) is enough
here: these tests check the Python logic -- hashing, password rules, duplicate detection
and token creation -- not the schema the migrations build.
"""

from collections.abc import Iterator
from datetime import UTC, datetime

import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from app.auth import (
    create_email_token,
    create_organiser,
    find_organiser,
    hash_password,
    validate_password,
    verify_password,
)
from app.database import Base
from app.models import EmailToken, Organiser  # noqa: F401 -- registers the tables


@pytest.fixture
def session() -> Iterator[Session]:
    engine = create_engine("sqlite:///:memory:", future=True)
    Base.metadata.create_all(engine)
    with Session(engine) as db_session:
        yield db_session
    engine.dispose()


# AC-001: a valid registration hashes the password and never stores it readable.


def test_ac001_hash_password_differs_from_plaintext_and_verifies() -> None:
    pw = "Str0ngPass!2026"
    hashed = hash_password(pw)
    assert hashed != pw
    assert verify_password(pw, hashed)
    assert not verify_password("WrongPass!2026", hashed)


def test_ac001_create_organiser_stores_only_the_hash(session: Session) -> None:
    pw = "Str0ngPass!2026"
    organiser = create_organiser(session, email="alice.organiser@example.com", password=pw)
    assert organiser.password_hash != pw
    assert verify_password(pw, organiser.password_hash)
    assert organiser.email_verified is False
    assert organiser.is_active is True


def test_ac001_create_email_token_is_unexpired_and_unused(session: Session) -> None:
    organiser = create_organiser(session, email="alice.organiser@example.com", password="x")
    token = create_email_token(session, organiser)
    assert token.organiser_id == organiser.id
    assert token.purpose == "verify-email"
    assert token.used_at is None
    assert token.expires_at > datetime.now(UTC)
    assert len(token.token) > 20


def test_ac001_each_email_token_is_unique(session: Session) -> None:
    organiser = create_organiser(session, email="alice.organiser@example.com", password="x")
    first = create_email_token(session, organiser)
    second = create_email_token(session, organiser)
    assert first.token != second.token


# AC-002: a duplicate email is detected, so the route can refuse it.


def test_ac002_find_organiser_returns_none_for_an_unused_email(session: Session) -> None:
    assert find_organiser(session, "nobody@example.com") is None


def test_ac002_find_organiser_finds_the_existing_account(session: Session) -> None:
    create_organiser(session, email="duplicate.user@example.com", password="x")
    found = find_organiser(session, "duplicate.user@example.com")
    assert found is not None
    assert found.email == "duplicate.user@example.com"


# AC-003: a password that breaks a rule, or a blank field, is reported specifically.


def test_ac003_accepts_a_compliant_password() -> None:
    assert validate_password("Str0ngPass!2026") is None


def test_ac003_rejects_a_blank_password() -> None:
    assert validate_password("") == "Password is required."


def test_ac003_rejects_a_password_that_is_too_short() -> None:
    message = validate_password("short1")
    assert message is not None
    assert "characters" in message


def test_ac003_rejects_a_password_without_an_uppercase_letter() -> None:
    assert validate_password("lowercase1!") == "Password must include an uppercase letter."


def test_ac003_rejects_a_password_without_a_lowercase_letter() -> None:
    assert validate_password("UPPERCASE1!") == "Password must include a lowercase letter."


def test_ac003_rejects_a_password_without_a_number() -> None:
    assert validate_password("NoNumberHere!") == "Password must include a number."


def test_ac003_rejects_a_password_without_a_symbol() -> None:
    assert validate_password("NoSymbolHere1") == "Password must include a symbol."
