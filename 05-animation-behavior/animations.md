# Animation & Behavior — Animations

## Core Animation Philosophy

1. **Subtle and fast**: Most transitions are `0.15s–0.3s`
2. **Purposeful**: Every animation guides attention or provides feedback
3. **Optional**: Respect `prefers-reduced-motion`

## Keyframe Definitions

### Fade In Up (Page Content)

```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

### SS Fade In Up (Components)

```css
@keyframes prime-fade-in-up {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

### SS Fade In (Tags, Dropdowns)

```css
@keyframes ssFadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

### Toast Slide Up

```css
@keyframes toastSlideUp {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

### Toast Slide Down

```css
@keyframes toastSlideDown {
  from { opacity: 1; transform: translateY(0); }
  to   { opacity: 0; transform: translateY(20px); }
}
```

### Skeleton Shimmer

```css
@keyframes ssSkeletonShimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

## Applied Animations

| Element | Animation | Duration | Easing |
|---------|-----------|----------|--------|
| Page content | `fadeInUp` | `0.3s` | `ease-out` |
| Cards on load | `fadeInUp` staggered | `0.35s` | `ease-out` |
| SS components | `prime-fade-in-up` | `0.4s` | `ease` |
| Stagger children | `prime-fade-in-up` | `0.4s` | `ease` + delay |
| Filter tags | `ssFadeIn` | `0.2s` | `ease` |
| Toast enter | `toastSlideUp` | `0.3s` | `cubic-bezier(0.4,0,0.2,1)` |
| Toast exit | `toastSlideDown` | `0.25s` | `cubic-bezier(0.4,0,0.2,1)` |
| Skeleton loader | `ssSkeletonShimmer` | `1.5s` | `linear infinite` |
| Card hover | Shadow lift | `0.2s` | `ease` |
| Stat card hover | `translateY(-3px)` | `0.25s` | `ease` |
| Entity card hover | `translateX(4px)` | `0.2s` | `ease` |
| Mini stat hover | `translateX(3px)` | `0.2s` | `ease` |
| Tab slider | `transform, width` | `0.35s` | `cubic-bezier(0.4,0,0.2,1)` |
| FAQ accordion | `max-height, opacity` | `0.4s` | `cubic-bezier(0.16,1,0.3,1)` |
| Floating CTA | `translateY, opacity` | `0.4s` | `cubic-bezier(0.16,1,0.3,1)` |
| Button press | `translateY(1px)` | `0.1s` | `ease` |

## Stagger System

### Page Card Stagger

```css
.app-content .row > [class*="col-"]:nth-child(1) > .card { animation-delay: 0s; }
.app-content .row > [class*="col-"]:nth-child(2) > .card { animation-delay: 0.05s; }
.app-content .row > [class*="col-"]:nth-child(3) > .card { animation-delay: 0.1s; }
.app-content .row > [class*="col-"]:nth-child(4) > .card { animation-delay: 0.15s; }
```

### SS Stagger

```css
.prime-stagger > *:nth-child(1) { animation-delay: 0.05s; }
.prime-stagger > *:nth-child(2) { animation-delay: 0.1s; }
.prime-stagger > *:nth-child(3) { animation-delay: 0.15s; }
.prime-stagger > *:nth-child(4) { animation-delay: 0.2s; }
.prime-stagger > *:nth-child(5) { animation-delay: 0.25s; }
.prime-stagger > *:nth-child(6) { animation-delay: 0.3s; }
.prime-stagger > *:nth-child(7) { animation-delay: 0.35s; }
.prime-stagger > *:nth-child(8) { animation-delay: 0.4s; }
```

## Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  .tabs-scroll-wrapper .tab-slider { transition: none !important; }
  .prime-card { transition: none !important; }
  .stat-card { transition: none !important; }
}
```

## React Native Animation

Use `Animated` API or `react-native-reanimated`:

```javascript
// Fade in up
const fadeInUp = (value) =>
  Animated.timing(value, {
    toValue: 1,
    duration: 300,
    easing: Easing.out(Easing.quad),
    useNativeDriver: true,
  });

// Stagger children
const staggerDelay = index => index * 50;
```
