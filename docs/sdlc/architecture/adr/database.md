<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because A partial unique index on (event_id, guest_email) enforces one RSVP per email per event, and row locking inside a transaction serialises concurrent final-place RSVPs so capacity is never exceeded.

## Consequences

Relational guarantees fit the simple related tables exactly; no need for a second datastore or search service at this scale.
<!-- sdlc:auto:end adr -->