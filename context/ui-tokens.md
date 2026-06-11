# UI Tokens

<!-- Updated: 2026-06-10 -->
<!-- Source: /imprint, /review, /architect -->

This file defines the design token values for this project. Every UI component must use these tokens. No hardcoded colors, spacing, or typography values.

## Purpose

Design tokens are the single source of truth for visual values. When a color changes, it changes in one place. When spacing is adjusted, every component responds.

This file is the reference that `/imprint` captures against and `/review` validates. If a component uses a value not defined here, it is a violation.

## Color Tokens

### Define your color tokens below

| Token Name | CSS Variable / Class | Value | Usage |
| ---------- | -------------------- | ----- | ----- |
| `--color-primary` | `bg-primary` | | Primary brand color |
| `--color-primary-hover` | `bg-primary-hover` | | Primary hover state |
| `--color-secondary` | `bg-secondary` | | Secondary actions |
| `--color-surface` | `bg-surface` | | Card and panel backgrounds |
| `--color-surface-raised` | `bg-surface-raised` | | Elevated surfaces |
| `--color-background` | `bg-background` | | Page background |
| `--color-border` | `border-default` | | Default borders |
| `--color-border-subtle` | `border-subtle` | | Subtle borders |
| `--color-text-primary` | `text-primary` | | Primary text |
| `--color-text-secondary` | `text-secondary` | | Secondary text |
| `--color-text-muted` | `text-muted` | | Muted / disabled text |
| `--color-error` | `bg-error` | | Error states |
| `--color-success` | `bg-success` | | Success states |
| `--color-warning` | `bg-warning` | | Warning states |

## Spacing Tokens

| Token Name | Value | Usage |
| ---------- | ----- | ----- |
| `space-xs` | `0.25rem` | Tight internal padding |
| `space-sm` | `0.5rem` | Small gaps |
| `space-md` | `1rem` | Default padding and gaps |
| `space-lg` | `1.5rem` | Section padding |
| `space-xl` | `2rem` | Large section spacing |
| `space-2xl` | `3rem` | Page-level spacing |

## Typography Tokens

| Token Name | Value | Usage |
| ---------- | ----- | ----- |
| `text-xs` | `0.75rem` | Captions, metadata |
| `text-sm` | `0.875rem` | Secondary text, labels |
| `text-base` | `1rem` | Body text |
| `text-lg` | `1.125rem` | Subheadings |
| `text-xl` | `1.25rem` | Section headings |
| `text-2xl` | `1.5rem` | Page headings |
| `text-3xl` | `1.875rem` | Hero / display headings |

| Token Name | Value | Usage |
| ---------- | ----- | ----- |
| `font-normal` | `400` | Body text |
| `font-medium` | `500` | Emphasis, labels |
| `font-semibold` | `600` | Headings |
| `font-bold` | `700` | Strong emphasis |

## Border Tokens

| Token Name | Value | Usage |
| ---------- | ----- | ----- |
| `border-sm` | `1px` | Default borders |
| `border-md` | `2px` | Active / focus borders |
| `radius-sm` | `0.25rem` | Small elements (badges) |
| `radius-md` | `0.5rem` | Buttons, inputs |
| `radius-lg` | `0.75rem` | Cards, panels |
| `radius-xl` | `1rem` | Modals, dialogs |
| `radius-full` | `9999px` | Pills, avatars |

## Shadow Tokens

| Token Name | Value | Usage |
| ---------- | ----- | ----- |
| `shadow-sm` | | Subtle elevation |
| `shadow-md` | | Cards and panels |
| `shadow-lg` | | Modals and popovers |

## How to Use This File

1. **When building UI** (`/imprint`): Every class used in a component must resolve to a token defined here. If you need a value that does not exist, add the token here first.

2. **When reviewing** (`/review`): Flag any hardcoded hex values, raw color classes, or non-token values as Important severity.

3. **When auditing** (`/imprint audit`): The audit compares all component values against these tokens. Conflicts and hardcoded values are listed in the audit report.

## Rules

- No hardcoded color values in component code — always use token classes
- No arbitrary spacing values — use the spacing scale
- If a token is missing, add it here before using it in a component
- Tokens are project-wide — do not create component-specific tokens without documenting why
