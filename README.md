# Prime Design Blueprint

> **Canonical Source**: `pg_demosite` AdminLTE backend with modified `--prime-*` pastel design system.
>
> **Applies to**: `prime_ai` (main Laravel app), `primeapp` (mobile), `primeadmin` (mobile admin).

## Purpose

This directory contains the complete design specification extracted from the demo application. It is the single source of truth for all visual decisions across the Prime ecosystem.

## Structure

| Directory | Contents |
|-----------|----------|
| `01-design-tokens/` | Colors, typography, spacing, shadows, dark-mode mappings |
| `02-css-reference/` | Extracted CSS custom properties and component styles |
| `03-component-specs/` | Every reusable component — buttons, cards, badges, tables, forms, modals, toasts, empty states |
| `04-layout-patterns/` | Page layout, navbar, sidebar, responsive breakpoints |
| `05-animation-behavior/` | Animations, transitions, loading states, stagger patterns |
| `06-mobile-adaptation/` | Mobile design guide, React Native theme object, component mappings |
| `07-assets/` | Icon mapping and asset guidelines |
| `08-implementation/` | Platform-specific checklists and consistency rules |

## Core Principles

1. **Pastel First**: All UI surfaces use the `--prime-*` pastel palette. No harsh solid colors on cards, buttons, or badges.
2. **Consistent Radius**: `10px` for cards, `8px` for buttons/inputs, `6px` for badges, `50rem` for pills.
3. **Subtle Shadows Only**: `0 1px 3px rgba(0,0,0,0.04)` default, `0 4px 12px rgba(0,0,0,0.06)` on hover.
4. **Animations Must Be Optional**: Respect `prefers-reduced-motion`.
5. **Dark Mode Is Required**: Every component has a `[data-bs-theme="dark"]` or equivalent dark variant.
