# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Organiser authentication foundation: registration, email verification, login/logout, and password reset.

Capacity: 20 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Register an organiser account | 5 | backend-agent | — |
| US-002 | Story | Verify email address on sign-up | 3 | backend-agent | US-001 |
| US-003 | Story | Sign in and sign out | 5 | backend-agent | US-002 |
| US-004 | Story | Reset a forgotten password | 5 | backend-agent | US-001 |

## Sprint 2: Sprint 2

Core event management and public RSVP capability: create/edit events, dashboard, and guest RSVP submission with capacity enforcement.

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-005 | Story | Create an event | 3 | backend-agent | US-003 |
| US-006 | Story | View my own events on a dashboard | 3 | frontend-agent | US-005 |
| US-007 | Story | Edit an event | 3 | backend-agent | US-005 |
| US-010 | Story | RSVP to an event via its public link | 5 | backend-agent | US-005 |
| US-011 | Story | Enforce event capacity | 5 | backend-agent | US-010 |

## Sprint 3: Sprint 3

RSVP integrity, confirmation emails, guest-list viewing, delete, and event cancellation groundwork.

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-009 | Story | Delete an event | 3 | backend-agent | US-007 |
| US-012 | Story | Reject duplicate RSVPs within an event | 3 | backend-agent | US-010 |
| US-013 | Story | Show event details and remaining capacity without the guest list | 3 | frontend-agent | US-010 |
| US-014 | Story | Show a privacy notice at the point of RSVP | 1 | frontend-agent | US-010 |
| US-015 | Story | Send an RSVP confirmation email | 3 | integration-agent | US-010 |
| US-016 | Story | Cancel my RSVP via the self-service link | 3 | backend-agent | US-015 |
| US-018 | Story | View an event's guest list and count | 3 | backend-agent | US-010 |
| US-023 | Story | Use the product without any payment | 1 | frontend-agent | — |

## Sprint 4: Sprint 4

Guest self-service completion, guest list management (export/remove), data erasure guarantees, and responsive/no-payment polish.

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-008 | Story | Cancel an event and notify guests | 8 | backend-agent | US-007, US-015 |
| ↳ US-008-T1 | Task | Implement event cancellation endpoint | — | backend-agent | — |
| ↳ US-008-T2 | Task | Erase guest data for the cancelled event | — | backend-agent | — |
| ↳ US-008-T3 | Task | Dispatch cancellation emails to affected guests | — | integration-agent | — |
| ↳ US-008-T4 | Task | Update public event page for cancelled state | — | frontend-agent | — |
| US-017 | Story | Change my RSVP details via the self-service link | 2 | backend-agent | US-016 |
| US-019 | Story | Export the guest list as CSV | 2 | backend-agent | US-018 |
| US-020 | Story | Remove a guest from an event | 3 | backend-agent | US-018 |
| US-021 | Story | Erase guest data when an RSVP ends | 2 | qa-agent | US-016, US-020, US-008 |
| US-022 | Story | Use the app on any device in a browser | 3 | frontend-agent | — |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
