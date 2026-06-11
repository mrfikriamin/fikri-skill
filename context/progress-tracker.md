# Progress Tracker

<!-- Updated: 2026-06-10 -->
<!-- Source: /architect, /review, /recover -->

This file tracks feature progress across sessions. It answers "where are we, what is done, and what is left?"

## Purpose

Sessions end. Context is lost. This file is the continuity layer between sessions. It lets any new session pick up exactly where the last one left off without asking the developer to re-explain everything.

## Current Status

<!-- Update this section at the end of every session -->

**Current feature:** [Feature Name]
**Status:** [Planning / In Progress / In Review / Complete / Blocked]
**Started:** [Date]
**Last updated:** [Date]

## Implementation Steps

| Step | Description | Status | Notes |
| ---- | ----------- | ------ | ----- |
| 1 | [Step from build-plan.md] | [Not started / In progress / Done] | |
| 2 | | | |
| 3 | | | |
| 4 | | | |
| 5 | | | |

## Issues Found

<!-- Issues discovered during /review or /recover -->

| Issue | Severity | Status | Notes |
| ----- | -------- | ------ | ----- |
| | | [Open / Fixed / Deferred] | |

## Session Log

<!-- Brief log of what happened in each session -->

### Session [Date]

- **What was done:** [Brief summary]
- **What is left:** [What the next session needs to pick up]
- **Blockers:** [Anything blocking progress]
- **Decisions made:** [Any decisions that affect the plan]

---

### Session [Date]

- **What was done:** [Brief summary]
- **What is left:** [What the next session needs to pick up]
- **Blockers:** [Anything blocking progress]
- **Decisions made:** [Any decisions that affect the plan]

---

## Feature History

<!-- Completed features for reference -->

### [Feature Name] — Completed [Date]

- **Sessions used:** [Number]
- **Issues found during review:** [Number]
- **Notes:** [Anything worth remembering about this feature]

---

## How to Use This File

1. **Start of session:** Read this file to understand where the project stands. Check the current status, implementation steps, and any open issues.

2. **During implementation:** Update the implementation steps as work progresses. Mark steps done when complete.

3. **After review** (`/review`): Add any issues found to the Issues Found table. Update status accordingly.

4. **After recovery** (`/recover`): If a session was reset, log what happened in the session log and update the status. Include the reset note summary.

5. **End of session:** Fill in the session log entry. This is the handoff to the next session.

## Rules

- Update this file at the end of every session — no exceptions
- Be honest about status — "blocked" is more useful than "in progress" when something is stuck
- Session logs should be brief but specific enough for the next session to continue
- When a feature is complete, move it to Feature History and clear the current status
