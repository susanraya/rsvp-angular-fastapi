# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-STACK · approved · source: requirements:stack

Technology stack approved by the product owner: FastAPI backend, PostgreSQL database, Angular frontend, hosted on AWS.

Backend: FastAPI 0.115 - lean fit for server-side rules (capacity enforcement, duplicate-email rejection, unguessable RSVP tokens, email triggers) at modest scale (low hundreds of organisers). Cloud: AWS - default platform, reachable/reliable worldwide for a global public audience, comfortably hosts the web app and PostgreSQL with room to grow. Database: PostgreSQL 16 - simple related tables (organisers, events, guest RSVPs); relational uniqueness and transactional guarantees reliably enforce one-RSVP-per-email-per-event and max-guest capacity even under simultaneous RSVPs. Frontend: Angular 22. Design must use exactly this stack, no substitutions.

### REQ-SERVICES · approved · source: requirements:services

SendGrid approved as the transactional email service, configured via the SENDGRID_API_KEY environment variable.

Email: SendGrid (SaaS), env var SENDGRID_API_KEY. Used for RSVP confirmation emails (carrying the guest's private cancel/change token link), password-reset emails, and event-cancellation notices, which must reliably land in inboxes globally - the purpose of a transactional email provider. Required API key: SENDGRID_API_KEY (value must be set as a deployment secret, never hard-coded, e.g. <SENDGRID_API_KEY>).

### REQ-SCOPE · approved · source: requirements:scope

Defines what this delivery lightweight build includes and explicitly excludes.

In scope: organiser registration/login with email+password; event creation/editing (name, date, place, max guests); organiser dashboard listing only their own events; public per-event RSVP page (name/email); capacity enforcement blocking RSVPs once full; duplicate-email rejection within the same event; organiser view of guest list and count; remaining-capacity display that keeps the guest list private from other guests; privacy notice at point of RSVP; organiser removal of a guest with record erasure; event cancellation and deletion by organiser; organiser passwords stored hashed; free product with no payments or paid plans. Out of scope: broadcast/bulk messaging to all confirmed guests from the organiser.

### REQ-FR-SIGNIN · approved · source: requirements:functional:sign-in-accounts

Organiser account lifecycle: registration, email verification, sign-in/out, and password reset.

- Register an organiser account: registers with email+password meeting stated rules; rejected with a clear reason if the email is already registered, a required field is blank, or the password is invalid; no duplicate account is created.
- Verify email before use: organiser receives a verification link and must open it to mark their email verified before relying on the account; if the link has expired, they are offered the option to send a fresh verification email.
- Sign in and sign out: a verified organiser signs in with email and password to reach the dashboard and signs out to end the session; incorrect details are refused with a generic message that does not reveal which field was wrong.
- Reset a forgotten password: organiser requests reset by email and sets a new password via the emailed link; once set, the old password no longer works; the on-screen message does not reveal whether the address is registered.

### REQ-FR-EVENTS · approved · source: requirements:functional:managing-events

Organisers create, view, edit, cancel, and delete their own events.

- Create an event: signed-in organiser creates an event with name, date, place, and a maximum guest count of at least one; owned by them with a unique public RSVP link; creation rejected with the specific problem shown when a field is blank or the maximum is below one.
- My events dashboard: dashboard lists only events the organiser owns, each with name, date, place, maximum guests, and current RSVP count; organisers with no events see an empty state inviting them to create their first event.
- Edit an event: organiser updates name, date, place, or maximum guests; changes show on the public page; maximum guests cannot be set below the current number of confirmed guests.
- Cancel an event: organiser cancels their event; public page no longer accepts RSVPs; every affected guest is sent a cancellation email; guest personal data for the event is then erased.
- Delete an event: organiser deletes an event, erasing the event and its stored guest records so it no longer appears on the dashboard; opening the former public link reports the event is no longer available.

### REQ-FR-RSVP · approved · source: requirements:functional:guest-rsvp

Public, login-free RSVP flow with capacity enforcement, duplicate protection, and privacy of the guest list.

- RSVP via the public link: guest opens an open, not-full event's public link and submits name and a valid email; RSVP is recorded, confirmation shown on screen, confirmation email sent; rejected with the specific problem shown if name is blank or email invalid.
- Enforce event capacity: server blocks any RSVP once the event has reached its maximum confirmed guests, rejecting with a message that the event is full and creating no record; when two guests attempt the final place simultaneously, only one is recorded and the other is rejected as full.
- Reject duplicate RSVPs: server rejects a second RSVP using an email already recorded for the same event so each guest appears only once per event; the same email can still RSVP to a different event.
- Show details and remaining places: public page shows event name, date, place, and number of remaining places, but never names or emails of other guests; when full, the page shows that no places remain.
- Privacy notice at RSVP: public RSVP form displays a privacy notice explaining what data is collected, why, and that it can be deleted, visible before the guest submits.

### REQ-FR-SELFSERVICE · approved · source: requirements:functional:rsvp-self-service

Guests manage their own RSVP via an unguessable self-service link instead of logging in.

- Cancel my RSVP via the link: guest uses the unguessable link from their confirmation email to cancel their RSVP, freeing a place toward the maximum and erasing their stored personal data for that RSVP; a link that is invalid, already used, or altered makes no change and reports that it is not valid.
- Change my RSVP details via the link: guest uses their self-service link to update the name on their existing RSVP without creating a duplicate entry or changing the total count.

### REQ-FR-GUESTLIST · approved · source: requirements:functional:guest-list

Organiser-facing guest list viewing, CSV export, and guest removal.

- View guest list and count: organiser opens an event's guest list to see each confirmed guest's name and email and the total confirmed count; an event with no RSVPs shows a count of zero and an empty-list message.
- Export guest list as CSV: organiser exports an event's guest list as a CSV file containing each confirmed guest's name and email, for use outside the app.
- Remove a guest: organiser removes a confirmed guest from their event, erasing that guest's record, decreasing the count, and freeing a place toward the maximum.

### REQ-FR-EMAILS · approved · source: requirements:functional:emails-notices

Confirmation emails and the need for a configured transactional email provider.

- Send an RSVP confirmation email: after a successful RSVP, a confirmation email is sent to the guest's supplied address, containing event details and an unguessable self-service link to change or cancel the RSVP.
- Email provider configuration: outbound emails are dispatched through the configured transactional email provider using its API key credential; when no valid provider key is set, emails cannot be sent and the configuration gap is surfaced rather than failing silently.

### REQ-FR-PLATFORM · approved · source: requirements:functional:platform-access

Responsive, free-to-use web app with no native mobile app and no payments.

- Use the app on any device: every organiser and public page works in mobile-sized and desktop-sized browsers, adapting so content and actions are usable without horizontal scrolling; delivered as a responsive web app with no native mobile app.
- Free to use: organisers and guests complete every action (registering, creating an event, RSVPing) without ever being asked for payment or billing details.

### NFR-001 · approved · source: requirements:NFR-001

Organiser passwords are never stored in readable form.

[security] Passwords are stored only as a hashed value when an account is created and whenever a password is reset, so a stored password cannot be read back.

### NFR-002 · approved · source: requirements:NFR-002

Sessions end on sign-out, inactivity expiry, and account deactivation.

[security] An organiser's signed-in session ends when they sign out, expires after a period of inactivity, and ends when the account is deactivated; in each case the organiser must sign in again to reach their dashboard.

### NFR-003 · approved · source: requirements:NFR-003

Sign-in and reset flows avoid revealing which accounts exist.

[security] A failed sign-in shows a generic message that does not reveal which field was wrong; the password-reset screen does not reveal whether an email address is registered.

### NFR-004 · approved · source: requirements:NFR-004

Verification and reset links are single-use and time-limited.

[security] Email verification and password-reset links stop working once they expire or have been used; the organiser is then prompted to request a new one.

### NFR-005 · approved · source: requirements:NFR-005

Guest self-service relies on an unguessable token rather than login.

[security] Guests manage their RSVP only through an unguessable token link in their confirmation email rather than a login; a token that is invalid, already used, or altered is rejected with no change made.

### NFR-006 · approved · source: requirements:NFR-006

Organisers are restricted to managing only events they own.

[security] Each organiser can view and manage only the events they own; any attempt to open or edit an event belonging to another organiser is refused.

### NFR-007 · approved · source: requirements:NFR-007

The public event page never reveals other guests' identities.

[privacy] The public event page shows event details and remaining capacity but never reveals the names or emails of guests who have already RSVP'd; only the organiser can see who has responded.

### NFR-008 · approved · source: requirements:NFR-008

Guest data handled to a GDPR-level default, with notice and erasure.

[compliance] Guest name and email are handled at a GDPR-level default: a privacy notice is shown at the point of RSVP, and a guest's stored personal data is erased when the guest self-cancels, the organiser removes them, or the organiser cancels or deletes the event; the erased guest then no longer appears in any view or export. This is traceability for a human to confirm, not legal advice.

### NFR-009 · approved · source: requirements:NFR-009

The app must be reachable and reliable for a global audience.

[availability] Because the guest audience is global with no single target region, the app must be reachable and reliable for organisers and guests worldwide.

### NFR-010 · approved · source: requirements:NFR-010

All outbound emails rely on a transactional email provider for global deliverability.

[availability] Confirmation, password-reset, verification, and event-cancellation emails are sent through a transactional email provider so they reliably reach recipients globally.

### NFR-011 · approved · source: requirements:NFR-011

The app targets modest scale with no real-time requirements.

[scalability] Supports only a modest scale with no real-time or high-throughput demands: target is low hundreds of organisers and events, with tens to low hundreds of guests per event.

### NFR-012 · approved · source: requirements:NFR-012

All pages are responsive across mobile and desktop browsers.

[compatibility] All organiser and public pages work in mobile-sized and desktop-sized browsers, with the layout adapting so content and actions are usable without horizontal scrolling; delivered as a responsive web app with no native mobile app.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Organiser registration and login with email and password, Event creation and editing (name, date, place, max guests), Organiser dashboard listing only their own events, Public per-event RSVP page (name and email), Capacity enforcement that blocks RSVPs once the event is full, Duplicate-email rejection within the same event, Organiser view of each event's guest list and count, Remaining-capacity display that keeps the guest list private from other guests, Privacy notice shown at the point of RSVP, Organiser removal of a guest, erasing the record, Event cancellation and deletion by the organiser, Organiser passwords stored hashed, Free product with no payments or paid plans

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | The real work here is server-side rules — enforcing capacity, rejecting a duplicate email per event, issuing and checking the unguessable RSVP tokens, and triggering emails. FastAPI is a lean, clear fit for these API endpoints at your modest scale (low hundreds of organisers) without the weight of a larger framework. |
| cloud | AWS | A global public audience means the app needs to be reachable and reliable worldwide; AWS is the platform's default and comfortably hosts a web app and PostgreSQL of this size, with room to add a managed database and backups as organiser numbers grow. |
| database | PostgreSQL | Everything you persist — organisers, events, guest RSVPs — is simple related tables, and two of your core rules (one RSVP per email per event, and not exceeding max guests) are exactly the uniqueness and transactional guarantees a relational database enforces reliably. PostgreSQL does this safely even if two guests RSVP at the same instant. |
| frontend | Angular | — |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Organiser Account & Authentication

Organisers create and access their own accounts using email and password, with email verification on sign-up and password reset by email. Passwords are stored hashed. Sign-in security is expressed as checkable outcomes: sessions expire, signing out ends the session, and deactivating an account ends its sessions. Assumption: the product is free; there are no payments, billing, or paid plans involved in registration.

### US-001: Register an organiser account

**Priority:** critical

> As a prospective organiser, I want to register with my email and a password, so that I can create and manage my own events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the registration page and not signed in | I submit a valid, unused email address and a password that meets the stated rules | an account is created, my password is stored only in hashed form, and I am told to check my email to verify my address |
| AC-002 | I am on the registration page | I submit an email address that already has an account | registration is rejected with a message that the email is already registered, and no duplicate account is created |
| AC-003 | I am on the registration page | I submit a password that does not meet the stated rules or leave a required field blank | registration is rejected and the specific problem is shown |

### US-002: Verify email address on sign-up

**Priority:** high

> As a newly registered organiser, I want to confirm my email address via a link, so that my account is verified before I rely on it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have just registered and received a verification email | I open the verification link | my email address is marked verified and I can sign in to use my account |
| AC-005 | I have an unverified account | I open the verification link after it has expired | verification is refused and I am offered the option to send a new verification email |

### US-003: Sign in and sign out

**Priority:** critical

> As a registered organiser, I want to sign in with my email and password and sign out when done, so that only I can access my events and I can end my session on shared devices.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I have a verified account | I sign in with my correct email and password | I am granted an authenticated session and taken to my dashboard |
| AC-007 | I am on the sign-in page | I submit an incorrect email or password | sign-in is refused with a generic failure message that does not reveal which field was wrong |
| AC-008 | I am signed in | I sign out | my session ends and I must sign in again to reach my dashboard |
| AC-009 | I have an authenticated session | the session reaches its expiry period of inactivity | the session is no longer valid and I must sign in again |

### US-004: Reset a forgotten password

**Priority:** high

> As a registered organiser, I want to reset my password by email, so that I can regain access if I forget my password.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | I am on the password-reset page | I submit the email address of an existing account | a password-reset link is sent to that address and the on-screen message does not reveal whether the address is registered |
| AC-011 | I have received a password-reset email | I open the link and set a new valid password | my password is updated, stored hashed, and I can sign in with the new password while the old one no longer works |
| AC-012 | I have received a password-reset email | I open the link after it has expired or been used | the reset is refused and I am prompted to request a new one |

## EPIC-002: Event Creation & Management

Organisers create events with a name, date, place, and maximum number of guests, and manage only their own events. Editing and cancellation/deletion are included. Changes to maximum guests must respect the current number of confirmed RSVPs.

### US-005: Create an event

**Priority:** critical

> As a signed-in organiser, I want to create an event with a name, date, place, and maximum number of guests, so that guests have an event to RSVP to.

| ID | Given | When | Then |
|---|---|---|---|
| AC-013 | I am signed in | I submit an event with a valid name, date, place, and a maximum guest count of at least one | the event is created, owned by me, and given a unique public RSVP link |
| AC-014 | I am creating an event | I leave a required field blank or enter a maximum guest count below one | creation is rejected and the specific problem is shown |

### US-006: View my own events on a dashboard

**Priority:** critical

> As a signed-in organiser, I want to see a dashboard listing only the events I own, so that I can manage my events without seeing anyone else's.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | I am signed in and own one or more events | I open my dashboard | I see a list of my events with their name, date, place, maximum guests, and current RSVP count, and no events belonging to other organisers |
| AC-016 | I am signed in and own no events | I open my dashboard | I see an empty state inviting me to create my first event |
| AC-017 | I am signed in | I attempt to open or edit an event that belongs to another organiser | access is refused |

### US-007: Edit an event

**Priority:** high

> As a signed-in organiser, I want to edit my event's name, date, place, and maximum guests, so that I can keep the details accurate.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I own an event | I update its name, date, place, or maximum guests with valid values | the changes are saved and reflected on the public event page |
| AC-019 | my event already has a number of confirmed RSVPs | I try to set the maximum guests below that confirmed count | the change is rejected with a message stating it cannot be lower than the current number of confirmed guests |

### US-008: Cancel an event and notify guests

**Priority:** high

> As a signed-in organiser, I want to cancel my event so affected guests are told, so that guests know the event is no longer happening.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I own an event with confirmed guests | I cancel the event and confirm | the event is marked cancelled, its public page no longer accepts RSVPs, and every affected guest is sent a cancellation email. Assumption: cancellation emails are sent via a transactional email provider that requires an API key credential |
| AC-021 | I have cancelled an event | the cancellation completes | guest personal data for that event is erased in line with the privacy requirement |

### US-009: Delete an event

**Priority:** medium

> As a signed-in organiser, I want to delete an event I no longer need, so that my dashboard stays uncluttered and stored guest data is removed.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | I own an event | I delete it and confirm | the event and its stored guest records are erased and it no longer appears on my dashboard |
| AC-023 | an event has been deleted | someone opens its former public RSVP link | the page reports the event is no longer available and no RSVP can be made |

## EPIC-003: Public Guest RSVP

Guests, without logging in, open a public per-event link and RSVP with their name and email. The server enforces capacity and rejects duplicate emails for the same event. The public page shows event details and remaining capacity but never reveals the existing guest list. A privacy notice is shown at the point of RSVP.

### US-010: RSVP to an event via its public link

**Priority:** critical

> As a guest, I want to RSVP by entering my name and email on the public event page, so that the organiser knows I am attending.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | I open the public link of an open event that is not full | I submit my name and a valid email that has not already RSVP'd to this event | my RSVP is recorded, I see a confirmation on screen, and a confirmation email is sent to me |
| AC-025 | I am on the public RSVP form | I leave the name blank or enter an invalid email | the RSVP is rejected and the specific problem is shown |

### US-011: Enforce event capacity

**Priority:** critical

> As a organiser, I want the server to block RSVPs once the event reaches its maximum guests, so that the event never exceeds the capacity I set.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | an event has reached its maximum number of confirmed guests | another guest tries to RSVP | the RSVP is rejected with a message that the event is full and no record is created |
| AC-027 | an event is one place below full | two guests attempt the final RSVP at the same time | the server records only one and rejects the other as full |

### US-012: Reject duplicate RSVPs within an event

**Priority:** high

> As a organiser, I want the server to reject a second RSVP using an email already used for the same event, so that each guest appears only once per event.

| ID | Given | When | Then |
|---|---|---|---|
| AC-028 | an email has already RSVP'd to an event | someone submits a new RSVP with that same email for that event | the RSVP is rejected with a message that this email has already responded, and no duplicate record is created |
| AC-029 | an email has RSVP'd to one event | the same email RSVPs to a different event | the second RSVP is accepted because uniqueness applies per event |

### US-013: Show event details and remaining capacity without the guest list

**Priority:** high

> As a guest, I want to see the event details and how many places remain, so that I know about the event without seeing who else has RSVP'd.

| ID | Given | When | Then |
|---|---|---|---|
| AC-030 | I open the public link of an open event | the page loads | I see the event name, date, place, and the number of remaining places, but not the names or emails of other guests |
| AC-031 | an event is full | I open its public link | the page shows that no places remain and does not reveal who has RSVP'd |

### US-014: Show a privacy notice at the point of RSVP

**Priority:** high

> As a guest, I want to see a privacy notice when I RSVP, so that I understand how my name and email will be used before I submit them.

| ID | Given | When | Then |
|---|---|---|---|
| AC-032 | I am on the public RSVP form | the form is displayed | a privacy notice explaining what data is collected, why, and that it can be deleted is visible before I submit. Assumption: GDPR-level privacy is applied by default given the global audience |

## EPIC-004: Confirmation & Notification Emails

Each successful RSVP triggers a confirmation email to the guest that includes a self-service link. Emails are sent through a transactional email provider that requires an API key credential, held as a placeholder such as <email-provider-api-key>.

### US-015: Send an RSVP confirmation email

**Priority:** high

> As a guest, I want to receive a confirmation email after I RSVP, so that I have a record of my RSVP and a way to manage it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-033 | I have successfully RSVP'd to an event | my RSVP is recorded | a confirmation email is sent to the address I supplied, containing the event details and an unguessable self-service link to change or cancel my RSVP |
| AC-034 | the transactional email provider is configured with a valid API key credential | an email needs to be sent | it is dispatched through that provider; Assumption: without a valid provider API key, emails cannot be sent and the configuration gap must be surfaced |

## EPIC-005: Guest RSVP Self-Service

Guests manage their own RSVP through an unguessable token link in their confirmation email rather than by logging in. They can change their details or cancel, and a cancellation frees a place toward the maximum.

### US-016: Cancel my RSVP via the self-service link

**Priority:** high

> As a guest, I want to cancel my RSVP using the link in my confirmation email, so that I free my place when I can no longer attend.

| ID | Given | When | Then |
|---|---|---|---|
| AC-035 | I have a valid self-service link for my RSVP | I open it and confirm cancellation | my RSVP is cancelled, a place is freed toward the event's maximum, and my stored personal data for that RSVP is erased |
| AC-036 | I have a self-service link | the token is invalid, already used, or altered | no change is made and the page reports that the link is not valid |

### US-017: Change my RSVP details via the self-service link

**Priority:** medium

> As a guest, I want to update my name on my RSVP using my self-service link, so that my details stay correct without creating a duplicate.

| ID | Given | When | Then |
|---|---|---|---|
| AC-037 | I have a valid self-service link for my RSVP | I update my name and save | my existing RSVP record is updated without changing the total count and without creating a new entry |

## EPIC-006: Guest List Viewing, Export & Removal

Organisers can view each event's guest list and count, export the list as CSV, and remove a guest, which erases that guest's record and frees a place. Broadcast or bulk messaging to guests is out of scope for this version.

### US-018: View an event's guest list and count

**Priority:** high

> As a signed-in organiser, I want to see who has RSVP'd to my event and how many, so that I know who is attending.

| ID | Given | When | Then |
|---|---|---|---|
| AC-038 | I own an event with confirmed guests | I open the event's guest list | I see each confirmed guest's name and email and the total confirmed count |
| AC-039 | I own an event with no RSVPs yet | I open its guest list | I see a count of zero and an empty-list message |

### US-019: Export the guest list as CSV

**Priority:** medium

> As a signed-in organiser, I want to export my event's guest list as a CSV file, so that I can use the list outside the app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-040 | I own an event with confirmed guests | I choose to export the guest list | I receive a CSV file containing each confirmed guest's name and email |

### US-020: Remove a guest from an event

**Priority:** medium

> As a signed-in organiser, I want to remove a guest from my event, so that I can correct the list and free a place.

| ID | Given | When | Then |
|---|---|---|---|
| AC-041 | I own an event with a confirmed guest | I remove that guest and confirm | the guest's record is erased, the count decreases, and a place is freed toward the maximum |

## EPIC-007: Privacy & Data Protection

Guest personal data (name, email) is handled at a GDPR-level default given the global audience: a privacy notice at the point of RSVP, and erasure of a guest's data when the guest self-cancels, the organiser removes them, or the event is cancelled or deleted. All data is persisted server-side.

### US-021: Erase guest data when an RSVP ends

**Priority:** high

> As a guest, I want my personal data to be deleted when my RSVP is cancelled or I am removed, so that my information is not kept longer than needed.

| ID | Given | When | Then |
|---|---|---|---|
| AC-042 | my RSVP exists for an event | I self-cancel, the organiser removes me, or the organiser cancels or deletes the event | my stored name and email for that RSVP are erased |
| AC-043 | an organiser exports or views a guest list after a guest's data has been erased | the list is produced | the erased guest no longer appears |

## EPIC-008: Platform & Product Model

The product is delivered as a responsive web application that works in mobile and desktop browsers, with no native mobile app. It is free to use. Assumptions: scale is modest (low hundreds of organisers and events, tens-to-low-hundreds of guests per event) with no real-time needs.

### US-022: Use the app on any device in a browser

**Priority:** medium

> As a organiser or guest, I want the pages to work on mobile and desktop browsers, so that I can use the app on whatever device I have.

| ID | Given | When | Then |
|---|---|---|---|
| AC-044 | I open any organiser or public page on a mobile-sized or desktop-sized browser | the page loads | the layout adapts so content and actions are usable without horizontal scrolling. Assumption: delivered as a responsive web app only; no native mobile app |

### US-023: Use the product without any payment

**Priority:** low

> As a organiser, I want to use all features without paying, so that I can run events at no cost.

| ID | Given | When | Then |
|---|---|---|---|
| AC-045 | I am using any organiser or guest feature | I complete an action such as registering, creating an event, or RSVPing | I am never asked for payment or billing details. Assumption: the product is free with no payments or paid plans |
<!-- sdlc:auto:end epics -->
