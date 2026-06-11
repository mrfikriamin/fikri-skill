# Build Plan

<!-- Updated: 2026-06-10 -->
<!-- Source: /architect, /review -->

This file holds the current feature's implementation plan. It is produced by `/architect` and consumed by `/review` as the benchmark for correctness.

## Purpose

A feature built without a plan cannot be verified against one. This file is the contract between planning and implementation. When `/review` runs, it compares what was built against what is written here.

## Current Feature

<!-- Replace with the current feature plan from /architect -->

### What we are building

[One clear paragraph describing exactly what will be built]

### Language we agreed on

- [Term]: [agreed definition]
- [Term]: [agreed definition]

### Decisions made

- [Decision]: [what was decided and the reasoning]
- [Decision]: [what was decided and the reasoning]

### Assumptions

- [Anything assumed that was not explicitly confirmed]

### How to build it

1. [Step 1 — ordered implementation steps]
2. [Step 2]
3. [Step 3]

### Scope boundaries

- **In scope:** [What this feature includes]
- **Out of scope:** [What this feature explicitly does not include]
- **Deferred:** [What was discussed but deferred to a later iteration]

---

## Plan History

<!-- Previous feature plans are archived here for reference -->

### [Feature Name] — Completed [Date]

- [Brief summary of what was built]
- [Any deviations from the original plan and why]

---

## How to Use This File

1. **When planning** (`/architect`): The implementation plan from Step 5 is written here. This becomes the benchmark for review.

2. **When building:** Follow the plan in order. If the plan needs to change during implementation, update this file and note why.

3. **When reviewing** (`/review`): Layer 1 checks the built code against this plan. Missing items and unplanned additions are both flagged.

4. **When recovering** (`/recover`): If a session has gone wrong, compare what was attempted against this plan. The reset note should reference this file.

## Rules

- No implementation begins until this file has a confirmed plan
- If the plan changes during implementation, update this file — do not keep it in your head
- When a feature is complete, archive the plan in the history section before starting a new one
- The plan is the source of truth for scope disputes — not memory
