<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- GCP
- Azure

## Decision Outcome

Chosen option: AWS, because Serves the SPA via CloudFront for worldwide reach, runs the API on Fargate behind an ALB, and hosts PostgreSQL on RDS with encryption at rest and automated backups.

## Consequences

Comfortably covers the modest scale with room to grow; managed services reduce operational burden for a lightweight product.
<!-- sdlc:auto:end adr -->