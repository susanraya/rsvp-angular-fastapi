# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Angular SPA | Static web hosting (S3 + CloudFront) | Prebuilt static bundle | CDN-delivered, global edge | dev |
| FastAPI API | Containerised API (ECS Fargate behind ALB) | Python 3.12 / Uvicorn, FastAPI 0.115 | 1-2 tasks, modest load | dev |
| PostgreSQL | Amazon RDS for PostgreSQL 16 | PostgreSQL 16 | Single instance with automated backups | dev |
| SendGrid | SendGrid transactional email (SaaS) | External API over HTTPS | Managed by provider | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://pe67f48ed4718.dshared.amplifyapp.local

**Backend URL:** https://e67f48ed4718.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_e67f48ed4718

**Version:** 827de881416b

**Commit:** `827de88`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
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
<!-- sdlc:auto:end topology -->
