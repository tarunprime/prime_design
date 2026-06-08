# Responsive Breakpoints

## Breakpoint Scale

| Name | Width | Usage |
|------|-------|-------|
| `xs` | ≤ 640px | Search filter wrapping, tight layouts |
| `sm` | ≤ 768px | **Primary mobile breakpoint** — major layout shifts |
| `md` | ≤ 1024px | Tablet adjustments, 2-column grids |
| `lg` | ≤ 1280px | Desktop standard |
| `xl` | > 1280px | Large desktop, wide tables |

## Behavior at sm (≤ 768px)

| Component | Desktop | Mobile |
|-----------|---------|--------|
| Breadcrumb | Visible | Hidden |
| Filter bar | Horizontal flex | Vertical stack, full width |
| Stat cards | 4-column | 2-column |
| Stat value | `1.8rem` | `1.5rem` |
| Search bar inner gap | `10px` | `8px` |
| Select wrap | `flex: 0 0 140px` | `flex: 1 1 120px` |
| Sidebar | Fixed left | Drawer overlay |
| Modal | Centered, ~500px | Full-screen / bottom sheet |
| Toast | Bottom-right | Top, full width |
| Table | Full grid | Horizontal scroll or card list |

## CSS Media Queries

```css
@media (max-width: 768px) {
  .page-header-card .breadcrumb { display: none; }
  
  .prime-filter-bar {
    flex-direction: column;
    align-items: stretch;
  }
  .prime-filter-bar > * {
    width: 100% !important;
  }
  
  .stat-card {
    min-height: 110px;
    padding: 14px 12px;
  }
  .stat-card .stat-value {
    font-size: 1.5rem;
  }
  
  .search-bar-inner {
    gap: 8px;
  }
  .search-bar-select-wrap {
    flex: 1 1 120px;
  }
}
```

## React Native Considerations

React Native does not use media queries. Use:
- `Dimensions` API for orientation changes
- `useWindowDimensions` hook for responsive values
- Platform-specific files: `Component.ios.js` / `Component.android.js`
- Flexbox for all layouts — never hardcode widths
