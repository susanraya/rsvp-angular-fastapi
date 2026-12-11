# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organisers register and access accounts with email/password, verify email on sign-up, and reset forgotten passwords. Passwords are hashed; sign-in security outcomes include session expiry, sign-out, and deactivation ending sessions.

Scope: registration, email verification, login/logout, password reset, hashed password storage, session expiry on inactivity, deactivation ends sessions. Assumption stated in input: the product is free -- no payments, billing, or paid plans are involved in registration.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Organisers create events (name, date, place, max guests) and manage only their own events, including editing, cancellation, and deletion.

Scope: event creation, dashboard scoped to the owning organiser, editing, cancellation with guest notification, and deletion. Explicit constraint: changes to maximum guests must respect the current number of confirmed RSVPs (cannot be set below the confirmed count).

**Related:** US-005, US-006, US-007, US-008, US-009

### EPIC-003 · approved · source: planning:EPIC-003

Guests RSVP via a public per-event link without logging in, using name and email. The server enforces capacity and rejects duplicate RSVPs for the same event, and the public page shows event details and remaining capacity without exposing the guest list.

Scope: public RSVP submission, server-side capacity enforcement (including concurrent-request handling), per-event duplicate-email rejection, public display of event details and remaining capacity without revealing existing guests, and a privacy notice shown at the point of RSVP.

**Related:** US-010, US-011, US-012, US-013, US-014

### EPIC-004 · approved · source: planning:EPIC-004

Each successful RSVP triggers a confirmation email to the guest, including a self-service link for managing the RSVP later.

Scope: confirmation email dispatch via a transactional email provider that requires an API key credential, held as a placeholder (e.g. <email-provider-api-key>). Assumption stated in input: without a valid provider API key, emails cannot be sent and the configuration gap must be surfaced.

**Related:** US-015

### EPIC-005 · approved · source: planning:EPIC-005

Guests manage their own RSVP via an unguessable token link from their confirmation email rather than logging in, and can cancel or change their details.

Scope: self-service cancellation (frees a place toward the event's maximum and erases guest data) and self-service update of RSVP details (updates the existing record without creating a duplicate or changing the total count).

**Related:** US-016, US-017

### EPIC-006 · approved · source: planning:EPIC-006

Organisers view each event's guest list and count, export the list as CSV, and remove individual guests, which erases that guest's record and frees a place.

Scope: guest list viewing with count, CSV export, and guest removal. Explicitly out of scope for this version: broadcast or bulk messaging to guests.

**Related:** US-018, US-019, US-020

### EPIC-007 · approved · source: planning:EPIC-007

Guest personal data (name, email) is handled at a GDPR-level default given the global audience, with a privacy notice at the point of RSVP and erasure of a guest's data on self-cancellation, organiser removal, or event cancellation/deletion.

Scope: data erasure guarantee triggered by guest self-cancel, organiser removal, or organiser cancelling/deleting the event; all data persisted server-side.

**Related:** US-021

### EPIC-008 · approved · source: planning:EPIC-008

The product is delivered as a responsive web application usable on mobile and desktop browsers, with no native mobile app, and is free to use with no payments.

Assumptions stated in input: scale is modest (low hundreds of organisers and events, tens-to-low-hundreds of guests per event) with no real-time needs; delivered as a responsive web app only, no native app; free product with no payments or paid plans.

**Related:** US-022, US-023

### SPRINT-1 · approved · source: plan:Sprint 1

Sprint 1 goal: build the organiser authentication foundation -- registration, email verification, login/logout, and password reset. Capacity 20 points.

Goal text explicitly names registration, email verification, login/logout, and password reset, which maps to EPIC-001 and its stories US-001 through US-004. The input does not provide an explicit sprint-to-item assignment table, so this mapping is inferred from the sprint goal wording and should be confirmed by a human.

**Related:** EPIC-001, US-001, US-002, US-003, US-004

### SPRINT-2 · approved · source: plan:Sprint 2

Sprint 2 goal: deliver core event management and public RSVP capability -- create/edit events, the organiser dashboard, and guest RSVP submission with capacity enforcement. Capacity 20 points.

Goal text maps to EPIC-002 stories US-005 (create), US-006 (dashboard), US-007 (edit), and EPIC-003 stories US-010 (RSVP submission) and US-011 (capacity enforcement). No explicit sprint-to-item assignment table was provided; mapping is inferred from the goal wording and should be confirmed by a human.

**Related:** EPIC-002, US-005, US-006, US-007, EPIC-003, US-010, US-011

### SPRINT-3 · approved · source: plan:Sprint 3

Sprint 3 goal: RSVP integrity, confirmation emails, guest-list viewing, event deletion, and event-cancellation groundwork. Capacity 20 points.

Goal text maps to US-012 (duplicate RSVP rejection, RSVP integrity), US-015 (confirmation emails), US-018 (guest list viewing), US-009 (delete), and US-008 (cancellation groundwork, with its tasks US-008-T1 through US-008-T4). No explicit sprint-to-item assignment table was provided; mapping is inferred from the goal wording and should be confirmed by a human.

**Related:** US-012, US-015, US-018, US-009, US-008

### SPRINT-4 · approved · source: plan:Sprint 4

Sprint 4 goal: complete guest self-service, guest-list management (export/remove), data-erasure guarantees, and responsive/no-payment polish. Capacity 20 points.

Goal text maps to US-016/US-017 (self-service), US-019/US-020 (export/remove), US-021 (data erasure), and US-022/US-023 (responsive, no-payment). No explicit sprint-to-item assignment table was provided; mapping is inferred from the goal wording and should be confirmed by a human.

**Related:** US-016, US-017, US-019, US-020, US-021, US-022, US-023
<!-- sdlc:auto:end narrative -->
