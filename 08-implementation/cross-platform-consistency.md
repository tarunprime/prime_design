# Cross-Platform Consistency Rules

## Non-Negotiables

These rules apply to **all platforms** (Laravel Blade, React Native iOS, React Native Android).

### 1. Color Palette

- [ ] **Only** use colors from `01-design-tokens/colors.md`
- [ ] Never introduce new brand colors without updating the design tokens
- [ ] All semantic colors (primary, success, warning, danger, info, secondary) use the **pastel** variant for backgrounds
- [ ] Solid brand colors (`#6673fc`) are reserved for: focus rings, active nav items, primary solid buttons (rare), search button

### 2. Border Radius

| Element | Radius |
|---------|--------|
| Cards | `10px` |
| Buttons | `8px` |
| Inputs | `8px` (search), `6px` (filter) |
| Badges | `6px` |
| Pills | `999px` / `50rem` |
| Modals / Bottom Sheets | `12px` (desktop), `16px` top (mobile) |
| Stat cards | `10px` |
| Entity cards | `10px` |
| Toast | `10px` |

### 3. Shadows

| Context | Light Mode | Dark Mode |
|---------|------------|-----------|
| Default card | `0 1px 3px rgba(0,0,0,0.04)` | `0 1px 3px rgba(0,0,0,0.2)` |
| Card hover | `0 4px 12px rgba(0,0,0,0.06)` | `0 4px 12px rgba(0,0,0,0.25)` |
| Dropdown / Modal | `0 10px 25px -5px rgba(0,0,0,0.1)` | `0 10px 25px -5px rgba(0,0,0,0.4)` |
| Toast / Overlay | `0 25px 50px -12px rgba(0,0,0,0.15)` | `0 25px 50px -12px rgba(0,0,0,0.5)` |

### 4. Spacing

- [ ] Base unit is `4px`
- [ ] Standard padding inside cards: `16px`
- [ ] Card header padding: `12px 16px`
- [ ] Button padding: `8px 16px`
- [ ] Table cell padding: `10px 24px 10px 16px`
- [ ] Gap between related elements: `10px`
- [ ] Gap between sections: `1.25rem` (20px)

### 5. Typography

- [ ] Page title: 1rem, weight 700, letter-spacing -0.01em
- [ ] Card title: 0.95rem, weight 600
- [ ] Body text: 0.9rem, weight 400
- [ ] Caption / table header: 0.8rem, weight 600
- [ ] Button text: 0.85rem, weight 500
- [ ] Stat value: 1.8rem (desktop) / 28px (mobile), weight 700

### 6. Animations

- [ ] Default transition: `0.15s ease`
- [ ] Card hover: `0.2s ease`
- [ ] Page enter: `0.3s ease-out`
- [ ] Toast enter/exit: `0.3s / 0.25s cubic-bezier(0.4,0,0.2,1)`
- [ ] Skeleton shimmer: `1.5s linear infinite`
- [ ] All animations must respect `prefers-reduced-motion`

### 7. Iconography

- [ ] Use **FontAwesome 6 Free** as canonical icon set
- [ ] Icon sizes: navbar 20px, buttons 14px, toasts 18px, empty state 48px
- [ ] Same icon name across all platforms (where vector library supports it)

## Platform-Specific Exceptions

| Rule | Desktop (Blade) | Mobile (RN) |
|------|-----------------|-------------|
| Tables | Full `<table>` | `<FlatList>` of cards |
| Modals | Centered overlay | Bottom sheet |
| Sidebar | Fixed left panel | Drawer + bottom tabs |
| Filter bar | Inline horizontal | Collapsed button → bottom sheet |
| Toasts | Bottom-right | Top full-width |
| Hover effects | Shadow lift, translate | Not applicable (use active opacity) |
| Touch target | Mouse pointer | 44px minimum |
| Scroll | Vertical page | `ScrollView` / `FlatList` |
| Forms | Multi-column | Single column |
| Pagination | Page numbers | Infinite scroll |

## Naming Convention

| Platform | Component Prefix | CSS Class Prefix |
|----------|------------------|------------------|
| Laravel Blade | `<x-ss.*>` | `prime-*` |
| React Native | `<SS*>` or `<Prime*>` | N/A (StyleSheet objects) |

## Update Protocol

When the design system changes:

1. Update the source file in `primeworkspace/design/`
2. Update `02-css-reference/variables.css`
3. Update `06-mobile-adaptation/react-native-theme.js`
4. Update `06-mobile-adaptation/react-native-styles.ts`
5. Update all platform implementations
6. Document the change in `CHANGELOG.md` (create if not exists)
