# Mobile Design Guide

## Principle

> Match the **backend dashboard visuals** from the demo app, but adapt every pattern for mobile ergonomics, touch targets, and screen real estate.

## Platform Coverage

- `primeapp` — Student/Parent mobile app
- `primeadmin` — Admin/Teacher mobile app

Both apps share the same design system but may have different feature sets.

## Key Adaptations

### 1. Cards

- **Desktop**: Multi-column grid, `16px` padding, hover lift
- **Mobile**: Full-width stack, `12px` padding, tap to open detail
- **Radius**: Keep `10px` on all cards

### 2. Tables → Card Lists

- **Desktop**: Full data table with sortable headers
- **Mobile**: Replace with `FlatList` of `prime-entity-card` items
- Each row becomes a card with key info + action button

### 3. Filter Bar

- **Desktop**: Horizontal inline bar with inputs + buttons
- **Mobile**: 
  - Collapse into a single "Filter" button
  - Tap opens a bottom sheet with filter options
  - Active filters shown as horizontal scrollable chips

### 4. Search

- **Desktop**: Inline search input in table header
- **Mobile**: 
  - Pull-to-refresh triggers search refresh
  - Search bar sticky at top of screen
  - Debounce at `300ms`

### 5. Stat Cards

- **Desktop**: 4-column grid, large numbers
- **Mobile**: 2-column grid, reduce font size
- **Tap behavior**: Navigate to detail view

### 6. Sidebar → Bottom Tab Bar + Drawer

- **Desktop**: Fixed sidebar with treeview navigation
- **Mobile**:
  - Primary nav: Bottom tab bar (3–5 items max)
  - Secondary nav: Hamburger drawer for less-used screens
  - Contextual actions: Floating Action Button (FAB)

### 7. Modals → Bottom Sheets

- **Desktop**: Centered modal overlay
- **Mobile**: Bottom sheet that slides up from bottom
- **Sheet height**: `70%` of screen or content height
- **Dismiss**: Swipe down or tap scrim

### 8. Toasts

- **Desktop**: Bottom-right corner
- **Mobile**: Top of screen, full width with `12px` margin

### 9. Forms

- **Desktop**: Multi-column layout, inline validation
- **Mobile**: Single column, stepper for long forms
- **Input height**: `48px` minimum (touch target)
- **Spacing**: `16px` between fields

### 10. Empty States

- **Desktop**: Centered in card/table area
- **Mobile**: Centered in screen with larger illustration

## Touch Targets

| Element | Minimum Size |
|---------|-------------|
| Buttons | `44px × 44px` |
| List items | `48px` height |
| Icons | `40px × 40px` tap area |
| Inputs | `48px` height |
| Checkboxes | `44px × 44px` |

## Platform Differences

### iOS

- Use SF Pro Text / SF Pro Display
- Follow iOS Human Interface Guidelines for navigation
- Use `UIActionSheet` pattern for bottom sheets
- Status bar: Respect safe area insets

### Android

- Use Roboto
- Follow Material Design 3 guidelines
- Use `BottomSheetDialog` pattern
- Support system back button

## Screen Templates

### Dashboard Screen

```
┌─────────────────────────┐
│ Navbar (48px)           │
├─────────────────────────┤
│ [Stat] [Stat]           │ ← 2-col grid
│ [Stat] [Stat]           │
├─────────────────────────┤
│ [Search Bar]            │
├─────────────────────────┤
│ [Card List]             │ ← Scrollable
│   [Item]                │
│   [Item]                │
│   [Item]                │
└─────────────────────────┘
```

### List Screen

```
┌─────────────────────────┐
│ ← Title          [+]    │
├─────────────────────────┤
│ [Search________][Filter]│
│ [Tag] [Tag] [Clear]     │ ← Scrollable horizontal
├─────────────────────────┤
│ [Card Item]             │
│ [Card Item]             │ ← FlatList
│ [Card Item]             │
│ [Card Item]             │
└─────────────────────────┘
```

### Detail Screen

```
┌─────────────────────────┐
│ ← Title          [Edit] │
├─────────────────────────┤
│ [Info Card]             │
│ [Info Card]             │ ← Scrollable
│ [Data Card]             │
│ [Action Buttons]        │
└─────────────────────────┘
```
