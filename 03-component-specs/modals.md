# Component Spec — Modals

## Modal Container

Uses Bootstrap 5 `.modal.fade` with custom overrides.

```css
.modal-content {
  border-radius: 12px;
  border: 1px solid var(--prime-card-border);
  box-shadow: var(--shadow-lg);
}

.modal-header {
  padding: 14px 20px;
  border-bottom: 1px solid var(--prime-card-border);
}

.modal-title {
  font-size: 1rem;
  font-weight: 600;
}

.modal-body {
  padding: 20px;
}

.modal-footer {
  padding: 14px 20px;
  border-top: 1px solid var(--prime-card-border);
}
```

## Segmented Footer Button Group

Modal action buttons are grouped in a segmented container.

```css
.modal-footer .form-footer-group {
  display: inline-flex;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
}

.modal-footer .form-footer-btn {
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

.modal-footer .form-footer-btn:hover:first-child {
  color: #dc2626;
  background: #fef2f2;
}

.modal-footer .form-footer-btn:hover:last-child {
  color: #059669;
  background: #ecfdf5;
}
```

## Mobile Adaptation

On mobile (≤ 768px):
- Modal becomes full-screen or near-full-screen (`margin: 1rem`)
- Border-radius on top corners only (sheet style)
- Footer buttons stack vertically with full width

## React Native

Use `@gorhom/bottom-sheet` or React Native's built-in `Modal`:

```javascript
const modalStyles = {
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
};
```
