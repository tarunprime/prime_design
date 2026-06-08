# Component Spec — Empty States

## SS Empty State

Displayed when a list, table, or section has no data.

```css
.prime-empty-state {
  text-align: center;
  padding: 40px 20px;
}

.prime-empty-state-icon {
  font-size: 3rem;
  opacity: 0.3;
  margin-bottom: 12px;
}

.prime-empty-state-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #4a5568;
  margin-bottom: 6px;
}

.prime-empty-state-desc {
  font-size: 0.9rem;
  color: #718096;
  margin-bottom: 16px;
}
```

## Dark Mode

| Element | Light | Dark |
|---------|-------|------|
| Icon | `#4a5568` at 30% opacity | `#e2e8f0` at 30% opacity |
| Title | `#4a5568` | `#e2e8f0` |
| Description | `#718096` | `#94a3b8` |

## React Native

```javascript
const emptyStateStyles = {
  container: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  icon: {
    fontSize: 48,
    opacity: 0.3,
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4a5568',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#718096',
    textAlign: 'center',
    marginBottom: 16,
    maxWidth: 320,
  },
};
```

## Guidelines

- Always include an icon (Bootstrap Icon or FontAwesome)
- Provide a clear title explaining the empty state
- Add a description with guidance on how to populate data
- Include a primary action button (e.g., "Create First Item") when appropriate
- Use `prime-empty-state` inside a card or table wrap, not as a full-page overlay
