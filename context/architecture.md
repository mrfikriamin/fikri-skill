# Architecture

<!-- Updated: 2026-06-10 -->
<!-- Source: /architect, /review, /recover -->

This file defines the architectural boundaries of the project. Every feature must respect these boundaries. Violations compound into systemic problems.

## Purpose

Architecture is not about folder structure alone. It is about ownership — which part of the system owns which responsibility, and what must never cross those lines.

This file is the source of truth for boundary decisions. When `/review` runs, it checks against this file. When `/architect` plans a feature, it maps the feature onto these boundaries.

## Boundary Definitions

### Define your boundaries below

Replace these placeholders with actual project boundaries once the stack is chosen.

---

#### Boundary: UI Layer

- **Owns:** Component rendering, user interaction, visual state
- **Does not own:** Data fetching logic, business logic, direct API calls, direct database access
- **Allowed dependencies:** Design tokens, UI utilities, shared types
- **Forbidden dependencies:** API client internals, database models, server-only modules

---

#### Boundary: API / Server Layer

- **Owns:** Route handling, request validation, response formatting
- **Does not own:** UI rendering, direct database queries (use a service layer)
- **Allowed dependencies:** Service layer, shared types, middleware
- **Forbidden dependencies:** UI components, client-side state

---

#### Boundary: Service / Business Logic Layer

- **Owns:** Business rules, data transformation, orchestration between data sources
- **Does not own:** HTTP handling, UI rendering
- **Allowed dependencies:** Data layer, shared types, external service clients
- **Forbidden dependencies:** UI components, HTTP request/response objects

---

#### Boundary: Data Layer

- **Owns:** Database queries, data access patterns, schema definitions
- **Does not own:** Business logic, HTTP handling
- **Allowed dependencies:** Database client, ORM, schema types
- **Forbidden dependencies:** Business logic, API routes, UI components

---

## How to Use This File

1. **When planning** (`/architect`): Map the feature onto these boundaries. Identify which boundaries are involved and confirm the feature respects ownership rules.

2. **When reviewing** (`/review`): Check Layer 2 — System Integrity. Flag any code that violates the boundaries defined here.

3. **When recovering** (`/recover`): Boundary violations are a sign of Failure Mode 3 (foundation is wrong). If the approach violates architecture, a rethink is needed — not a patch.

## Rules

- If a boundary is unclear, clarify it in this file before building
- If a feature does not fit existing boundaries, discuss whether the boundaries need expanding or the feature needs rethinking
- Boundary violations found during review are Critical severity — fix before moving on
