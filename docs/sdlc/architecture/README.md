# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-OVERVIEW · approved · source: architecture:summary

Overall architecture for the RSVP app: Angular 22 SPA + FastAPI 0.115 API + PostgreSQL 16 on AWS + SendGrid email. Organisers register/verify/sign in and manage only their own events; guests RSVP on a public per-event link with no login.

Approved, version 1. Server enforces capacity and one-RSVP-per-email-per-event via PostgreSQL uniqueness and transactional guarantees; issues unguessable tokens for guest self-service; erases guest personal data on cancellation or removal per a GDPR-level default. Authentication uses server-side opaque session tokens sent as Authorization: Bearer because the SPA and API are served from separate origins.

### ARCH-COMP-SPA · approved · source: architecture:components:spa

Angular SPA (Angular 22) covers organiser dashboard, auth screens, event management, public RSVP pages, guest self-service pages, privacy notice, and CSV download trigger.

Responsive layout for mobile and desktop. Reads API base URL from an injected environment value and sends the opaque session token as Authorization: Bearer on API calls.

### ARCH-COMP-API · approved · source: architecture:components:api

FastAPI backend holds all business rules: registration/verification, opaque session auth, owner-scoped event CRUD, public RSVP with capacity and duplicate-email enforcement, guest self-service via token, guest list/CSV export, guest removal, data erasure, and triggering emails.

Single service of record for enforcement logic; typed endpoints with Pydantic validation.

### ARCH-COMP-DB · approved · source: architecture:components:db

PostgreSQL 16 persists organisers, sessions, email tokens, events and RSVPs.

Enforces unique email-per-event and capacity via transactions and unique constraints; a partial unique index on (event_id, guest_email) plus row locking inside a transaction serialises concurrent final-place RSVPs.

### ARCH-COMP-EMAIL · approved · source: architecture:components:email

SendGrid delivers all transactional email globally: RSVP confirmation with self-service link, email verification, password reset, and event cancellation notices.

External SaaS dependency reached over HTTPS; triggered by the API.

### ARCH-CP-RSVP · approved · source: architecture:critical_paths:public_rsvp

Public RSVP critical path: guest submits name/email on a public event link; API enforces capacity and duplicate-email rules transactionally before confirming.

API validates input, opens a transaction, locks/reads confirmed count against max_guests, checks no confirmed RSVP exists for that email in this event, inserts the RSVP, commits, then sends a confirmation email with an unguessable self-service token link. Concurrent final-place attempts are serialised by the row lock plus the unique (event_id, email) index so only one is recorded.

### ARCH-CP-LOGIN · approved · source: architecture:critical_paths:sign_in

Organiser sign-in critical path: credentials are verified and an opaque session token is issued for Bearer-based authentication.

Organiser posts email and password. API verifies the account is verified and active, checks the hashed password, creates a session row with an opaque token and inactivity expiry, and returns the token in the response body. SPA stores it and sends Authorization: Bearer on subsequent calls; sign-out, expiry, or deactivation revokes it server-side.

### ARCH-DATA-MODEL · approved · source: architecture:entities

Five-table data model: organisers, sessions, email_tokens, events, rsvps.

organisers: id, email, password_hash, email_verified, is_active, created_at. sessions: token, organiser_id, expires_at, created_at. email_tokens: id, organiser_id, token, purpose, expires_at, used_at. events: id, organiser_id, name, event_date, place, max_guests, public_slug, status, created_at. rsvps: id, event_id, guest_name, guest_email, status, self_service_token, created_at.

### ARCH-API-AUTH · approved · source: architecture:endpoints:auth

Auth endpoints cover registration, email verification (and resend), login, logout, and password reset.

POST /auth/register - registers organiser, stores hashed password, sends verification email, rejects duplicate email or invalid password. POST /auth/verify-email - marks email verified from a single-use expiring token, offers resend if expired. POST /auth/verify-email/resend - sends a fresh verification email for an unverified account. POST /auth/login - verifies credentials, returns opaque session token in body for Bearer use, generic failure message. POST /auth/logout - revokes current session token server-side. POST /auth/password-reset/request - sends reset link, response never reveals whether email is registered. POST /auth/password-reset/confirm - sets new hashed password from single-use expiring token, old password stops working.

### ARCH-API-EVENTS · approved · source: architecture:endpoints:events

Organiser-facing event management endpoints: create, list, get, edit, cancel, delete events, and view/export/remove guests.

POST /events - create event owned by caller with unique public link, requires max_guests >= 1. GET /events - list only caller's events with name, date, place, max_guests, confirmed RSVP count. GET /events/{id} - get one owned event, refused if it belongs to another organiser. PATCH /events/{id} - edit event fields, max_guests cannot be set below current confirmed count. POST /events/{id}/cancel - cancels event, stops public RSVPs, emails affected guests, then erases their personal data. DELETE /events/{id} - deletes event and its stored guest records. GET /events/{id}/rsvps - organiser view of confirmed guest names, emails, total count. GET /events/{id}/rsvps/export - downloads confirmed guest list as CSV of name and email. DELETE /events/{id}/rsvps/{rsvp_id} - removes a guest, erases record, decreases count, frees a place.

### ARCH-API-PUBLIC · approved · source: architecture:endpoints:public

Public (unauthenticated) endpoints let guests view an event, RSVP, and self-service their own RSVP via an unguessable token.

GET /public/events/{slug} - public event details with remaining places and a privacy notice, never reveals the guest list, reports unavailable if cancelled or deleted. POST /public/events/{slug}/rsvps - records a guest RSVP transactionally, enforces capacity and one email per event, triggers confirmation email with self-service link. GET /public/rsvps/{token} - loads a guest's own RSVP via unguessable token for self-service. PATCH /public/rsvps/{token} - guest updates their own name without creating a duplicate or changing the count. POST /public/rsvps/{token}/cancel - guest cancels their RSVP, frees a place and erases their stored personal data.

### ARCH-DEPLOY-NODES · approved · source: architecture:deployment_nodes

Four deployment nodes on AWS: static SPA hosting, a containerised API, a managed database, and an external email SaaS.

Angular SPA: static web hosting (S3 + CloudFront), prebuilt static bundle. FastAPI API: containerised API (ECS Fargate behind ALB), Python 3.12 / Uvicorn, FastAPI 0.115. PostgreSQL: Amazon RDS for PostgreSQL 16. SendGrid: SendGrid transactional email (SaaS), external API over HTTPS.

### ARCH-TECH-FRONTEND · approved · source: architecture:technology_decisions:frontend

Frontend technology chosen: Angular 22, over React or Vue alternatives.

Delivers the responsive organiser and public pages as an SPA on its own origin, reading the API base URL from an injected environment value and sending the opaque session token as an Authorization: Bearer header.

### ARCH-TECH-BACKEND · approved · source: architecture:technology_decisions:backend

Backend technology chosen: FastAPI 0.115, over Flask or Django alternatives.

Hosts all the server-side rules -- capacity enforcement, duplicate-email rejection, token issuance and email triggering -- as clear typed endpoints with Pydantic validation at low operational weight.

### ARCH-TECH-DB · approved · source: architecture:technology_decisions:database

Database technology chosen: PostgreSQL 16, over MySQL or SQLite alternatives.

A partial unique index on (event_id, guest_email) enforces one RSVP per email per event, and row locking inside a transaction serialises concurrent final-place RSVPs so capacity is never exceeded.

### ARCH-TECH-CLOUD · approved · source: architecture:technology_decisions:cloud

Cloud provider chosen: AWS, over GCP or Azure alternatives.

Serves the SPA via CloudFront for worldwide reach, runs the API on Fargate behind an ALB, and hosts PostgreSQL on RDS with encryption at rest and automated backups.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| spa | Angular SPA | Angular 22 | Organiser dashboard, auth screens, event management, public RSVP pages, guest self-service pages, privacy notice, CSV download trigger. Responsive layout for mobile and desktop. | api |
| api | FastAPI Backend | FastAPI 0.115 | All business rules: registration/verification, opaque session auth, event CRUD scoped to owner, public RSVP with capacity and duplicate-email enforcement, guest self-service via token, guest list/CSV export, guest removal, data erasure, triggering emails. | db, email |
| db | PostgreSQL Database | PostgreSQL 16 | Persist organisers, sessions, email tokens, events and RSVPs; enforce unique email-per-event and capacity via transactions and unique constraints. | — |
| email | SendGrid Email Service | SendGrid | Deliver transactional email globally: RSVP confirmation with self-service link, email verification, password reset, and event cancellation notices. | — |

```mermaid
graph TD
  c_spa["Angular SPA"]
  c_api["FastAPI Backend"]
  c_db["PostgreSQL Database"]
  c_email["SendGrid Email Service"]
  c_spa --> c_api
  c_api --> c_db
  c_api --> c_email
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Public RSVP with capacity and duplicate guard

Guest submits name and email on a public event link. The API validates input, opens a transaction, locks/reads confirmed count against max_guests, checks no confirmed RSVP exists for that email in this event, inserts the RSVP, commits, then sends a confirmation email with an unguessable self-service token link. Concurrent final-place attempts are serialised by the row lock plus the unique (event_id, email) index so only one is recorded.

- **Components:** spa, api, db, email
- **Modules:** routers/public_rsvp.py, services/rsvp_service.py, repositories/rsvp_repo.py, services/email_service.py
- **Key functions:** create_rsvp(event_slug, name, email), assert_capacity_available(event_id), assert_email_not_used(event_id, email), send_confirmation_email(rsvp)

```mermaid
sequenceDiagram
  participant G as Guest
  participant S as SPA
  participant A as API
  participant D as PostgreSQL
  participant E as SendGrid
  G->>S: Enter name and email
  S->>A: POST /public/events/{slug}/rsvps
  A->>D: BEGIN and lock event row
  A->>D: Count confirmed RSVPs vs max_guests
  alt Full
    A-->>S: 409 event is full
  else Space
    A->>D: INSERT rsvp with unique email per event
    alt Duplicate email
      A-->>S: 409 email already responded
    else Inserted
      A->>D: COMMIT
      A->>E: Send confirmation with token link
      A-->>S: 201 confirmed
    end
  end
```

### Organiser sign-in with opaque session token

Organiser posts email and password. The API verifies the account is verified and active, checks the hashed password, creates a session row with an opaque token and inactivity expiry, and returns the token in the response body. The SPA stores it and sends Authorization: Bearer on subsequent calls; sign-out, expiry, or deactivation revokes it server-side.

- **Components:** spa, api, db
- **Modules:** routers/auth.py, services/auth_service.py, repositories/session_repo.py, security/password.py
- **Key functions:** login(email, password), verify_password(password, hash), create_session(organiser_id), revoke_session(token), get_current_organiser(token)

```mermaid
sequenceDiagram
  participant O as Organiser
  participant S as SPA
  participant A as API
  participant D as PostgreSQL
  O->>S: Submit email and password
  S->>A: POST /auth/login
  A->>D: Load organiser by email
  A->>A: Verify hash, verified and active
  alt Invalid
    A-->>S: 401 generic failure
  else Valid
    A->>D: INSERT session with opaque token and expiry
    A-->>S: 200 token in body
    S->>S: Store token for Bearer header
  end
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Angular SPA | Static web hosting (S3 + CloudFront) | Prebuilt static bundle | CDN-delivered, global edge | dev |
| FastAPI API | Containerised API (ECS Fargate behind ALB) | Python 3.12 / Uvicorn, FastAPI 0.115 | 1-2 tasks, modest load | dev |
| PostgreSQL | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single instance with automated backups | dev |
| SendGrid | SendGrid transactional email (SaaS) | External API over HTTPS | Managed by provider | dev |

| Source | Target | Protocol |
|---|---|---|
| Angular SPA | FastAPI API | HTTPS |
| FastAPI API | PostgreSQL | TLS/PostgreSQL |
| FastAPI API | SendGrid | HTTPS |

```mermaid
graph LR
  n_Angular_SPA["Angular SPA<br/>Static web hosting (S3 + CloudFront)"]
  n_FastAPI_API["FastAPI API<br/>Containerised API (ECS Fargate behind ALB)"]
  n_PostgreSQL["PostgreSQL<br/>Amazon RDS for PostgreSQL 16"]
  n_SendGrid["SendGrid<br/>SendGrid transactional email (SaaS)"]
  n_Angular_SPA -->|"HTTPS"| n_FastAPI_API
  n_FastAPI_API -->|"TLS/PostgreSQL"| n_PostgreSQL
  n_FastAPI_API -->|"HTTPS"| n_SendGrid
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | Angular 22 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
