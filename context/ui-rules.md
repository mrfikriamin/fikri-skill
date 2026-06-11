# UI Rules

<!-- Updated: 2026-06-10 -->
<!-- Source: /imprint, /review, /architect -->

This file defines the rules for building UI in this project. Not token values — those live in `ui-tokens.md`. This file defines patterns, constraints, and construction rules.

## Purpose

Two kinds of UI consistency exist: values (tokens) and patterns (rules). Tokens say "use this blue." Rules say "buttons always have this shape, these states, and this behavior." Both are needed.

This file is checked during `/imprint` (to capture patterns) and `/review` (to validate compliance).

## Component Construction Rules

### General

- Every component uses design tokens from `ui-tokens.md` — no exceptions
- Every component must be captured in `ui-registry.md` after building — run `/imprint`
- Components must not hardcode colors, spacing, or typography values
- Responsive behavior follows a mobile-first approach (define if different)

### Cards and Panels

- Background: Use the surface token
- Border: Use the border token
- Border radius: Use the radius token for cards
- Padding: Use the spacing token for section padding
- Shadow: Use the shadow token for elevation level

### Buttons

- Every button must have: default, hover, focus, active, disabled states
- Primary and secondary variants must be clearly distinguished
- Click targets must meet minimum accessible size
- Button text must use the typography token for labels

### Form Inputs

- Every input must have: default, focus, error, disabled states
- Label text must be associated with the input for accessibility
- Error messages must appear in a consistent position relative to the input
- Input border radius must match button border radius

### Typography

- Heading hierarchy must be semantic (h1 → h2 → h3, not based on visual size)
- Body text uses the base text token
- Truncation must be handled explicitly — never rely on overflow hidden alone
- Line heights must use the defined tokens

### Lists and Tables

- Row spacing must use spacing tokens
- Alternate row styling must follow the surface token pattern
- Empty states must be explicitly designed — never show a blank area

## Layout Rules

### Spacing Between Sections

- Sections use the large spacing token between them
- Components within sections use the medium spacing token
- Tight elements within components use the small spacing token

### Grid and Container

- Maximum content width must be defined and consistent
- Horizontal padding must be consistent across all pages
- Grid column counts must follow the defined breakpoint system

## Interaction Patterns

### Hover States

- Interactive elements must provide visual feedback on hover
- Hover must not change layout (no size changes that cause reflow)
- Use opacity or color token shifts for hover — not hardcoded values

### Focus States

- Focus rings must be visible and use the design token
- Focus must be keyboard-accessible
- Click-focused elements should show focus ring (define preferred behavior)

### Loading States

- Every data-dependent component must handle loading state
- Use skeleton placeholders (preferred) or spinners (consistent style)
- Loading state must not cause layout shift when content arrives

### Empty States

- Every list, table, or data display must handle the empty case
- Empty states must provide helpful guidance, not just "no data"
- Empty state styling must use muted text tokens

### Error States

- Error display must be visually distinct from normal state
- Error text must use the error color token
- Errors must be dismissible or auto-resolving where appropriate

## Accessibility Rules

- All interactive elements must be keyboard accessible
- Color must not be the only indicator of state — use icons or text labels as well
- Images must have alt text
- ARIA labels must be used where semantic HTML is insufficient
- Focus order must follow visual order

## Animation and Transition Rules

- Transitions should be subtle — define preferred duration
- No animation should impede interaction or task completion
- Respect `prefers-reduced-motion` media query
- Define which properties are acceptable to animate (typically opacity and transform)

## How to Use This File

1. **When building UI:** Follow these rules by default. If no rule covers what you need, establish one here before building differently.
2. **When capturing** (`/imprint`): Verify the captured component follows these rules. Flag violations.
3. **When reviewing** (`/review`): Check Layer 2 — flag any rule violations as Important severity.
4. **When auditing** (`/imprint audit`): Conflicts against these rules are included in the audit report.

## Rules

- These rules are enforced during review — not optional guidelines
- If a rule needs an exception, document the exception and the reason in the component's pattern notes
- New rules must be added here before a component breaks from convention
