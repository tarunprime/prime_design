# Component Spec — Cards

## SS Card

The primary container component for all content blocks.

```css
.prime-card {
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid var(--prime-card-border) !important;
  background-color: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: all 0.2s ease;
}

.prime-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}
```

### Card Header

```css
.prime-card-header {
  background-color: var(--prime-card-header-bg) !important;
  padding: 12px 16px;
  border-bottom: 1px solid var(--prime-card-border);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.prime-card-header h6,
.prime-card-header h5 {
  margin: 0;
  font-weight: 600;
  font-size: 0.95rem;
}
```

### Card Body

```css
.prime-card-body {
  padding: 16px;
}
```

### Header Color Variants

Apply a tinted background to the card header for semantic grouping.

| Class | Background |
|-------|------------|
| `prime-card-header-primary` | `#e6f3ff` |
| `prime-card-header-success` | `#def7ec` |
| `prime-card-header-warning` | `#fef3c7` |
| `prime-card-header-danger` | `#fee2e2` |
| `prime-card-header-info` | `#e9d8fd` |

## Stat Card

Large metric display card. Used on dashboards and overview pages.

```css
.stat-card {
  border-radius: 10px;
  position: relative;
  display: block;
  margin-bottom: 0;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  min-height: 130px;
  padding: 16px;
  transition: all 0.25s ease;
  border-left: 4px solid transparent;
  overflow: hidden;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.stat-card .stat-icon-wrap {
  position: absolute;
  top: 16px;
  right: 16px;
  opacity: 0.15;
  z-index: 1;
  font-size: 3.2rem;
}

.stat-card .stat-value {
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0 0 4px 0;
  white-space: nowrap;
  line-height: 1.2;
}

.stat-card .stat-label {
  font-size: 0.9rem;
  font-weight: 500;
  margin: 0 0 6px 0;
  opacity: 0.9;
}

.stat-card .stat-sub {
  font-size: 0.75rem;
  font-weight: 400;
  opacity: 0.7;
  margin-top: -2px;
}

.stat-card .stat-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 16px;
  text-align: center;
  background-color: rgba(255, 255, 255, 0.5);
  margin: 12px auto 0;
  font-size: 0.82rem;
  font-weight: 600;
  transition: all 0.2s ease;
  width: 90%;
  max-width: 100%;
  border-radius: 20px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(4px);
  cursor: pointer;
}
```

### Stat Card Color Variants

| Class | Background | Text | Border-Left |
|-------|------------|------|-------------|
| `bg-primary` | `#e6f3ff` | `#2c5282` | `#4299e1` |
| `bg-success` | `#def7ec` | `#03543f` | `#10b981` |
| `bg-warning` | `#fef3c7` | `#92400e` | `#f59e0b` |
| `bg-danger` | `#fee2e2` | `#991b1b` | `#dc2626` |
| `bg-info` | `#e9d8fd` | `#553c9a` | `#9f7aea` |
| `bg-secondary` | `#f3f4f6` | `#4b5563` | `#6b7280` |
| `bg-indigo` | `#e0e7ff` | `#3730a3` | `#6366f1` |
| `bg-orange` | `#ffedd5` | `#9a3412` | `#d97706` |

## Mini Stat Card

Compact version for tight spaces.

```css
.prime-stat-mini {
  padding: 14px;
  border-radius: 10px;
  height: 100%;
  transition: all 0.2s ease;
}

.prime-stat-mini:hover {
  transform: translateX(3px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.04);
}
```

## Entity Card

List item card with hover slide effect.

```css
.prime-entity-card {
  transition: all 0.2s ease;
  border: 1px solid transparent;
  border-radius: 10px;
  padding: 10px 12px;
}

.prime-entity-card:hover {
  transform: translateX(4px);
  border-color: var(--prime-card-border);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.03);
}
```

## Mobile Adaptation

- **Stat cards**: Reduce min-height to `110px`, stat-value to `1.5rem`.
- **Cards**: Full width on mobile, maintain `10px` radius.
- **Entity cards**: Maintain hover translate but reduce to `2px`.
