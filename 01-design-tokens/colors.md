# Design Tokens — Colors

## Brand Colors (Bootstrap Mapping)

| Token | Hex | Usage |
|-------|-----|-------|
| `--primary` | `#6673fc` | Primary actions, links, focus rings |
| `--secondary` | `#64748b` | Secondary text, muted elements |
| `--success` | `#3fcc7e` | Success states, positive indicators |
| `--info` | `#4abad2` | Info states, neutral highlights |
| `--warning` | `#facc15` | Warnings, attention needed |
| `--danger` | `#e44f56` | Errors, destructive actions |
| `--light` | `#f4f6f9` | Light backgrounds, subtle surfaces |
| `--dark` | `#222c3c` | Dark surfaces, inverse text |

## Pastel Design System (`--prime-*`)

These are the **canonical colors** for all UI components (cards, badges, buttons, tables).

### Backgrounds

| Token | Hex | Usage |
|-------|-----|-------|
| `--prime-bg-primary` | `#e6f3ff` | Primary-tinted cards, buttons, badges |
| `--prime-bg-success` | `#def7ec` | Success-tinted cards, buttons, badges |
| `--prime-bg-warning` | `#fef3c7` | Warning-tinted cards, buttons, badges |
| `--prime-bg-danger` | `#fee2e2` | Danger-tinted cards, buttons, badges |
| `--prime-bg-info` | `#e9d8fd` | Info-tinted cards, buttons, badges |
| `--prime-bg-secondary` | `#f3f4f6` | Neutral cards, buttons, badges |
| `--prime-bg-indigo` | `#e0e7ff` | Indigo accent cards |
| `--prime-bg-orange` | `#ffedd5` | Orange accent cards |

### Borders

| Token | Hex | Usage |
|-------|-----|-------|
| `--prime-border-primary` | `#4299e1` | Primary borders, left accents |
| `--prime-border-success` | `#10b981` | Success borders |
| `--prime-border-warning` | `#f59e0b` | Warning borders |
| `--prime-border-danger` | `#dc2626` | Danger borders |
| `--prime-border-info` | `#9f7aea` | Info borders |
| `--prime-border-secondary` | `#6b7280` | Neutral borders |
| `--prime-border-indigo` | `#6366f1` | Indigo borders |
| `--prime-border-orange` | `#d97706` | Orange borders |

### Text (on pastel backgrounds)

| Token | Hex | Usage |
|-------|-----|-------|
| `--prime-text-primary` | `#2c5282` | Text on primary bg |
| `--prime-text-success` | `#03543f` | Text on success bg |
| `--prime-text-warning` | `#92400e` | Text on warning bg |
| `--prime-text-danger` | `#991b1b` | Text on danger bg |
| `--prime-text-info` | `#553c9a` | Text on info bg |
| `--prime-text-secondary` | `#4b5563` | Text on secondary bg |
| `--prime-text-indigo` | `#3730a3` | Text on indigo bg |
| `--prime-text-orange` | `#9a3412` | Text on orange bg |
| `--prime-text-purple` | `#6b46c1` | Purple accent text |
| `--prime-text-muted` | `#6b7280` | Muted helper text |

### Surfaces

| Token | Hex | Light | Dark |
|-------|-----|-------|------|
| `--surface-bg` | `#ffffff` | `#1e1e2d` | Main page background |
| `--surface-secondary` | `#f8fafc` | `#252536` | Card/header backgrounds |
| `--surface-hover` | `#f1f5f9` | `#2a2a3d` | Row hover, menu hover |
| `--surface-active` | `#e2e8f0` | `#323248` | Active/selected state |
| `--surface-border` | `#e2e8f0` | `#323248` | Borders, dividers |
| `--surface-border-light` | `#f1f5f9` | `#2a2a3d` | Subtle borders |

### Text (on surfaces)

| Token | Hex | Light | Dark |
|-------|-----|-------|------|
| `--text-primary` | `#1e293b` | `#e2e8f0` | Headings, primary text |
| `--text-secondary` | `#475569` | `#94a3b8` | Body text |
| `--text-muted` | `#94a3b8` | `#64748b` | Placeholders, disabled |
| `--text-link` | `#3b82f6` | `#60a5fa` | Links |

## Structural Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--prime-card-border` | `#e5e7eb` | Card outer borders |
| `--prime-card-header-bg` | `#f9fafb` | Card header background |
| `--prime-table-header-bg` | `#ffffff` | Table header bg |
| `--prime-table-hover` | `#f9fafb` | Table row hover |
| `--prime-progress-track` | `#edf2f7` | Progress bar track |
| `--prime-input-border` | `#e2e8f0` | Input borders |
| `--prime-input-focus` | `#b8d9ff` | Input focus border |

## Shadow Scale

| Token | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.04)` | Cards, inputs |
| `--shadow-md` | `0 10px 25px -5px rgba(0,0,0,0.1)` | Dropdowns, modals |
| `--shadow-lg` | `0 25px 50px -12px rgba(0,0,0,0.15)` | Overlays, toasts |

**Dark mode shadows** use higher opacity: `0.2`, `0.4`, `0.5` respectively.
