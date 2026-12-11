# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Register an organiser account | US-001 | 1 | POST /auth/register, api, db, email, email_tokens, organisers | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-002 | EPIC-001 | Verify email address on sign-up | US-002 | 1 | POST /auth/verify-email, POST /auth/verify-email/resend, api, db, email, email_tokens, organisers | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-003 | EPIC-001 | Sign in and sign out | US-003 | 1 | POST /auth/login, POST /auth/logout, api, db, organisers, sessions | — | — | not started | not run | 0 | No tests | 0/4 tested · 0/4 passing | — |
| US-004 | EPIC-001 | Reset a forgotten password | US-004 | 1 | POST /auth/password-reset/confirm, POST /auth/password-reset/request, api, db, email, email_tokens, organisers | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-005 | EPIC-002 | Create an event | US-005 | 2 | POST /events, api, db, events | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | View my own events on a dashboard | US-006 | 2 | GET /events, api, events, spa | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-007 | EPIC-002 | Edit an event | US-007 | 2 | PATCH /events/{id}, api, db, events, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-008 | EPIC-002 | Cancel an event and notify guests | US-008, US-008-T1, US-008-T2, US-008-T3, US-008-T4 | 4 | POST /events/{id}/cancel, api, db, email, events, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-009 | EPIC-002 | Delete an event | US-009 | 3 | DELETE /events/{id}, api, db, events, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-010 | EPIC-003 | RSVP to an event via its public link | US-010 | 2 | POST /public/events/{slug}/rsvps, api, db, events, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-011 | EPIC-003 | Enforce event capacity | US-011 | 2 | POST /public/events/{slug}/rsvps, api, db, events, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-003 | Reject duplicate RSVPs within an event | US-012 | 3 | POST /public/events/{slug}/rsvps, api, db, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-013 | EPIC-003 | Show event details and remaining capacity without the guest list | US-013 | 3 | GET /public/events/{slug}, api, events, rsvps, spa | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-014 | EPIC-003 | Show a privacy notice at the point of RSVP | US-014 | 3 | spa | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-015 | EPIC-004 | Send an RSVP confirmation email | US-015 | 3 | api, email, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-016 | EPIC-005 | Cancel my RSVP via the self-service link | US-016 | 3 | GET /public/rsvps/{token}, POST /public/rsvps/{token}/cancel, api, db, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-017 | EPIC-005 | Change my RSVP details via the self-service link | US-017 | 4 | PATCH /public/rsvps/{token}, api, db, rsvps | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-018 | EPIC-006 | View an event's guest list and count | US-018 | 3 | GET /events/{id}/rsvps, api, db, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-019 | EPIC-006 | Export the guest list as CSV | US-019 | 4 | GET /events/{id}/rsvps/export, api, rsvps | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-020 | EPIC-006 | Remove a guest from an event | US-020 | 4 | DELETE /events/{id}/rsvps/{rsvp_id}, api, db, events, rsvps | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-021 | EPIC-007 | Erase guest data when an RSVP ends | US-021 | 4 | DELETE /events/{id}/rsvps/{rsvp_id}, POST /events/{id}/cancel, POST /public/rsvps/{token}/cancel, api, db, rsvps | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-022 | EPIC-008 | Use the app on any device in a browser | US-022 | 4 | spa | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-023 | EPIC-008 | Use the product without any payment | US-023 | 3 | spa | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
<!-- sdlc:auto:end matrix -->
