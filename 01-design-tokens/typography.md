# Design Tokens — Typography

## Font Families

### Backend (AdminLTE)

| Token | Stack | Weights | Usage |
|-------|-------|---------|-------|
| Primary | `Source Sans 3`, sans-serif | 400, 600, 700 | All backend UI |
| Display | — | — | Use font-weight 700 with letter-spacing -0.01em for page titles |

> Source Sans 3 is loaded from CDN: `@fontsource/source-sans-3@5.0.12`

### Mobile (React Native)

| Token | iOS | Android | Usage |
|-------|-----|---------|-------|
| Primary | `SF Pro Text` | `Roboto` | All UI text |
| Display | `SF Pro Display` | `Roboto` (Medium/Bold) | Headers, stat values |
| Mono | `SF Mono` | `Roboto Mono` | Code, numbers, IDs |

> Use `system-ui` or platform defaults. Do **not** embed custom fonts unless necessary.

## Type Scale

| Role | Size | Weight | Line-Height | Letter-Spacing | Usage |
|------|------|--------|-------------|----------------|-------|
| Page Title | `1rem` (16px) | 700 | 1.2 | `-0.01em` | Page header, card titles |
| Section Title | `1.05rem` | 600 | 1.3 | 0 | Section dividers |
| Card Title | `0.95rem` | 600 | 1.3 | 0 | `prime-card-header h5/h6` |
| Body | `0.9rem` | 400 | 1.5 | 0 | Table cells, descriptions |
| Body Small | `0.85rem` | 400 | 1.4 | 0 | Buttons, inputs, labels |
| Caption | `0.8rem` | 500 | 1.3 | `0.03em` | Table headers, badges |
| Stat Value | `1.8rem` | 700 | 1.2 | 0 | Stat card numbers |
| Stat Label | `0.9rem` | 500 | 1.3 | 0 | Stat card labels |
| Stat Sub | `0.75rem` | 400 | 1.3 | 0 | Stat card meta |

## Mobile Type Scale (React Native)

| Role | Size | Weight | Usage |
|------|------|--------|-------|
| Screen Title | `20px` | `700` | Top navigation title |
| Card Title | `16px` | `600` | Card headers |
| Body | `14px` | `400` | Content, descriptions |
| Body Small | `13px` | `400` | Buttons, inputs |
| Caption | `12px` | `500` | Labels, timestamps |
| Stat Value | `28px` | `700` | Dashboard numbers |
| Stat Label | `13px` | `500` | Dashboard labels |

## Text Transform Rules

- **Table headers**: `none` (not uppercase). Font-weight 600, size 0.8rem.
- **Filter tags label**: `uppercase`, letter-spacing 0.3px.
- **Badges**: `none`.
- **Buttons**: `none`.

## Color Application

| Element | Light Mode | Dark Mode |
|---------|------------|-----------|
| Headings | `#1e293b` | `#e2e8f0` |
| Body text | `#374151` | `#e2e8f0` |
| Muted text | `#94a3b8` | `#64748b` |
| Links | `#3b82f6` | `#60a5fa` |
| Table header text | `#6b7280` | `#94a3b8` |
| Table body text | `#374151` | `#e2e8f0` |
| Placeholder | `#9ca3af` | `#64748b` |
