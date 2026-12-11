# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organiser account and authentication: registration, email verification, sign-in/out, and password reset, with hashed passwords.

Organisers create and access their own accounts using email and password, with email verification on sign-up and password reset by email. Passwords are stored hashed. Sign-in security is expressed as checkable outcomes: sessions expire, signing out ends the session, and deactivating an account ends its sessions. Assumption: the product is free; no payments, billing, or paid plans in registration.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Event creation, viewing, editing, cancellation, and deletion, scoped to each organiser's own events.

Organisers create events with a name, date, place, and maximum number of guests, and manage only their own events. Editing and cancellation/deletion are included. Changes to maximum guests must respect the current number of confirmed RSVPs.

**Related:** US-005, US-006, US-007, US-008, US-009

### EPIC-003 · approved · source: planning:EPIC-003

Public, login-free guest RSVP with capacity enforcement, duplicate protection, and a hidden guest list.

Guests, without logging in, open a public per-event link and RSVP with their name and email. The server enforces capacity and rejects duplicate emails for the same event. The public page shows event details and remaining capacity but never reveals the existing guest list. A privacy notice is shown at the point of RSVP.

**Related:** US-010, US-011, US-012, US-013, US-014

### EPIC-004 · approved · source: planning:EPIC-004

Confirmation emails to guests after RSVP, sent via a transactional provider.

Each successful RSVP triggers a confirmation email to the guest that includes a self-service link. Emails are sent through a transactional email provider that requires an API key credential, held as a placeholder such as <email-provider-api-key>.

**Related:** US-015

### EPIC-005 · approved · source: planning:EPIC-005

Guests self-manage their RSVP (change or cancel) via an unguessable token link.

Guests manage their own RSVP through an unguessable token link in their confirmation email rather than by logging in. They can change their details or cancel, and a cancellation frees a place toward the maximum.

**Related:** US-016, US-017

### EPIC-006 · approved · source: planning:EPIC-006

Organiser guest-list viewing, CSV export, and guest removal.

Organisers can view each event's guest list and count, export the list as CSV, and remove a guest, which erases that guest's record and frees a place. Broadcast or bulk messaging to guests is out of scope for this version.

**Related:** US-018, US-019, US-020

### EPIC-007 · approved · source: planning:EPIC-007

Privacy and data protection: notice at RSVP and erasure of guest data on cancellation/removal/event deletion.

Guest personal data (name, email) is handled at a GDPR-level default given the global audience: a privacy notice at the point of RSVP, and erasure of a guest's data when the guest self-cancels, the organiser removes them, or the event is cancelled or deleted. All data is persisted server-side.

**Related:** US-021

### EPIC-008 · approved · source: planning:EPIC-008

A free, responsive web product with no native app and no payments.

The product is delivered as a responsive web application that works in mobile and desktop browsers, with no native mobile app. It is free to use. Assumptions: scale is modest (low hundreds of organisers and events, tens-to-low-hundreds of guests per event) with no real-time needs.

**Related:** US-022, US-023
<!-- sdlc:auto:end narrative -->
