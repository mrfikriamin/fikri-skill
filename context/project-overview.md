# Project Overview

<!-- Updated: 2026-06-10 -->
<!-- Source: /architect, /review, /recover -->

This file provides the high-level picture of what this project is, what it does, and how it is structured. Every session starts here.

## Purpose

Context is lost between sessions. This file gives any agent or developer enough orientation to work productively without asking basic questions. It answers the questions a senior engineer would ask on day one.

## What This Project Is

<!-- Replace the below with your project details -->

**Name:** [Project Name]

**Description:** [One paragraph describing what this project builds, who it is for, and what problem it solves.]

**Status:** [Early development / In progress / Production]

## Technology Stack

| Layer | Technology | Version |
| ----- | ---------- | ------- |
| Framework | [e.g., Next.js, React, Vue] | |
| Language | [e.g., TypeScript, Python] | |
| Styling | [e.g., Tailwind CSS, CSS Modules] | |
| Database | [e.g., PostgreSQL, MongoDB] | |
| ORM / Query | [e.g., Prisma, Drizzle] | |
| Auth | [e.g., NextAuth, Clerk] | |
| Deployment | [e.g., Vercel, AWS] | |
| Package manager | [e.g., npm, pnpm, bun] | |

## Project Structure

```
[project-root]/
├── [src/]                 # Application source
│   ├── [components/]      # UI components
│   ├── [pages/app/]       # Routes and pages
│   ├── [services/]        # Business logic
│   ├── [data/]            # Data access
│   ├── [utils/]           # Shared utilities
│   ├── [types/]           # Type definitions
│   └── [styles/]          # Global styles, tokens
├── [tests/]               # Test files
├── [public/]              # Static assets
├── context/               # Project context files
│   ├── project-overview.md
│   ├── architecture.md
│   ├── code-standards.md
│   ├── ui-tokens.md
│   ├── ui-rules.md
│   ├── ui-registry.md
│   ├── library-docs.md
│   ├── build-plan.md
│   └── progress-tracker.md
└── [config files]         # Package config, tooling config
```

## Key Decisions

<!-- Document architectural and technology decisions that shaped the project -->

| Decision | Choice | Reasoning |
| -------- | ------ | --------- |
| | | |
| | | |

## How to Run

| Command | Purpose |
| ------- | ------- |
| `[npm install]` | Install dependencies |
| `[npm run dev]` | Start development server |
| `[npm run build]` | Production build |
| `[npm run test]` | Run tests |
| `[npm run lint]` | Lint code |
| `[npm run typecheck]` | Type check |

## Context Files

This project uses 9 context files to maintain consistency across sessions:

| File | Purpose |
| ---- | ------- |
| `project-overview.md` | You are here. High-level orientation. |
| `architecture.md` | Layer boundaries and ownership rules. |
| `code-standards.md` | Naming, formatting, and coding conventions. |
| `ui-tokens.md` | Design token values (colors, spacing, typography). |
| `ui-rules.md` | UI construction rules and component patterns. |
| `ui-registry.md` | Captured patterns from every built component. |
| `library-docs.md` | Key library and framework reference notes. |
| `build-plan.md` | Current feature's implementation plan. |
| `progress-tracker.md` | Feature progress and session history. |

## How to Use This File

1. **Start of every session:** Read this file first. It orients you to the project.
2. **When planning** (`/architect`): Confirm the feature fits within this stack and structure.
3. **When recovering** (`/recover`): If a session went wrong, the reset note should reference this file for context.

## Rules

- Keep this file current — update it when the stack, structure, or key decisions change
- If a session discovers information that belongs here, add it
- This file is the entry point for all context — other files expand on specifics
