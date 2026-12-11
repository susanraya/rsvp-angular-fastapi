"""Sends the organiser-facing emails: verification today, password reset later.

No SendGrid key is configured in development or in the tests, so sending an email
becomes a log line; a deployment that sets SENDGRID_API_KEY gets a real email sent
through SendGrid, to the address SENDGRID_FROM_EMAIL names.
"""

import logging
import os

logger = logging.getLogger(__name__)


def _verification_link(token: str) -> str:
    base_url = os.getenv("APP_BASE_URL", "http://localhost:5173").rstrip("/")
    return f"{base_url}/verify-email?token={token}"


def send_verification_email(to_email: str, token: str) -> None:
    """Send `to_email` the link that verifies their address with `token`."""
    link = _verification_link(token)
    api_key = os.getenv("SENDGRID_API_KEY")
    if not api_key:
        logger.info("Verification email to %s: %s", to_email, link)
        return

    from sendgrid import SendGridAPIClient
    from sendgrid.helpers.mail import Mail

    message = Mail(
        from_email=os.getenv("SENDGRID_FROM_EMAIL", "no-reply@example.com"),
        to_emails=to_email,
        subject="Verify your email address",
        plain_text_content=f"Click to verify your address: {link}",
    )
    SendGridAPIClient(api_key).send(message)
