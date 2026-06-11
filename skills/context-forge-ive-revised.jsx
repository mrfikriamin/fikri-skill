import { useState, useEffect, useRef } from "react";

/* ════════════════════════════════════════════════════════════════
   CONTEXT FORGE — Ive / Rams edition
   "Good design is as little design as possible." — Dieter Rams

   Design language:
   · Light, near-white surfaces — the interface recedes, content leads
   · One material: soft white cards on a warm grey field, hairline borders
   · One accent (iOS blue), used only where action lives
   · SF-style type system, weight does the hierarchy — not color or boxes
   · No ornament. No icons that don't inform. Honest controls.
   · Soft, physical depth: diffuse shadows, generous radii, calm motion
   ════════════════════════════════════════════════════════════════ */

const T = {
  field: "#F5F5F7",            // Apple's canvas grey
  card: "#FFFFFF",
  inset: "#FAFAFC",            // input wells
  ink: "#1D1D1F",              // near-black text
  secondary: "#6E6E73",        // secondary text
  tertiary: "#AEAEB2",
  accent: "#0071E3",           // the single accent
  accentSoft: "rgba(0,113,227,0.08)",
  ok: "#34C759",
  warn: "#FF9F0A",
  bad: "#FF3B30",
  hairline: "rgba(0,0,0,0.08)",
  hairlineStrong: "rgba(0,0,0,0.16)",
  shadow: "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06)",
  shadowSm: "0 1px 2px rgba(0,0,0,0.05)",
  font: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  mono: "ui-monospace, 'SF Mono', SFMono-Regular, Menlo, monospace",
};

const today = () => new Date().toISOString().slice(0, 10);

/* ─────────────── default project state ─────────────── */
const DEFAULT = {
  basics: { name: "", pitch: "", problem: "", users: "", success: "" },
  features: { mvp: ["", "", ""], later: "" },
  stack: { framework: "Next.js (App Router) + TypeScript", styling: "Tailwind CSS", db: "", orm: "", auth: "", extras: "", validation: "Zod" },
  design: { adjectives: "", primary: "#0071E3", background: "#FFFFFF", surface: "#F5F5F7", text: "#1D1D1F", success: "#34C759", error: "#FF3B30", fontDisplay: "", fontBody: "", fontMono: "SF Mono", mode: "light" },
  architectDone: false,
  sessions: [],
  reviews: [],
  components: [],
  glossary: [],
  dataEntities: [],
  keyFlows: [],
  adrs: [],
  openQuestions: [],
  risks: [],
  rejectedLibraries: [],
  sharedPatterns: [],
  inconsistencies: [],
  knownIssues: [],
};

/* ─────────────── .md generators ─────────────── */
const line = (v, fallback = "TBD") => (v && v.trim() ? v.trim() : fallback);
const list = (arr = []) => arr.filter((f) => f.trim()).map((f, i) => `${i + 1}. ${f.trim()}`).join("\n") || "1. TBD";
const hasValue = (row = {}) => Object.values(row).some((v) => String(v || "").trim());
const cleanRows = (rows = []) => rows.filter(hasValue);
const tableRows = (rows = [], keys = [], fallbackCells = []) => {
  const actual = cleanRows(rows);
  if (!actual.length) return `| ${fallbackCells.join(" | ")} |`;
  return actual.map((r) => `| ${keys.map((k, i) => line(String(r[k] || ""), fallbackCells[i] || "TBD").replace(/\n/g, "<br>")).join(" | ")} |`).join("\n");
};
const bulletChecks = (items = []) => {
  const actual = items.filter((i) => String(i || "").trim());
  return actual.length ? actual.map((i) => `- [ ] ${i.trim()}`).join("\n") : "- [ ] TBD";
};

function genOverview(p) {
  return `# Project Overview

> Single source of truth for WHAT this project is and WHY it exists. Read first every session.

## Project Name
${line(p.basics.name, "Untitled Project")}

## One-Line Pitch
${line(p.basics.pitch)}

## Problem Statement
${line(p.basics.problem)}

## Target Users
${line(p.basics.users)}

## Core Features (MVP)
${list(p.features.mvp)}

## Out of Scope (For Now)
${line(p.features.later, "- None recorded yet")}

## Success Criteria
${line(p.basics.success)}

## Glossary / Shared Language
| Term | Meaning |
|------|---------|
${tableRows(p.glossary, ["term", "meaning"], ["TBD", "TBD"])}
`;
}

function genArchitecture(p) {
  const s = p.stack;
  return `# Architecture

> HOW the system is built. Update whenever a structural decision changes. Keep "why" next to every choice.

## Tech Stack
| Layer | Technology |
|-------|------------|
| Framework | ${line(s.framework)} |
| Styling | ${line(s.styling)} |
| Database | ${line(s.db)} |
| ORM | ${line(s.orm)} |
| Auth | ${line(s.auth)} |
| Validation | ${line(s.validation)} |
| Other | ${line(s.extras, "—")} |

## Folder Structure
\`\`\`
src/
├── app/          # Routes
├── components/   # Reusable UI (see ui-registry.md)
├── features/     # Feature modules
├── lib/          # Utilities, db client, validators
├── db/           # Schema, migrations, seed
└── types/        # Shared TypeScript types
\`\`\`

## Data Model (Core Entities)
| Entity | Key Fields | Relationships |
|--------|-----------|---------------|
${tableRows(p.dataEntities, ["entity", "keyFields", "relationships"], ["TBD", "TBD", "TBD"])}

## Key Flows
${cleanRows((p.keyFlows || []).map((step) => ({ step }))).length ? p.keyFlows.filter((f) => f.trim()).map((f, i) => `${i + 1}. ${f.trim()}`).join("\n") : "1. TBD — sketch each core flow step-by-step before building it."}

## Architectural Decisions (ADR-lite)
| # | Decision | Alternatives | Why | Date |
|---|----------|-------------|-----|------|
| 1 | Stack: ${line(s.framework)} | — | Chosen in /architect | ${today()} |
${cleanRows(p.adrs).map((a, i) => `| ${i + 2} | ${line(a.decision)} | ${line(a.alternatives, "—")} | ${line(a.why)} | ${line(a.date, today())} |`).join("\n")}

## Open Questions
${bulletChecks(p.openQuestions)}
`;
}

function genStandards(p) {
  return `# Code Standards

> Rules the agent and humans follow in this repo. Broken rule = fix the code or change the rule.

## General
- Prefer clarity over cleverness. Small, focused functions and components.
- Follow existing patterns before inventing new ones.
- No dead code or commented-out code in commits.

## Language & Types
- ${line(p.stack.framework)} — strict TypeScript, no \`any\` (use \`unknown\` + narrowing).
- Validate all external input with ${line(p.stack.validation)} before use.
- Shared types live in \`src/types/\`.

## Naming
| Thing | Convention | Example |
|-------|-----------|---------|
| Components | PascalCase | \`ProblemCard.tsx\` |
| Hooks | camelCase, \`use\` prefix | \`useSession.ts\` |
| Files (non-component) | kebab-case | \`grade-answer.ts\` |
| Constants | SCREAMING_SNAKE | \`MAX_ITEMS\` |

## UI
- ${line(p.stack.styling)} only; values come from ui-tokens.md — no magic numbers.
- Check ui-registry.md before building any new component.
- Every async view designs loading, empty, and error states.

## Errors
- Server actions return typed results: \`{ success, data } | { success: false, error }\`.
- Never swallow errors silently.

## Git
- Conventional commits: feat / fix / refactor / docs / chore. One logical change per commit.

## Forbidden
- \`any\`, \`@ts-ignore\` without an explaining comment.
- Installing libraries not listed in library-docs.md without flagging it first.
`;
}

function genTokens(p) {
  const d = p.design;
  return `# UI Tokens

> Single source of truth for visual values. Components consume these — never hardcode.

## Brand Personality
${line(d.adjectives)}

## Mode
${d.mode === "both" ? "Light + dark (class-based toggle)" : d.mode + " mode only"}

## Colors
| Token | Value | Usage |
|-------|-------|-------|
| --background | ${d.background} | App background |
| --surface | ${d.surface} | Cards, panels |
| --primary | ${d.primary} | Primary actions |
| --text | ${d.text} | Body text |
| --success | ${d.success} | Positive feedback |
| --error | ${d.error} | Errors, destructive |
| --muted | TBD | Secondary text |
| --border | TBD | Dividers, inputs |

## Typography
| Role | Face |
|------|------|
| Display / headings | ${line(d.fontDisplay)} |
| Body | ${line(d.fontBody)} |
| Mono (code, numbers) | ${line(d.fontMono)} |

## Spacing & Radius
| Token | Value |
|-------|-------|
| Base unit | 4px |
| Page max-width | TBD |
| --radius-md (cards, buttons) | TBD |

## Motion
| Token | Value |
|-------|-------|
| Duration: fast / base | 150ms / 250ms |
| Respect prefers-reduced-motion | always |
`;
}

function genRules(p) {
  return `# UI Rules

> Tokens say WHAT values to use; these rules say HOW. Every component must pass before it ships.

## Golden Rules
1. Check ui-registry.md first — reuse before building new.
2. Only values from ui-tokens.md — no one-off colors or magic numbers.
3. Every interactive element has hover, focus-visible, active, disabled states.
4. Every async view has loading, empty, and error states — not just the happy path.
5. Mobile-first: build at 375px, scale up.

## Forms
- Labels always visible (no placeholder-as-label). Inline errors below the field.

## Typography
- One H1 per page; headings never skip levels. Reading width max ~70ch.

## Accessibility
- Contrast ≥ WCAG AA. Keyboard reachable, visible focus ring.
- State never communicated by color alone — pair with icon/text.

## Copy
- Buttons use verbs describing exactly what happens. Same action keeps the same name through the flow.
- Errors say what went wrong and how to fix it. Empty states invite action.
`;
}

function genRegistry(p) {
  const entries = p.components.length
    ? p.components.map((c) => `### ${c.name}
- **File:** \`${line(c.file)}\`
- **Purpose:** ${line(c.purpose)}
- **Variants/Props:** ${line(c.variants, "—")}
- **Visual pattern:** ${line(c.pattern, "—")}
- **States:** ${line(c.states, "—")}
- **Used in:** ${line(c.usedIn, "—")}
`).join("\n")
    : "_No components captured yet. Run /imprint after building your first UI component._\n";
  return `# UI Registry

> Living catalog of components in this codebase. Maintained by /imprint after every UI build.
> Check here BEFORE building anything visual.

## Components

${entries}
## Shared Patterns
| Pattern | Rule |
|---------|------|
${tableRows(p.sharedPatterns, ["pattern", "rule"], ["TBD", "TBD"])}

## Inconsistencies (from /imprint audit)
| Found | Conflict | Resolution |
|-------|----------|------------|
${tableRows(p.inconsistencies, ["found", "conflict", "resolution"], ["TBD", "TBD", "TBD"])}
`;
}

function genLibrary(p) {
  const s = p.stack;
  const row = (name) => (name && name.trim() ? `### ${name.trim()}\n- **Version:** TBD\n- **Why:** chosen in /architect\n- **Patterns we use:**\n- **Gotchas:**\n` : "");
  return `# Library Docs

> Approved libraries only. Agent: do NOT install or suggest anything not listed here without flagging it.

${row(s.framework)}
${row(s.styling)}
${row(s.db)}
${row(s.orm)}
${row(s.auth)}
${row(s.validation)}
${row(s.extras)}
## Rejected Libraries
| Library | Why rejected |
|---------|--------------|
${tableRows(p.rejectedLibraries, ["library", "why"], ["TBD", "TBD"])}
`;
}

function genPlan(p) {
  const phases = p.features.mvp
    .filter((f) => f.trim())
    .map((f, i) => `## Phase ${i + 1} — ${f.trim()}
**Goal:** ${f.trim()} works end to end.
- [ ] Define data + schema changes
- [ ] Build server logic (actions, validation)
- [ ] Build UI (register new components in ui-registry.md)
- [ ] States: loading / empty / error
- **Done when:** TBD — write a verifiable sentence.
`).join("\n");
  return `# Build Plan

> Output of /architect, confirmed BEFORE building starts. Each phase small enough to build + /review in one session.
> Status lives in progress-tracker.md.

## Phase 0 — Foundation
**Goal:** Scaffold ready to build features on.
- [ ] Init ${line(p.stack.framework)} + ${line(p.stack.styling)}
- [ ] Map ui-tokens.md into config
- [ ] Database + schema${p.stack.auth ? `\n- [ ] Auth: ${p.stack.auth}` : ""}
- **Done when:** app runs, empty shell renders.

${phases}
## Later / Backlog
${line(p.features.later, "-")}

## Risks & Unknowns
| Risk | Mitigation |
|------|------------|
${tableRows(p.risks, ["risk", "mitigation"], ["TBD", "TBD"])}
`;
}

function genTracker(p) {
  const log = p.sessions.length
    ? [...p.sessions].reverse().map((s) => `### Session — ${s.date}
- **Did:** ${line(s.did)}
- **Decisions:** ${line(s.decisions, "—")}
- **Blockers:** ${line(s.blockers, "none")}
- **Next up:** ${line(s.next)}
`).join("\n")
    : "_No sessions logged yet. Run /remember save at the end of your first session._\n";
  const lastNext = p.sessions.length ? p.sessions[p.sessions.length - 1].next : "";
  return `# Progress Tracker

> The living log. Updated every session via /remember. Answers: where are we, what happened, what's next.

## Current Status
- **Last updated:** ${p.sessions.length ? p.sessions[p.sessions.length - 1].date : today()}
- **Sessions logged:** ${p.sessions.length}

## Next Session — Start Here
${line(lastNext, "1. Begin Phase 0 of build-plan.md")}

## Session Log
${log}
## Known Issues / Tech Debt
| Issue | Severity | Found | Notes |
|-------|----------|-------|-------|
${tableRows(p.knownIssues, ["issue", "severity", "found", "notes"], ["TBD", "TBD", today(), "TBD"])}
`;
}

const FILES = [
  { name: "project-overview.md", gen: genOverview, from: "the idea" },
  { name: "architecture.md", gen: genArchitecture, from: "stack" },
  { name: "code-standards.md", gen: genStandards, from: "stack" },
  { name: "ui-tokens.md", gen: genTokens, from: "design" },
  { name: "ui-rules.md", gen: genRules, from: "design" },
  { name: "ui-registry.md", gen: genRegistry, from: "imprint" },
  { name: "library-docs.md", gen: genLibrary, from: "stack" },
  { name: "build-plan.md", gen: genPlan, from: "features" },
  { name: "progress-tracker.md", gen: genTracker, from: "remember" },
];

/* ─────────────── UI kit — quiet, physical, honest ─────────────── */
function Field({ label, value, onChange, area, placeholder, mono }) {
  const cls = "w-full rounded-xl px-4 py-3 text-sm transition-shadow focus:outline-none";
  const style = {
    background: T.inset,
    border: `1px solid ${T.hairline}`,
    color: T.ink,
    fontFamily: mono ? T.mono : "inherit",
  };
  const focus = (e) => { e.target.style.borderColor = T.accent; e.target.style.boxShadow = `0 0 0 3px ${T.accentSoft}`; };
  const blur = (e) => { e.target.style.borderColor = T.hairline; e.target.style.boxShadow = "none"; };
  return (
    <label className="block">
      <span className="block text-xs font-medium mb-1.5" style={{ color: T.secondary }}>{label}</span>
      {area ? (
        <textarea rows={3} className={cls + " resize-y"} style={style} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} onFocus={focus} onBlur={blur} />
      ) : (
        <input className={cls} style={style} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} onFocus={focus} onBlur={blur} />
      )}
    </label>
  );
}

function Btn({ children, onClick, ghost, danger, small, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`rounded-full font-medium transition-all hover:opacity-90 active:scale-[0.98] focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed ${small ? "px-4 py-1.5 text-xs" : "px-5 py-2.5 text-sm"}`}
      style={ghost
        ? { background: T.card, color: danger ? T.bad : T.accent, border: `1px solid ${T.hairlineStrong}`, boxShadow: T.shadowSm }
        : { background: danger ? T.bad : T.accent, color: "#fff", border: "1px solid transparent", boxShadow: T.shadowSm }}
    >
      {children}
    </button>
  );
}

function Panel({ children, className = "", style = {} }) {
  return (
    <div className={`rounded-2xl p-6 ${className}`} style={{ background: T.card, border: `1px solid ${T.hairline}`, boxShadow: T.shadow, ...style }}>
      {children}
    </div>
  );
}

function SectionTitle({ kicker, title, sub }) {
  return (
    <div>
      {kicker && <div className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: T.accent }}>{kicker}</div>}
      <h1 className="text-3xl font-semibold tracking-tight" style={{ color: T.ink, letterSpacing: "-0.02em" }}>{title}</h1>
      {sub && <p className="text-sm mt-2 max-w-xl leading-relaxed" style={{ color: T.secondary }}>{sub}</p>}
    </div>
  );
}

function MiniTableEditor({ title, sub, rows = [], columns, blank, onChange }) {
  const update = (idx, key, val) => {
    const next = rows.map((r, i) => i === idx ? { ...r, [key]: val } : r);
    onChange(next);
  };
  const add = () => onChange([...rows, { ...blank }]);
  const remove = (idx) => onChange(rows.filter((_, i) => i !== idx));
  return (
    <Panel className="space-y-4">
      <div>
        <div className="text-sm font-semibold" style={{ color: T.ink }}>{title}</div>
        {sub && <p className="text-xs mt-1 leading-relaxed" style={{ color: T.secondary }}>{sub}</p>}
      </div>
      {rows.length === 0 && <p className="text-xs" style={{ color: T.tertiary }}>No entries yet. Add at least one row so this markdown section is not blank.</p>}
      <div className="space-y-4">
        {rows.map((row, idx) => (
          <div key={idx} className="rounded-2xl p-4 space-y-3" style={{ background: T.inset, border: `1px solid ${T.hairline}` }}>
            <div className="grid md:grid-cols-2 gap-3">
              {columns.map((c) => (
                <Field key={c.key} area={c.area} label={c.label} value={row[c.key] || ""} onChange={(v) => update(idx, c.key, v)} placeholder={c.placeholder} />
              ))}
            </div>
            <Btn small ghost danger onClick={() => remove(idx)}>Remove row</Btn>
          </div>
        ))}
      </div>
      <Btn small ghost onClick={add}>Add row</Btn>
    </Panel>
  );
}

function MiniListEditor({ title, sub, items = [], onChange }) {
  const update = (idx, val) => onChange(items.map((item, i) => i === idx ? val : item));
  const add = () => onChange([...items, ""]);
  const remove = (idx) => onChange(items.filter((_, i) => i !== idx));
  return (
    <Panel className="space-y-4">
      <div>
        <div className="text-sm font-semibold" style={{ color: T.ink }}>{title}</div>
        {sub && <p className="text-xs mt-1 leading-relaxed" style={{ color: T.secondary }}>{sub}</p>}
      </div>
      {items.length === 0 && <p className="text-xs" style={{ color: T.tertiary }}>No items yet. Add one so this markdown section is not left as a placeholder.</p>}
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={idx} className="flex gap-2 items-start">
            <div className="flex-1"><Field label={`Item ${idx + 1}`} value={item} onChange={(v) => update(idx, v)} /></div>
            <div className="pt-6"><Btn small ghost danger onClick={() => remove(idx)}>Remove</Btn></div>
          </div>
        ))}
      </div>
      <Btn small ghost onClick={add}>Add item</Btn>
    </Panel>
  );
}

const download = (name, content) => {
  const blob = new Blob([content], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
};

/* ─────────────── /architect wizard ─────────────── */
function Architect({ p, setP, goFiles }) {
  const [step, setStep] = useState(0);
  const up = (section, key, val) => setP({ ...p, [section]: { ...p[section], [key]: val } });
  const upFeature = (i, val) => {
    const mvp = [...p.features.mvp]; mvp[i] = val;
    setP({ ...p, features: { ...p.features, mvp } });
  };
  const steps = ["The idea", "Features", "Stack", "Design", "Confirm"];

  return (
    <div className="space-y-8">
      <SectionTitle
        kicker="Before building anything"
        title="Architect"
        sub="Think it through like a senior engineer before any code is written. Your answers become the nine context files an agent builds from."
      />

      {/* segmented control */}
      <div className="inline-flex p-1 rounded-full flex-wrap" style={{ background: "rgba(0,0,0,0.05)" }}>
        {steps.map((s, i) => (
          <button key={s} onClick={() => setStep(i)}
            className="px-4 py-1.5 rounded-full text-xs font-medium transition-all focus:outline-none"
            style={{
              background: i === step ? T.card : "transparent",
              color: i === step ? T.ink : T.secondary,
              boxShadow: i === step ? T.shadowSm : "none",
            }}>
            {s}
          </button>
        ))}
      </div>

      <Panel className="space-y-5">
        {step === 0 && (<>
          <Field label="Project name" value={p.basics.name} onChange={(v) => up("basics", "name", v)} placeholder="e.g. Chalkboard" />
          <Field label="One-line pitch" value={p.basics.pitch} onChange={(v) => up("basics", "pitch", v)} placeholder="A web app where learners…" />
          <Field area label="Problem it solves — who has it, what do they do today?" value={p.basics.problem} onChange={(v) => up("basics", "problem", v)} />
          <Field label="Target users" value={p.basics.users} onChange={(v) => up("basics", "users", v)} placeholder="e.g. students preparing for exams" />
          <Field area label="Success criteria — how do you know the MVP works?" value={p.basics.success} onChange={(v) => up("basics", "success", v)} />
        </>)}

        {step === 1 && (<>
          <p className="text-sm leading-relaxed" style={{ color: T.secondary }}>Be ruthless. Each MVP feature becomes a build phase. If it isn't essential, it goes in "later".</p>
          {p.features.mvp.map((f, i) => (
            <Field key={i} label={`MVP feature ${i + 1}`} value={f} onChange={(v) => upFeature(i, v)} placeholder="e.g. Problem catalog with difficulty filters" />
          ))}
          <Btn small ghost onClick={() => setP({ ...p, features: { ...p.features, mvp: [...p.features.mvp, ""] } })}>Add feature</Btn>
          <Field area label="Out of scope, for now" value={p.features.later} onChange={(v) => setP({ ...p, features: { ...p.features, later: v } })} placeholder="- Leaderboards&#10;- Mobile app" />
        </>)}

        {step === 2 && (<>
          <Field label="Framework / language" value={p.stack.framework} onChange={(v) => up("stack", "framework", v)} />
          <Field label="Styling" value={p.stack.styling} onChange={(v) => up("stack", "styling", v)} />
          <div className="grid md:grid-cols-2 gap-5">
            <Field label="Database" value={p.stack.db} onChange={(v) => up("stack", "db", v)} placeholder="e.g. PostgreSQL (Neon)" />
            <Field label="ORM" value={p.stack.orm} onChange={(v) => up("stack", "orm", v)} placeholder="e.g. Drizzle" />
            <Field label="Auth" value={p.stack.auth} onChange={(v) => up("stack", "auth", v)} placeholder="e.g. Better-Auth" />
            <Field label="Validation" value={p.stack.validation} onChange={(v) => up("stack", "validation", v)} />
          </div>
          <Field label="Other libraries" value={p.stack.extras} onChange={(v) => up("stack", "extras", v)} placeholder="e.g. KaTeX, CodeMirror" />
        </>)}

        {step === 3 && (<>
          <Field label="Brand personality — three to five adjectives" value={p.design.adjectives} onChange={(v) => up("design", "adjectives", v)} placeholder="focused, encouraging, precise" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {[["primary", "Primary"], ["background", "Background"], ["surface", "Surface"], ["text", "Text"], ["success", "Success"], ["error", "Error"]].map(([k, label]) => (
              <label key={k} className="block">
                <span className="block text-xs font-medium mb-1.5" style={{ color: T.secondary }}>{label}</span>
                <div className="flex items-center gap-2.5">
                  <span className="relative inline-block w-10 h-10 rounded-full overflow-hidden" style={{ border: `1px solid ${T.hairlineStrong}`, boxShadow: T.shadowSm }}>
                    <input type="color" value={p.design[k]} onChange={(e) => up("design", k, e.target.value)}
                      className="absolute -top-2 -left-2 w-14 h-14 cursor-pointer" style={{ border: "none", padding: 0 }} />
                  </span>
                  <input value={p.design[k]} onChange={(e) => up("design", k, e.target.value)}
                    className="w-24 rounded-lg px-2.5 py-2 text-xs focus:outline-none"
                    style={{ background: T.inset, border: `1px solid ${T.hairline}`, color: T.ink, fontFamily: T.mono }} />
                </div>
              </label>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <Field label="Display font" value={p.design.fontDisplay} onChange={(v) => up("design", "fontDisplay", v)} placeholder="e.g. SF Pro Display" />
            <Field label="Body font" value={p.design.fontBody} onChange={(v) => up("design", "fontBody", v)} placeholder="e.g. SF Pro Text" />
            <Field label="Mono font" value={p.design.fontMono} onChange={(v) => up("design", "fontMono", v)} />
          </div>
          <div>
            <span className="block text-xs font-medium mb-1.5" style={{ color: T.secondary }}>Mode</span>
            <div className="inline-flex p-1 rounded-full" style={{ background: "rgba(0,0,0,0.05)" }}>
              {["light", "dark", "both"].map((m) => (
                <button key={m} onClick={() => up("design", "mode", m)}
                  className="px-4 py-1.5 rounded-full text-xs font-medium capitalize transition-all focus:outline-none"
                  style={{ background: p.design.mode === m ? T.card : "transparent", color: p.design.mode === m ? T.ink : T.secondary, boxShadow: p.design.mode === m ? T.shadowSm : "none" }}>
                  {m}
                </button>
              ))}
            </div>
          </div>
        </>)}

        {step === 4 && (<>
          <p className="text-base leading-relaxed" style={{ color: T.ink }}>
            Confirm before anything starts.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: T.secondary }}>
            This generates all nine context files. The idea becomes <span style={{ fontFamily: T.mono }}>project-overview.md</span>.
            The stack becomes <span style={{ fontFamily: T.mono }}>architecture.md</span>, <span style={{ fontFamily: T.mono }}>code-standards.md</span> and <span style={{ fontFamily: T.mono }}>library-docs.md</span>.
            The design becomes <span style={{ fontFamily: T.mono }}>ui-tokens.md</span>, <span style={{ fontFamily: T.mono }}>ui-rules.md</span> and <span style={{ fontFamily: T.mono }}>ui-registry.md</span>.
            Each feature becomes a phase in <span style={{ fontFamily: T.mono }}>build-plan.md</span>, and <span style={{ fontFamily: T.mono }}>progress-tracker.md</span> is initialised. Everything regenerates live as you edit.
          </p>
          <Btn onClick={() => { setP({ ...p, architectDone: true }); goFiles(); }}>Generate nine context files</Btn>
        </>)}
      </Panel>

      <div className="flex justify-between">
        <Btn ghost small onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0}>Back</Btn>
        {step < 4 && <Btn small onClick={() => setStep(step + 1)}>Continue</Btn>}
      </div>
    </div>
  );
}

/* ─────────────── files view ─────────────── */
function FilesView({ p }) {
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState(false);
  const content = FILES[sel].gen(p);

  const copy = () => {
    try {
      const ta = document.createElement("textarea");
      ta.value = content; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta);
      setCopied(true); setTimeout(() => setCopied(false), 1500);
    } catch { /* ignore */ }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle
          kicker="The deliverable"
          title="Nine context files"
          sub="Generated live from your answers. Place them in the project root, and the agent builds from context — not vibes."
        />
        <Btn onClick={() => FILES.forEach((f, i) => setTimeout(() => download(f.name, f.gen(p)), i * 250))}>Download all nine</Btn>
      </div>

      <div className="grid lg:grid-cols-4 gap-5">
        <div className="space-y-1">
          {FILES.map((f, i) => (
            <button key={f.name} onClick={() => setSel(i)}
              className="w-full text-left px-4 py-2.5 rounded-xl transition-all focus:outline-none"
              style={{
                background: sel === i ? T.card : "transparent",
                boxShadow: sel === i ? T.shadowSm : "none",
                border: `1px solid ${sel === i ? T.hairline : "transparent"}`,
              }}>
              <div className="text-xs" style={{ fontFamily: T.mono, color: sel === i ? T.ink : T.secondary }}>{f.name}</div>
              <div className="text-xs mt-0.5" style={{ color: T.tertiary }}>from {f.from}</div>
            </button>
          ))}
        </div>

        <Panel className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium" style={{ fontFamily: T.mono, color: T.ink }}>{FILES[sel].name}</span>
            <div className="flex gap-2">
              <Btn small ghost onClick={copy}>{copied ? "Copied" : "Copy"}</Btn>
              <Btn small onClick={() => download(FILES[sel].name, content)}>Download</Btn>
            </div>
          </div>
          <pre className="text-xs leading-relaxed overflow-auto max-h-96 whitespace-pre-wrap rounded-xl p-5"
            style={{ fontFamily: T.mono, background: T.inset, color: T.ink, border: `1px solid ${T.hairline}` }}>
            {content}
          </pre>
        </Panel>
      </div>
    </div>
  );
}

/* ─────────────── /remember ─────────────── */
function Remember({ p, setP }) {
  const [form, setForm] = useState({ did: "", decisions: "", blockers: "", next: "" });
  const save = () => {
    if (!form.did.trim() && !form.next.trim()) return;
    setP({ ...p, sessions: [...p.sessions, { ...form, date: today() }] });
    setForm({ did: "", decisions: "", blockers: "", next: "" });
  };
  const last = p.sessions[p.sessions.length - 1];

  return (
    <div className="space-y-8">
      <SectionTitle
        kicker="Every session"
        title="Remember"
        sub="The agent has no memory between sessions. Save at the end of each one; restore at the start of the next."
      />

      {last && (
        <Panel style={{ background: T.accentSoft, borderColor: "rgba(0,113,227,0.2)", boxShadow: "none" }}>
          <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: T.accent }}>Restore — paste to the agent at session start</div>
          <pre className="text-xs whitespace-pre-wrap leading-relaxed" style={{ fontFamily: T.mono, color: T.ink }}>
{`Read progress-tracker.md. Last session (${last.date}) we: ${line(last.did)}. Decisions: ${line(last.decisions, "none")}. Blockers: ${line(last.blockers, "none")}.
Confirm you understand the current state, then continue with: ${line(last.next)}`}
          </pre>
        </Panel>
      )}

      <Panel className="space-y-5">
        <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: T.secondary }}>Save — end of session</div>
        <Field area label="What did we do this session?" value={form.did} onChange={(v) => setForm({ ...form, did: v })} />
        <Field area label="Decisions made" value={form.decisions} onChange={(v) => setForm({ ...form, decisions: v })} />
        <Field label="Blockers" value={form.blockers} onChange={(v) => setForm({ ...form, blockers: v })} placeholder="none" />
        <Field area label="Next session starts with…" value={form.next} onChange={(v) => setForm({ ...form, next: v })} />
        <Btn onClick={save} disabled={!form.did.trim() && !form.next.trim()}>Save session</Btn>
      </Panel>

      {p.sessions.length > 0 && (
        <Panel>
          <div className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: T.secondary }}>Session log · {p.sessions.length}</div>
          <div className="divide-y" style={{ borderColor: T.hairline }}>
            {[...p.sessions].reverse().map((s, i) => (
              <div key={i} className="py-3.5 first:pt-0 last:pb-0" style={{ borderColor: T.hairline }}>
                <div className="text-xs mb-1" style={{ fontFamily: T.mono, color: T.tertiary }}>{s.date}</div>
                <div className="text-sm" style={{ color: T.ink }}>{s.did}</div>
                {s.next && <div className="text-xs mt-1" style={{ color: T.secondary }}>Next: {s.next}</div>}
              </div>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}

/* ─────────────── /review ─────────────── */
const REVIEW_LAYERS = [
  { name: "Plan alignment", items: ["Matches the confirmed build-plan.md phase scope (no scope creep)", "All 'Done when' criteria for the phase are met", "No features were silently added or dropped"] },
  { name: "System integrity", items: ["Follows code-standards.md (naming, types, structure)", "Uses existing components from ui-registry.md where possible", "Data flows match architecture.md (no shortcuts around layers)", "External input validated before use"] },
  { name: "Production readiness", items: ["Loading, empty, and error states all handled", "Errors are surfaced, not swallowed", "Accessible: keyboard reachable, visible focus, AA contrast", "No secrets, debug logs, or dead code left behind"] },
];

function Review({ p, setP }) {
  const allItems = REVIEW_LAYERS.flatMap((l) => l.items);
  const [checks, setChecks] = useState({});
  const [issues, setIssues] = useState("");
  const checkedCount = allItems.filter((i) => checks[i]).length;
  const verdict = checkedCount === allItems.length ? "Pass" : checkedCount >= allItems.length - 2 ? "Pass with notes" : "Needs work";
  const vColor = verdict === "Pass" ? T.ok : verdict === "Pass with notes" ? T.warn : T.bad;

  const report = `# Review Report — ${today()}

**Verdict:** ${verdict} (${checkedCount}/${allItems.length} checks passed)

${REVIEW_LAYERS.map((l) => `## ${l.name}\n${l.items.map((i) => `- [${checks[i] ? "x" : " "}] ${i}`).join("\n")}`).join("\n\n")}

## Issues Found
${line(issues, "None recorded.")}

> Working and correct are not the same thing. Developer decides what to fix.
`;

  return (
    <div className="space-y-8">
      <SectionTitle
        kicker="After every feature"
        title="Review"
        sub="Verify it's correct — not just that it works. Three layers, in order."
      />

      {REVIEW_LAYERS.map((l, idx) => (
        <Panel key={l.name}>
          <div className="flex items-baseline gap-3 mb-3">
            <span className="text-xs" style={{ fontFamily: T.mono, color: T.tertiary }}>{String(idx + 1).padStart(2, "0")}</span>
            <span className="text-sm font-semibold" style={{ color: T.ink }}>{l.name}</span>
          </div>
          <div className="space-y-1">
            {l.items.map((item) => (
              <label key={item} className="flex items-start gap-3 cursor-pointer text-sm py-1.5">
                <input type="checkbox" checked={!!checks[item]} onChange={(e) => setChecks({ ...checks, [item]: e.target.checked })}
                  className="mt-0.5 w-4.5 h-4.5" style={{ accentColor: T.accent, width: 17, height: 17 }} />
                <span style={{ color: checks[item] ? T.ink : T.secondary }}>{item}</span>
              </label>
            ))}
          </div>
        </Panel>
      ))}

      <Panel className="space-y-5">
        <Field area label="Issues found — file, problem, severity" value={issues} onChange={setIssues} placeholder="src/features/x.ts — error not handled — medium" />
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: vColor }} />
            <span className="text-sm font-medium" style={{ color: T.ink }}>{verdict}</span>
            <span className="text-xs" style={{ fontFamily: T.mono, color: T.tertiary }}>{checkedCount}/{allItems.length}</span>
          </div>
          <div className="flex gap-2">
            <Btn ghost onClick={() => setP({ ...p, reviews: [...p.reviews, { date: today(), verdict, issues }] })}>Log review</Btn>
            <Btn onClick={() => download(`review-${today()}.md`, report)}>Download report</Btn>
          </div>
        </div>
      </Panel>
    </div>
  );
}

/* ─────────────── /recover ─────────────── */
const RECOVER_QS = [
  "Can you point to one specific place where the behavior is wrong?",
  "Has the session been going in circles — patches creating new problems?",
  "Does the problem exist even when the code does exactly what you asked?",
];
const RECOVER_VERDICTS = [
  { name: "Targeted fix", color: "#34C759", desc: "The problem is isolated. Find the root cause and fix it precisely — don't refactor around it.", steps: ["Reproduce the failure with the smallest possible input.", "Read the actual error and behavior — don't guess.", "Fix the root cause only. One change.", "Run Review on the fix before moving on."] },
  { name: "Hard reset", color: "#FF9F0A", desc: "The session is polluted. Stop patching — patches on patches make it worse.", steps: ["Run Remember to capture what's true right now.", "Discard uncommitted changes, or branch them away.", "Start a fresh agent session and restore memory.", "Re-approach from the last known-good state."] },
  { name: "Rethink", color: "#FF3B30", desc: "The foundation is wrong. No amount of debugging fixes a wrong design.", steps: ["Stop building. Go back to Architect.", "Identify which assumption in architecture.md broke.", "Update architecture.md and build-plan.md with the new approach.", "Confirm the revised plan before writing code again."] },
];

function Recover() {
  const [answers, setAnswers] = useState([null, null, null]);
  const done = answers.every((a) => a !== null);
  let verdict = null;
  if (done) {
    if (answers[2]) verdict = RECOVER_VERDICTS[2];
    else if (answers[1]) verdict = RECOVER_VERDICTS[1];
    else verdict = RECOVER_VERDICTS[0];
  }

  return (
    <div className="space-y-8">
      <SectionTitle
        kicker="When something goes wrong"
        title="Recover"
        sub="Not every problem is a bug, and not every bug needs debugging. Three questions diagnose the failure type."
      />

      {RECOVER_QS.map((q, i) => (
        <Panel key={i} className="flex items-center justify-between gap-4 flex-wrap">
          <span className="text-sm" style={{ color: T.ink }}>{q}</span>
          <div className="inline-flex p-1 rounded-full" style={{ background: "rgba(0,0,0,0.05)" }}>
            {[true, false].map((v) => (
              <button key={String(v)} onClick={() => { const a = [...answers]; a[i] = v; setAnswers(a); }}
                className="px-5 py-1.5 rounded-full text-xs font-medium transition-all focus:outline-none"
                style={{ background: answers[i] === v ? T.card : "transparent", color: answers[i] === v ? T.ink : T.secondary, boxShadow: answers[i] === v ? T.shadowSm : "none" }}>
                {v ? "Yes" : "No"}
              </button>
            ))}
          </div>
        </Panel>
      ))}

      {verdict && (
        <Panel>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: verdict.color }} />
            <span className="text-lg font-semibold" style={{ color: T.ink }}>{verdict.name}</span>
          </div>
          <p className="text-sm mb-4 leading-relaxed" style={{ color: T.secondary }}>{verdict.desc}</p>
          <ol className="space-y-2 text-sm">
            {verdict.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span style={{ fontFamily: T.mono, color: T.tertiary }}>{i + 1}</span>
                <span style={{ color: T.ink }}>{s}</span>
              </li>
            ))}
          </ol>
        </Panel>
      )}
    </div>
  );
}

/* ─────────────── /imprint ─────────────── */
function Imprint({ p, setP }) {
  const blank = { name: "", file: "", purpose: "", variants: "", pattern: "", states: "", usedIn: "" };
  const [form, setForm] = useState(blank);
  const add = () => {
    if (!form.name.trim()) return;
    setP({ ...p, components: [...p.components, form] });
    setForm(blank);
  };

  return (
    <div className="space-y-8">
      <SectionTitle
        kicker="After every UI component"
        title="Imprint"
        sub="Capture the visual pattern of what was just built, so everything built after it matches. Entries write into ui-registry.md."
      />

      <Panel className="space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          <Field label="Component name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="ProblemCard" />
          <Field label="File path" mono value={form.file} onChange={(v) => setForm({ ...form, file: v })} placeholder="src/components/problem-card.tsx" />
        </div>
        <Field label="Purpose" value={form.purpose} onChange={(v) => setForm({ ...form, purpose: v })} />
        <Field label="Variants and props" value={form.variants} onChange={(v) => setForm({ ...form, variants: v })} placeholder="variant: default | compact" />
        <Field area label="Visual pattern — tokens used: colors, radius, padding, type" value={form.pattern} onChange={(v) => setForm({ ...form, pattern: v })} placeholder="bg-surface, radius-md, p-6, title in display font" />
        <div className="grid md:grid-cols-2 gap-5">
          <Field label="States covered" value={form.states} onChange={(v) => setForm({ ...form, states: v })} placeholder="hover, focus, disabled" />
          <Field label="Used in" value={form.usedIn} onChange={(v) => setForm({ ...form, usedIn: v })} placeholder="catalog page, dashboard" />
        </div>
        <Btn onClick={add} disabled={!form.name.trim()}>Capture component</Btn>
      </Panel>

      {p.components.length > 0 && (
        <Panel>
          <div className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: T.secondary }}>Registry · {p.components.length}</div>
          <div className="divide-y" style={{ borderColor: T.hairline }}>
            {p.components.map((c, i) => (
              <div key={i} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0" style={{ borderColor: T.hairline }}>
                <div>
                  <span className="text-sm" style={{ color: T.ink }}>{c.name}</span>
                  <span className="text-xs ml-2.5" style={{ fontFamily: T.mono, color: T.tertiary }}>{c.file}</span>
                </div>
                <Btn small ghost danger onClick={() => setP({ ...p, components: p.components.filter((_, j) => j !== i) })}>Remove</Btn>
              </div>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}


/* ─────────────── /context audit — fills every previously blank md section ─────────────── */
function ContextAudit({ p, setP }) {
  const set = (key, val) => setP({ ...p, [key]: val });
  return (
    <div className="space-y-8">
      <SectionTitle
        kicker="Before generating files"
        title="Context Audit"
        sub="Fill the sections that are often forgotten: risks, decisions, issues, data model, shared language and UI consistency rules. These values render directly into the nine markdown files."
      />

      <div className="grid lg:grid-cols-2 gap-5">
        <MiniTableEditor
          title="Glossary / Shared Language"
          sub="Writes to project-overview.md. Keep terms short and consistent so agent sessions use the same language."
          rows={p.glossary || []}
          blank={{ term: "", meaning: "" }}
          columns={[{ key: "term", label: "Term" }, { key: "meaning", label: "Meaning", area: true }]}
          onChange={(rows) => set("glossary", rows)}
        />
        <MiniTableEditor
          title="Data Model — Core Entities"
          sub="Writes to architecture.md. Capture entities before schema code is generated."
          rows={p.dataEntities || []}
          blank={{ entity: "", keyFields: "", relationships: "" }}
          columns={[{ key: "entity", label: "Entity" }, { key: "keyFields", label: "Key fields", area: true }, { key: "relationships", label: "Relationships", area: true }]}
          onChange={(rows) => set("dataEntities", rows)}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <MiniListEditor
          title="Key Flows"
          sub="Writes to architecture.md. Add each core user/system flow as one step-by-step statement."
          items={p.keyFlows || []}
          onChange={(items) => set("keyFlows", items)}
        />
        <MiniListEditor
          title="Open Questions"
          sub="Writes to architecture.md as unchecked tasks. Use this to stop assumptions from becoming hidden requirements."
          items={p.openQuestions || []}
          onChange={(items) => set("openQuestions", items)}
        />
      </div>

      <MiniTableEditor
        title="Architectural Decisions — ADR-lite"
        sub="Writes to architecture.md after the default stack decision. Use it for meaningful trade-offs, not tiny preferences."
        rows={p.adrs || []}
        blank={{ decision: "", alternatives: "", why: "", date: today() }}
        columns={[{ key: "decision", label: "Decision", area: true }, { key: "alternatives", label: "Alternatives" }, { key: "why", label: "Why", area: true }, { key: "date", label: "Date" }]}
        onChange={(rows) => set("adrs", rows)}
      />

      <div className="grid lg:grid-cols-2 gap-5">
        <MiniTableEditor
          title="Risks & Unknowns"
          sub="Writes to build-plan.md. A plan without risks is just hope."
          rows={p.risks || []}
          blank={{ risk: "", mitigation: "" }}
          columns={[{ key: "risk", label: "Risk", area: true }, { key: "mitigation", label: "Mitigation", area: true }]}
          onChange={(rows) => set("risks", rows)}
        />
        <MiniTableEditor
          title="Rejected Libraries"
          sub="Writes to library-docs.md. Prevent the agent from re-suggesting libraries you already ruled out."
          rows={p.rejectedLibraries || []}
          blank={{ library: "", why: "" }}
          columns={[{ key: "library", label: "Library" }, { key: "why", label: "Why rejected", area: true }]}
          onChange={(rows) => set("rejectedLibraries", rows)}
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <MiniTableEditor
          title="Shared Patterns"
          sub="Writes to ui-registry.md. Define reusable visual and interaction rules discovered during /imprint."
          rows={p.sharedPatterns || []}
          blank={{ pattern: "", rule: "" }}
          columns={[{ key: "pattern", label: "Pattern" }, { key: "rule", label: "Rule", area: true }]}
          onChange={(rows) => set("sharedPatterns", rows)}
        />
        <MiniTableEditor
          title="Inconsistencies — /imprint Audit"
          sub="Writes to ui-registry.md. Track UI conflicts and the resolution that becomes the new rule."
          rows={p.inconsistencies || []}
          blank={{ found: "", conflict: "", resolution: "" }}
          columns={[{ key: "found", label: "Found", area: true }, { key: "conflict", label: "Conflict", area: true }, { key: "resolution", label: "Resolution", area: true }]}
          onChange={(rows) => set("inconsistencies", rows)}
        />
      </div>

      <MiniTableEditor
        title="Known Issues / Tech Debt"
        sub="Writes to progress-tracker.md. Use this as the engineering debt register, not as casual notes."
        rows={p.knownIssues || []}
        blank={{ issue: "", severity: "Medium", found: today(), notes: "" }}
        columns={[{ key: "issue", label: "Issue", area: true }, { key: "severity", label: "Severity" }, { key: "found", label: "Found" }, { key: "notes", label: "Notes", area: true }]}
        onChange={(rows) => set("knownIssues", rows)}
      />
    </div>
  );
}

/* ─────────────── app shell ─────────────── */
const NAV = [
  { id: "architect", label: "Architect", hint: "before building" },
  { id: "files", label: "Files", hint: "nine .md outputs" },
  { id: "context", label: "Context Audit", hint: "fill blank sections" },
  { id: "remember", label: "Remember", hint: "session memory" },
  { id: "review", label: "Review", hint: "after each feature" },
  { id: "recover", label: "Recover", hint: "when it breaks" },
  { id: "imprint", label: "Imprint", hint: "after each UI" },
];

export default function App() {
  const [tab, setTab] = useState("architect");
  const [p, setP] = useState(DEFAULT);
  const [loading, setLoading] = useState(true);
  const saveTimer = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get("context-forge:project");
        if (r && r.value) setP({ ...DEFAULT, ...JSON.parse(r.value) });
      } catch { /* first run */ }
      setLoading(false);
    })();
  }, []);

  useEffect(() => {
    if (loading) return;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      try { await window.storage.set("context-forge:project", JSON.stringify(p)); } catch { /* ignore */ }
    }, 600);
    return () => clearTimeout(saveTimer.current);
  }, [p, loading]);

  const resetAll = async () => {
    setP(DEFAULT); setTab("architect");
    try { await window.storage.delete("context-forge:project"); } catch { /* ignore */ }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: T.field, color: T.secondary, fontFamily: T.font }}>
        <span className="text-sm">Loading…</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: T.field, color: T.ink, fontFamily: T.font, WebkitFontSmoothing: "antialiased" }}>
      {/* top bar — a single hairline, nothing more */}
      <header className="sticky top-0 z-10" style={{ background: "rgba(245,245,247,0.85)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${T.hairline}` }}>
        <div className="max-w-5xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <span className="text-sm font-semibold tracking-tight" style={{ color: T.ink }}>Context Forge</span>
            <span className="hidden md:inline text-xs" style={{ color: T.tertiary }}>Context before code.</span>
          </div>
          <nav className="flex items-center gap-0.5 overflow-x-auto">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => setTab(n.id)}
                className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all focus:outline-none"
                style={{
                  color: tab === n.id ? T.ink : T.secondary,
                  background: tab === n.id ? T.card : "transparent",
                  boxShadow: tab === n.id ? T.shadowSm : "none",
                }}>
                {n.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 md:px-8 py-10 md:py-14">
        {tab === "architect" && <Architect p={p} setP={setP} goFiles={() => setTab("files")} />}
        {tab === "files" && <FilesView p={p} />}
        {tab === "context" && <ContextAudit p={p} setP={setP} />}
        {tab === "remember" && <Remember p={p} setP={setP} />}
        {tab === "review" && <Review p={p} setP={setP} />}
        {tab === "recover" && <Recover />}
        {tab === "imprint" && <Imprint p={p} setP={setP} />}
      </main>

      <footer className="max-w-5xl mx-auto px-5 md:px-8 pb-12 flex items-center justify-between flex-wrap gap-3">
        <p className="text-xs" style={{ color: T.tertiary }}>
          Architect → Context Audit → Files → build → Review → ship. Imprint after every UI. Remember every session. Saved automatically on this device.
        </p>
        <button onClick={resetAll} className="text-xs focus:outline-none rounded px-1" style={{ color: T.bad }}>
          Reset project
        </button>
      </footer>
    </div>
  );
}
