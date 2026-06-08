# Design Tokens — Spacing

## Base Unit

The base unit is **4px**. All spacing values should be multiples of 4px for consistency.

## Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `space-1` | `4px` | Icon gaps, tight padding |
| `space-2` | `8px` | Button gaps, small padding |
| `space-3` | `12px` | Card header padding (vertical) |
| `space-4` | `16px` | Card body padding, standard padding |
| `space-5` | `20px` | Modal padding, section padding |
| `space-6` | `24px` | Table cell padding (right) |
| `space-8` | `32px` | Large gaps between sections |
| `space-10` | `40px` | Empty state padding |

## Component Spacing

### Cards
- Outer border-radius: `10px`
- Header padding: `12px 16px`
- Body padding: `16px`
- Shadow: `0 1px 3px rgba(0,0,0,0.04)`
- Hover shadow: `0 4px 12px rgba(0,0,0,0.06)`

### Buttons
- Padding: `8px 16px`
- Height: `38px` (standard), `32px` (compact/form-footer), `36px` (filter inputs)
- Border-radius: `8px`
- Gap (icon + text): `6px`

### Badges
- Padding: `0.35em 0.65em` (standard), `0.5em 1em` (pill)
- Border-radius: `6px` (standard), `50rem` (pill)

### Inputs
- Height: `38px`
- Padding: `8px 12px`
- Border-radius: `6px` (filter), `8px` (search bar)
- Border: `1px solid #e2e8f0`
- Focus shadow: `0 0 0 0.2rem rgba(66,153,225,0.12)`

### Tables
- Header cell padding: `10px 24px 10px 16px`
- Body cell padding: `10px 24px 10px 16px`
- Border-bottom: `1px solid #e5e7eb` (header), `1px solid #f3f4f6` (body rows)

### Stat Cards
- Padding: `16px`
- Min-height: `130px` (desktop), `110px` (mobile)
- Border-left: `4px solid` (semantic color)
- Border-radius: `10px`

### Filter Bar
- Padding: `12px 16px`
- Gap: `10px`
- Border-radius: `10px`
- Margin-bottom: `1.25rem`

### Search Bar
- Padding: `12px 16px`
- Gap: `10px`
- Border-radius: `10px`

### Empty State
- Padding: `40px 20px`
- Icon size: `3rem`
- Max description width: `320px`

## Container Spacing

| Context | Padding / Margin |
|---------|-----------------|
| Page content | `1rem 0.75rem` |
| App content header | `1rem 0.75rem 0.2rem 0.75rem` |
| Row gutter | `g-3` (1rem) default |
| Card grid gap | `1rem` |

## Mobile Adaptation

On screens ≤ 768px:
- Filter bar stacks vertically (`flex-direction: column`)
- Filter bar children become full width
- Stat card min-height reduces to `110px`
- Search bar inner gap reduces to `8px`
