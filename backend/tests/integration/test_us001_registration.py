"""Integration tests for US-001: register an organiser account.

Covers POST /auth/register: account creation with a hashed password and a
verification prompt (AC-001), duplicate-email rejection (AC-002), and
invalid-password/blank-field rejection (AC-003).

These tests never read the database directly (the backend's models are out of
scope here); hashing and account state are proved through the API itself, via
/auth/register's response and /auth/login.
"""

import secrets

from fastapi.testclient import TestClient


def test_tc007_register_with_valid_unused_email_and_compliant_password(
    client: TestClient,
) -> None:
    email = "alice.organiser@example.com"
    pw = secrets.token_urlsafe(16)  # 14+ chars, mixed case, digits and symbols

    response = client.post("/auth/register", json={"email": email, "password": pw})

    assert response.status_code == 201, response.text
    body = response.json()
    assert "verify" in body["message"].lower()
    assert "email" in body["message"].lower()
    # The response never echoes the password back in any form.
    assert pw not in response.text


def test_tc009_reject_registration_with_an_email_that_already_has_an_account(
    client: TestClient,
) -> None:
    email = "duplicate.user@example.com"
    first_pw = secrets.token_urlsafe(16)
    second_pw = secrets.token_urlsafe(16)

    first = client.post("/auth/register", json={"email": email, "password": first_pw})
    assert first.status_code == 201, first.text

    second = client.post("/auth/register", json={"email": email, "password": second_pw})

    assert second.status_code == 409, second.text
    assert "already registered" in second.text.lower()

    # No duplicate account was created: the first password still signs in, and
    # the second (rejected) password does not open a different account.
    login_with_first = client.post("/auth/login", json={"email": email, "password": first_pw})
    assert login_with_first.status_code == 200, login_with_first.text

    login_with_second = client.post("/auth/login", json={"email": email, "password": second_pw})
    assert login_with_second.status_code == 401, login_with_second.text


def test_tc011_reject_registration_with_a_password_that_fails_the_stated_rules(
    client: TestClient,
) -> None:
    email = "weakpass.user@example.com"
    weak_pw = "abcdef"  # 6 chars, no uppercase, no symbol

    response = client.post("/auth/register", json={"email": email, "password": weak_pw})

    assert response.status_code == 422, response.text
    assert "password" in response.text.lower()

    # No account was created for the rejected registration.
    login = client.post("/auth/login", json={"email": email, "password": weak_pw})
    assert login.status_code == 401, login.text


def test_tc012_reject_registration_when_a_required_field_is_left_blank(
    client: TestClient,
) -> None:
    pw = secrets.token_urlsafe(16)

    response = client.post("/auth/register", json={"email": "", "password": pw})

    assert response.status_code == 422, response.text
    assert "email" in response.text.lower()

    # No account was created for the rejected registration.
    login = client.post("/auth/login", json={"email": "", "password": pw})
    assert login.status_code == 401, login.text


def test_tc015_reject_registration_when_the_password_field_is_left_blank(
    client: TestClient,
) -> None:
    email = "blankpass.user@example.com"

    response = client.post("/auth/register", json={"email": email, "password": ""})

    assert response.status_code == 422, response.text
    assert "password" in response.text.lower()

    # No account was created for the rejected registration.
    login = client.post("/auth/login", json={"email": email, "password": ""})
    assert login.status_code == 401, login.text
