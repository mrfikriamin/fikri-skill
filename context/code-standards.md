# Code Standards

<!-- Updated: 2026-06-10 -->
<!-- Source: /architect, /review, /recover -->

This file defines the coding conventions for this project. Every file written must follow these standards. Inconsistency here compounds across the codebase.

## Purpose

Code standards are not about personal preference. They are about predictability. When every file follows the same patterns, reading and modifying code becomes faster and safer.

This file is checked during `/review` Layer 2 — System Integrity. Any deviation is flagged as Important severity.

## Naming Conventions

### Define your conventions below

| Element | Convention | Example |
| ------- | ---------- | ------- |
| Components | PascalCase | `UserProfile.tsx` |
| Utility functions | camelCase | `formatDate()` |
| Constants | SCREAMING_SNAKE_CASE | `MAX_RETRY_COUNT` |
| CSS classes | Follow design token naming | `bg-surface-primary` |
| Environment variables | SCREAMING_SNAKE_CASE with prefix | `APP_DATABASE_URL` |
| Types / Interfaces | PascalCase, prefix with `I` only if preferred | `UserData`, `IRepository` |
| Files (components) | PascalCase | `Button.tsx` |
| Files (utilities) | kebab-case | `date-helpers.ts` |
| Directories | kebab-case | `user-profile/` |

## File Organization

### Define your structure below

```
src/
├── components/       # Reusable UI components
├── pages/            # Route-level page components
├── services/         # Business logic and API calls
├── data/             # Data access layer
├── utils/            # Shared utility functions
├── types/            # Shared TypeScript types and interfaces
├── hooks/            # Custom React hooks (if applicable)
└── styles/           # Global styles and design tokens
```

## TypeScript Standards

- **Strict mode:** Enabled
- **No `any`:** Use `unknown` and narrow, or define a proper type
- **Explicit return types:** Required for exported functions
- **No non-null assertions:** Use proper null checks
- **Import order:** Built-in → External → Internal → Types

## Error Handling

- **Never swallow errors silently:** Every catch block must either handle, log, or rethrow
- **Use the project's error type:** Do not create ad-hoc error shapes
- **User-facing errors:** Display through the project's notification/error system, not `alert()`
- **API errors:** Map to consistent error response shapes

## Import and Dependency Rules

- **No circular dependencies:** If two modules import each other, extract the shared piece
- **Barrel exports:** Use `index.ts` files for clean imports, but do not re-export everything blindly
- **Relative imports:** Use relative paths within a module, alias paths for cross-module imports
- **No unused imports:** Lint and remove before committing

## Code Style

- **Indentation:** 2 spaces (define if different)
- **Quotes:** Single quotes (define if different)
- **Semicolons:** Required (define if different)
- **Trailing commas:** Required (define if different)
- **Max line length:** Define preferred limit
- **Component structure:** Imports → Types → Component → Exports

## How to Use This File

1. **When planning** (`/architect`): Confirm the feature will follow these standards. Note any new patterns that need establishing.

2. **When building:** Follow these standards by default. If the project has no convention for something you need, establish one here first.

3. **When reviewing** (`/review`): Check Layer 2 — flag any deviation from these standards.

4. **When recovering** (`/recover`): If the code has drifted into inconsistent patterns across a feature, it may be Failure Mode 2 (session gone wrong) — the context is polluted.

## Rules

- Standards are established once and followed everywhere
- If a standard needs changing, update this file first — then update the codebase
- Do not introduce a new pattern without documenting it here
