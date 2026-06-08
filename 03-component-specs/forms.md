# Component Spec — Forms

## Inputs

### Standard Input

```css
.prime-filter-input,
.prime-filter-select {
  border: 1px solid var(--prime-input-border) !important;
  background-color: #ffffff;
  font-size: 0.85rem;
  height: 36px;
  border-radius: 6px;
}

.prime-filter-input:focus,
.prime-filter-select:focus {
  border-color: var(--prime-input-focus) !important;
  box-shadow: 0 0 0 0.2rem rgba(66, 153, 225, 0.12) !important;
}
```

### Search Bar Input

```css
.search-bar-input {
  padding-left: 36px;
  padding-right: 12px;
  height: 38px;
  font-size: 0.85rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  color: #1e293b;
}

.search-bar-input:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
}

.search-bar-input::placeholder {
  color: #9ca3af;
}
```

### Select

```css
.search-bar-select {
  height: 38px;
  font-size: 0.85rem;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #fff;
  color: #1e293b;
  padding-left: 12px;
  cursor: pointer;
}

.search-bar-select:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
}
```

## Form Switch (Status Toggle)

```css
.form-check-input {
  width: 1.2rem;
  height: 1.2rem;
  cursor: pointer;
}

.form-check-input:not(:checked) {
  background-color: #e5e7eb;
  border-color: #d1d5db;
}

.form-check-input:checked {
  background-color: var(--primary);
  border-color: var(--primary);
}

.form-check-input:focus {
  box-shadow: 0 0 0 0.15rem rgba(102, 115, 252, 0.35);
  border-color: var(--primary);
}

.form-check-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
```

## Mobile Adaptation (React Native)

```javascript
const inputStyles = {
  container: {
    height: 38,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    backgroundColor: '#fff',
    paddingHorizontal: 12,
    fontSize: 13,
    color: '#1e293b',
  },
  focused: {
    borderColor: '#6366f1',
  },
  placeholder: {
    color: '#9ca3af',
  },
};
```

## Accessibility

- All inputs must have associated labels
- Focus rings: `outline: 2px solid var(--primary); outline-offset: 2px;`
- Error states: border-color `#dc2626`, background `#fee2e2`
