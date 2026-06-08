# Component Spec — Buttons

## SS Button System (Primary)

All buttons use the pastel color system. No solid brand colors on standard buttons.

### Base Styles

```css
.prime-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 16px;
  font-size: 0.85rem;
  font-weight: 500;
  border-radius: 8px;
  height: 38px;
  transition: all 0.15s ease;
  cursor: pointer;
  border: 1px solid transparent;
  text-decoration: none;
}
```

### Variants

| Variant | Background | Text | Border | Hover Background | Hover Text |
|---------|------------|------|--------|------------------|------------|
| `prime-btn-primary` | `#e6f3ff` | `#2c5282` | `#b8d9ff` | `#b8d9ff` | `#1a365d` |
| `prime-btn-secondary` | `#f3f4f6` | `#4b5563` | `#d1d5db` | `#e5e7eb` | `#1f2937` |
| `prime-btn-success` | `#def7ec` | `#03543f` | `#9ae6b4` | `#9ae6b4` | `#064e3b` |
| `prime-btn-danger` | `#fee2e2` | `#991b1b` | `#fecaca` | `#fecaca` | `#7f1d1d` |
| `prime-btn-outline-primary` | transparent | `#2c5282` | `#b8d9ff` | `#e6f3ff` | `#2c5282` |
| `prime-btn-outline-danger` | transparent | `#991b1b` | `#fecaca` | `#fee2e2` | `#991b1b` |

### Action Button (Prominent)

```css
.prime-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.15s;
  cursor: pointer;
  border: 1px solid transparent;
}
```

### Search Button Group (`sb-btn-group`)

A segmented button group for table action bars.

```css
.sb-btn-group {
  display: inline-flex;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}

.sb-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 38px;
  padding: 0 14px;
  background: transparent;
  border: none;
  border-right: 1px solid #e5e7eb;
  color: #4b5563;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.15s ease;
  white-space: nowrap;
  cursor: pointer;
}

.sb-btn:last-child { border-right: none; }
.sb-btn:hover { background: #f3f4f6; color: #374151; }
.sb-btn:active { background: #e5e7eb; }
.sb-btn-icon { padding: 0; width: 38px; }
```

**Semantic hover tints**:
- `.sb-btn-search:hover` → `#0369a1` text, `#e0f2fe` bg
- `.sb-btn-reset:hover` → `#ea580c` text, `#fff7ed` bg
- `.sb-btn-create:hover` → `#059669` text, `#ecfdf5` bg
- `.sb-btn-archive:hover` → `#475569` text, `#f1f5f9` bg

### Form Footer Button Group

Compact segmented group for create/edit form actions.

```css
.form-footer-group {
  display: inline-flex;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #fff;
}

.form-footer-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 14px;
  height: 32px;
  background: transparent;
  border: none;
  border-right: 1px solid #e5e7eb;
  color: #6b7280;
  font-size: 0.85rem;
  font-weight: 500;
  transition: all 0.15s ease;
  cursor: pointer;
}

.form-footer-btn:hover:first-child { color: #dc2626; background: #fef2f2; }
.form-footer-btn:hover:last-child  { color: #059669; background: #ecfdf5; }
```

## Mobile Adaptation (React Native)

```javascript
const buttonStyles = {
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    minHeight: 38,
  },
  primary: {
    backgroundColor: '#e6f3ff',
    borderColor: '#b8d9ff',
  },
  primaryText: {
    color: '#2c5282',
    fontSize: 13,
    fontWeight: '500',
  },
  // ... map all variants
};
```

## Accessibility

- Focus-visible: `outline: 2px solid var(--primary); outline-offset: 2px; box-shadow: 0 0 0 4px rgba(102,115,252,0.15);`
- Minimum touch target on mobile: `44px × 44px`
