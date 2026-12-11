# API Reference

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start endpoints -->
| Method | Path | Handler | Source | Summary |
|---|---|---|---|---|
| POST | /auth/login | login | `backend/app/auth.py:130` | — |
| GET | /auth/me | me | `backend/app/auth.py:138` | — |
| GET | /health | health | `backend/app/main.py:87` | Liveness probe, and the only route here that is not a stub. |
<!-- sdlc:auto:end endpoints -->

<!-- sdlc:auto:start drift -->
**Designed but missing:**

- DELETE /events/{id}
- DELETE /events/{id}/rsvps/{rsvp_id}
- GET /events
- GET /events/{id}
- GET /events/{id}/rsvps
- GET /events/{id}/rsvps/export
- GET /public/events/{slug}
- GET /public/rsvps/{token}
- PATCH /events/{id}
- PATCH /public/rsvps/{token}
- POST /auth/logout
- POST /auth/password-reset/confirm
- POST /auth/password-reset/request
- POST /auth/register
- POST /auth/verify-email
- POST /auth/verify-email/resend
- POST /events
- POST /events/{id}/cancel
- POST /public/events/{slug}/rsvps
- POST /public/rsvps/{token}/cancel

**Code only:**

- GET /auth/me
<!-- sdlc:auto:end drift -->

<!-- sdlc:auto:start source -->
Generated from commit `ebe2276`
<!-- sdlc:auto:end source -->
