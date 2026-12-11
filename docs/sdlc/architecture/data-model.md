# Data Model

<!-- sdlc:auto:start entities -->
### organisers

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| email | citext | False | — | False |
| password_hash | varchar(255) | False | — | False |
| email_verified | boolean | False | — | False |
| is_active | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| token | varchar(64) | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| expires_at | timestamptz | False | — | False |
| created_at | timestamptz | False | — | False |

### email_tokens

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| token | varchar(64) | False | — | False |
| purpose | varchar(20) | False | — | False |
| expires_at | timestamptz | False | — | False |
| used_at | timestamptz | False | — | True |

### events

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| name | varchar(200) | False | — | False |
| event_date | date | False | — | False |
| place | varchar(300) | False | — | False |
| max_guests | integer | False | — | False |
| public_slug | varchar(32) | False | — | False |
| status | varchar(16) | False | — | False |
| created_at | timestamptz | False | — | False |

### rsvps

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| event_id | uuid | False | events.id | False |
| guest_name | varchar(200) | False | — | False |
| guest_email | citext | False | — | False |
| status | varchar(16) | False | — | False |
| self_service_token | varchar(64) | False | — | False |
| created_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| organisers | sessions | one-to-many |
| organisers | email_tokens | one-to-many |
| organisers | events | one-to-many |
| events | rsvps | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  organisers {
    uuid id PK
    citext email
    varchar_255_ password_hash
    boolean email_verified
    boolean is_active
    timestamptz created_at
  }
  sessions {
    varchar_64_ token PK
    uuid organiser_id FK
    timestamptz expires_at
    timestamptz created_at
  }
  email_tokens {
    uuid id PK
    uuid organiser_id FK
    varchar_64_ token
    varchar_20_ purpose
    timestamptz expires_at
    timestamptz used_at
  }
  events {
    uuid id PK
    uuid organiser_id FK
    varchar_200_ name
    date event_date
    varchar_300_ place
    integer max_guests
    varchar_32_ public_slug
    varchar_16_ status
    timestamptz created_at
  }
  rsvps {
    uuid id PK
    uuid event_id FK
    varchar_200_ guest_name
    citext guest_email
    varchar_16_ status
    varchar_64_ self_service_token
    timestamptz created_at
  }
  organisers ||--o{ sessions : "one-to-many"
  organisers ||--o{ email_tokens : "one-to-many"
  organisers ||--o{ events : "one-to-many"
  events ||--o{ rsvps : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
