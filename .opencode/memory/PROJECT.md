# Design — UI/UX Design System Overview

## Purpose
Canonical source of design tokens, component specifications, layout patterns, and visual guidelines for all Prime Gurukul projects.

## Structure

```
design/
├── 01-design-tokens/         ← Colors, typography, spacing, dark mode
│   ├── colors.md             ← Brand colors, pastel palette, surfaces, shadows
│   ├── typography.md         ← Font families, type scales (web + mobile)
│   ├── spacing.md            ← 4px base unit, component spacing, containers
│   └── dark-mode.md          ← Dark mode color mappings
├── 02-css-reference/         ← Extracted CSS custom properties
├── 03-component-specs/       ← Buttons, cards, badges, tables, forms, modals, toasts
├── 04-layout-patterns/       ← Page layouts, navbar, sidebar, responsive
├── 05-animation-behavior/    ← Animations, transitions, loading states
├── 06-mobile-adaptation/     ← Mobile design guide, RN theme object
├── 07-assets/                ← Icon mapping and asset guidelines
├── 08-implementation/        ← Platform checklists, consistency rules
├── 09-screenshots/           ← Web app screenshots
└── 10-mobile-app-screenshot-reference/  ← Mobile app screenshots
```

## Key Principles
1. **Pastel First** — All UI surfaces use `--prime-*` pastel palette
2. **Consistent Radius** — 10px cards, 8px buttons, 6px badges
3. **Subtle Shadows** — 0 1px 3px rgba(0,0,0,0.04) default
4. **Dark Mode Required** — Every component has a dark variant
5. **Animations Optional** — Respect `prefers-reduced-motion`

## Where Design Tokens Are Used
| Project | Implementation |
|---------|---------------|
| `prime_ai` | CSS variables in AdminLTE (--prime-* pastels) |
| `primeapp` | `constants/theme.ts` — Colors, Spacing, Typography, Shadows |
| `primeadmin` | `constants/theme.ts` — extended with PastelPalette, header/card tokens |

## Design Token Reference (abridged)
See `.opencode/memory/DESIGN_SYSTEM.md` at the workspace root for the complete shared design tokens.
