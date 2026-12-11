<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- FastAPI 0.115
- Flask
- Django

## Decision Outcome

Chosen option: FastAPI 0.115, because Hosts all the server-side rules — capacity enforcement, duplicate-email rejection, token issuance and email triggering — as clear typed endpoints with Pydantic validation at low operational weight.

## Consequences

Lean and fast for this modest scale; business-critical invariants are enforced in the database layer rather than the framework.
<!-- sdlc:auto:end adr -->