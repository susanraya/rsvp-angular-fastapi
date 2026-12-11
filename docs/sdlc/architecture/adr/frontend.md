<!-- sdlc:auto:start adr -->
# ADR-0001: Use Angular 22 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- Angular 22
- React
- Vue

## Decision Outcome

Chosen option: Angular 22, because Delivers the responsive organiser and public pages as an SPA on its own origin, reading the API base URL from an injected environment value and sending the opaque session token as an Authorization: Bearer header.

## Consequences

Angular's batteries-included tooling adds structure well-suited to forms-heavy dashboards; it is heavier than a minimal SPA but this app has clear, bounded screens.
<!-- sdlc:auto:end adr -->