"""Routes for API.

Endpoints the approved API spec declares without naming a component that owns them.

Every handler is a stub returning a typed placeholder. The shape comes from
the approved API spec; the behaviour does not exist yet.
"""

from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import create_email_token, create_organiser, find_organiser, validate_password
from app.database import get_db
from app.email import send_verification_email
from app.errors import EMAIL_ALREADY_REGISTERED, INVALID_PASSWORD
from app.schemas import RegisterRequest, RegisterResponse, StubResponse

router = APIRouter(tags=["API"])


@router.post(
    "/auth/register",
    status_code=status.HTTP_201_CREATED,
    responses={
        EMAIL_ALREADY_REGISTERED["status_code"]: {"description": EMAIL_ALREADY_REGISTERED["detail"]},
        INVALID_PASSWORD["status_code"]: {"description": INVALID_PASSWORD["detail"]},
    },
)
def post_auth_register(
    body: RegisterRequest, session: Annotated[Session, Depends(get_db)]
) -> RegisterResponse:
    """Register an organiser; stores hashed password and sends a verification email. Rejects
    duplicate email or invalid password."""
    email = body.email.strip()
    if not email:
        raise HTTPException(INVALID_PASSWORD["status_code"], "Email is required.")

    problem = validate_password(body.password)
    if problem:
        raise HTTPException(INVALID_PASSWORD["status_code"], problem)

    if find_organiser(session, email) is not None:
        raise HTTPException(
            EMAIL_ALREADY_REGISTERED["status_code"], EMAIL_ALREADY_REGISTERED["detail"]
        )

    organiser = create_organiser(session, email=email, password=body.password)
    token = create_email_token(session, organiser)
    session.commit()
    send_verification_email(organiser.email, token.token)
    return RegisterResponse(message="Check your email to verify your address.")


@router.post("/auth/verify-email")
async def post_auth_verify_email() -> StubResponse:
    """Mark email verified from a single-use, expiring token; offers resend if expired."""
    return StubResponse(endpoint="POST /auth/verify-email")


@router.post("/auth/verify-email/resend")
async def post_auth_verify_email_resend() -> StubResponse:
    """Send a fresh verification email for an unverified account."""
    return StubResponse(endpoint="POST /auth/verify-email/resend")


@router.post("/auth/logout")
async def post_auth_logout() -> StubResponse:
    """Revoke the current session token server-side."""
    return StubResponse(endpoint="POST /auth/logout")


@router.post("/auth/password-reset/request")
async def post_auth_password_reset_request() -> StubResponse:
    """Send a reset link; response never reveals whether the email is registered."""
    return StubResponse(endpoint="POST /auth/password-reset/request")


@router.post("/auth/password-reset/confirm")
async def post_auth_password_reset_confirm() -> StubResponse:
    """Set a new hashed password from a single-use, expiring token; old password stops working."""
    return StubResponse(endpoint="POST /auth/password-reset/confirm")


@router.post("/events")
async def post_events() -> StubResponse:
    """Create an event owned by the caller with a unique public link. Requires max_guests >= 1."""
    return StubResponse(endpoint="POST /events")


@router.get("/events")
async def get_events() -> StubResponse:
    """List only the caller's events with name, date, place, max_guests and confirmed RSVP count."""
    return StubResponse(endpoint="GET /events")


@router.get("/events/{id}")
async def get_events_by_id(id: str) -> StubResponse:
    """Get one owned event; refused if it belongs to another organiser."""
    return StubResponse(endpoint="GET /events/{id}")


@router.patch("/events/{id}")
async def patch_events_by_id(id: str) -> StubResponse:
    """Edit event fields. max_guests cannot be set below the current confirmed count."""
    return StubResponse(endpoint="PATCH /events/{id}")


@router.post("/events/{id}/cancel")
async def post_events_by_id_cancel(id: str) -> StubResponse:
    """Cancel the event; stops public RSVPs, emails affected guests, then erases their personal
    data."""
    return StubResponse(endpoint="POST /events/{id}/cancel")


@router.delete("/events/{id}")
async def delete_events_by_id(id: str) -> StubResponse:
    """Delete the event and its stored guest records."""
    return StubResponse(endpoint="DELETE /events/{id}")


@router.get("/events/{id}/rsvps")
async def get_events_by_id_rsvps(id: str) -> StubResponse:
    """Organiser view of confirmed guest names, emails and total count."""
    return StubResponse(endpoint="GET /events/{id}/rsvps")


@router.get("/events/{id}/rsvps/export")
async def get_events_by_id_rsvps_export(id: str) -> StubResponse:
    """Download the confirmed guest list as a CSV of name and email."""
    return StubResponse(endpoint="GET /events/{id}/rsvps/export")


@router.delete("/events/{id}/rsvps/{rsvp_id}")
async def delete_events_by_id_rsvps_by_rsvp_id(id: str, rsvp_id: str) -> StubResponse:
    """Remove a guest; erases the record, decreases count, frees a place."""
    return StubResponse(endpoint="DELETE /events/{id}/rsvps/{rsvp_id}")


@router.get("/public/events/{slug}")
async def get_public_events_by_slug(slug: str) -> StubResponse:
    """Public event details with remaining places and a privacy notice; never reveals the guest
    list. Reports unavailable if cancelled or deleted."""
    return StubResponse(endpoint="GET /public/events/{slug}")


@router.post("/public/events/{slug}/rsvps")
async def post_public_events_by_slug_rsvps(slug: str) -> StubResponse:
    """Record a guest RSVP transactionally; enforces capacity and one email per event; triggers
    confirmation email with self-service link."""
    return StubResponse(endpoint="POST /public/events/{slug}/rsvps")


@router.get("/public/rsvps/{token}")
async def get_public_rsvps_by_token(token: str) -> StubResponse:
    """Load a guest's own RSVP via unguessable token for self-service."""
    return StubResponse(endpoint="GET /public/rsvps/{token}")


@router.patch("/public/rsvps/{token}")
async def patch_public_rsvps_by_token(token: str) -> StubResponse:
    """Guest updates their own name without creating a duplicate or changing the count."""
    return StubResponse(endpoint="PATCH /public/rsvps/{token}")


@router.post("/public/rsvps/{token}/cancel")
async def post_public_rsvps_by_token_cancel(token: str) -> StubResponse:
    """Guest cancels their RSVP; frees a place and erases their stored personal data."""
    return StubResponse(endpoint="POST /public/rsvps/{token}/cancel")
