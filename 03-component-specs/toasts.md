# Component Spec — Toasts

## Toast Container

Positioned bottom-right of the viewport.

## Toast Item

```css
.toast-item {
  border-radius: 10px;
  padding: 12px 16px;
  margin-bottom: 8px;
  box-shadow: var(--shadow-md);
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 280px;
  max-width: 400px;
}
```

### Toast Variants

| Type | Background | Border | Icon | Text |
|------|------------|--------|------|------|
| Success | `#def7ec` | `#10b981` | `bi-check-circle-fill` | `#03543f` |
| Error | `#fee2e2` | `#dc2626` | `bi-x-circle-fill` | `#991b1b` |
| Warning | `#fef3c7` | `#f59e0b` | `bi-exclamation-triangle-fill` | `#92400e` |
| Info | `#e6f3ff` | `#4299e1` | `bi-info-circle-fill` | `#2c5282` |

## Animations

```css
@keyframes toastSlideUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes toastSlideDown {
  from { opacity: 1; transform: translateY(0); }
  to   { opacity: 0; transform: translateY(20px); }
}

.toast-enter {
  animation: toastSlideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-exit {
  animation: toastSlideDown 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
```

## Mobile Adaptation

On mobile:
- Full width with `margin: 12px`
- Positioned at the **top** of the screen (not bottom)
- Reduce padding to `10px 14px`

## React Native

Use `react-native-toast-message` or a custom component:

```javascript
const toastStyles = {
  success: {
    backgroundColor: '#def7ec',
    borderLeftColor: '#10b981',
    borderLeftWidth: 4,
    borderRadius: 8,
    padding: 12,
  },
  successText: {
    color: '#03543f',
    fontSize: 13,
    fontWeight: '500',
  },
};
```

## Sound Effects

The demo app uses Web Audio API for toast sounds:
- Success: Pleasant chime
- Error: Low buzz
- Info: Neutral click

On mobile, use `react-native-sound` or haptic feedback (`Haptics.notificationAsync`) instead of audio.
