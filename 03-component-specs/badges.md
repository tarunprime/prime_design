# Component Spec — Badges

## SS Badge

Badges use **gradient backgrounds** for a premium, tactile feel.

```css
.prime-badge {
  display: inline-block;
  padding: 0.35em 0.65em;
  font-size: 0.75em;
  font-weight: 500;
  line-height: 1;
  text-align: center;
  white-space: nowrap;
  vertical-align: baseline;
  border-radius: 6px;
  border: 1px solid transparent;
}
```

### Variants

| Class | Gradient | Text Color | Border |
|-------|----------|------------|--------|
| `prime-badge-primary` | `135deg, #e6f3ff → #b8d9ff` | `#2c5282` | `#90cdf4` |
| `prime-badge-success` | `135deg, #def7ec → #a7f3d0` | `#03543f` | `#9ae6b4` |
| `prime-badge-warning` | `135deg, #fef3c7 → #fde68a` | `#92400e` | `#fbd38d` |
| `prime-badge-danger` | `135deg, #fee2e2 → #fecaca` | `#991b1b` | `#fca5a5` |
| `prime-badge-info` | `135deg, #e9d8fd → #d6bcfa` | `#553c9a` | `#d6bcfa` |
| `prime-badge-secondary` | `135deg, #f3f4f6 → #e5e7eb` | `#4b5563` | `#d1d5db` |
| `prime-badge-purple` | `135deg, #f3ebff → #e9d8fd` | `#6b46c1` | `#d6bcfa` |
| `prime-badge-light` | `135deg, #f7fafc → #edf2f7` | `#4a5568` | `#e2e8f0` |

### Pill Variant

```css
.prime-badge-pill {
  border-radius: 50rem;
  padding: 0.5em 1em;
}
```

## Mobile Adaptation (React Native)

```javascript
const badgeStyles = {
  base: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  primary: {
    backgroundColor: '#e6f3ff',
    borderColor: '#90cdf4',
  },
  primaryText: {
    color: '#2c5282',
    fontSize: 11,
    fontWeight: '500',
  },
  // ... map all variants
  pill: {
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
};
```

> **Note**: React Native does not support CSS gradients on `border`. Use solid backgrounds or `linear-gradient` via `expo-linear-gradient` if needed.
