# Library Docs

<!-- Updated: 2026-06-10 -->
<!-- Source: /architect, /review, /recover -->

This file captures key reference information for the libraries and frameworks used in this project. Not comprehensive documentation — focused notes on patterns, gotchas, and decisions that matter during implementation.

## Purpose

AI agents sometimes misunderstand library APIs or use outdated patterns. This file captures the correct usage as discovered during building, so every session benefits from past learning.

When `/review` catches a wrong API usage or `/recover` identifies a foundation-level misunderstanding, the correct pattern gets documented here.

## Framework

### [Framework Name — e.g., Next.js]

<!-- Replace with your framework details -->

| Detail | Value |
| ------ | ----- |
| Version | |
| App Router / Pages Router | |
| Rendering strategy | |

**Key patterns:**

- [Pattern 1 — e.g., Server components by default, client components with "use client"]
- [Pattern 2 — e.g., Data fetching in server components, not useEffect]
- [Pattern 3]

**Known gotchas:**

- [Gotcha 1]
- [Gotcha 2]

---

## Styling

### [Styling Solution — e.g., Tailwind CSS]

| Detail | Value |
| ------ | ----- |
| Version | |
| Config approach | |

**Key patterns:**

- [Pattern 1 — e.g., Use design tokens as custom theme values]
- [Pattern 2 — e.g., Compose with @apply in component CSS, not inline]
- [Pattern 3]

**Known gotchas:**

- [Gotcha 1]

---

## Database / ORM

### [ORM Name — e.g., Prisma]

| Detail | Value |
| ------ | ----- |
| Version | |
| Database | |

**Key patterns:**

- [Pattern 1 — e.g., Use transactions for multi-table writes]
- [Pattern 2 — e.g., Define relations explicitly in schema]

**Known gotchas:**

- [Gotcha 1]

---

## Authentication

### [Auth Solution — e.g., NextAuth]

| Detail | Value |
| ------ | ----- |
| Version | |
| Strategy | |

**Key patterns:**

- [Pattern 1]
- [Pattern 2]

---

## Additional Libraries

### [Library Name]

| Detail | Value |
| ------ | ----- |
| Version | |
| Purpose | |

**Key patterns:**

- [Pattern 1]

**Known gotchas:**

- [Gotcha 1]

---

## How to Use This File

1. **When planning** (`/architect`): Reference this file to confirm correct library patterns for the feature. If the feature uses a library not yet documented here, research the correct patterns and add them.

2. **When building:** Follow the patterns documented here. If you are unsure about a library API, check here first.

3. **When reviewing** (`/review`): Flag any usage that contradicts the patterns documented here.

4. **When recovering** (`/recover`): Failure Mode 3 often involves a wrong assumption about a library API. Document the correct understanding here after recovering.

## Rules

- Document every library that affects implementation decisions
- Focus on patterns and gotchas — not comprehensive API documentation
- Update when a wrong pattern is discovered during review or recovery
- Include version numbers so outdated patterns can be identified
