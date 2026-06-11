# fikri-skill — Agent Skills

A personal collection of agent skills for Claude Code, Codex, Cursor, OpenCode, and any agent supported by the [skills CLI](https://github.com/vercel-labs/skills). Each skill is a `SKILL.md` workflow following the [Agent Skills spec](https://github.com/agentskills/agentskills).

## Install

```bash
# install all skills
npx skills add mohdfikri/fikri-skill --all

# or browse and pick
npx skills add mohdfikri/fikri-skill --list
npx skills add mohdfikri/fikri-skill --skill architect
```

> Replace `mohdfikri` with the actual GitHub owner if this repo lives elsewhere.

## Skills

| Skill | What it does |
| --- | --- |
| `architect` | Think through a feature like a senior engineer before any code is written — align on language, surface the decisions that matter, produce a confirmed implementation plan. |
| `review` | After building a feature, verify it in three layers: matches the plan, respects the system architecture and design standards, and is production ready. Reports; never silently fixes. |
| `imprint` | Keep `ui-registry.md` in sync with the UI components that were actually built; audit mode detects drift. |
| `remember` | Save and restore session memory deliberately, with a safety check before writing and a clear restore format. |
| `recover` | Structured recovery when a session goes wrong — diagnose before touching code, identify the failure mode, fix the root cause. |
| `extend` | Extend the [Context Editor](../Context_editor) generator (new project type, desktop framework, stack option, or generated file) by working its canonical branch-point checklist and proving the change with its validation matrix. Project-specific. |

## Layout

```text
skills/<name>/SKILL.md   # one folder per skill — the layout `npx skills` expects
context/                 # example generated context pack (not a skill)
```

## Updating

```bash
npx skills check    # see if installed copies are behind this repo
npx skills update   # pull the latest
```
