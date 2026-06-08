# Animation & Behavior — Loading States

## Skeleton Loader

Used while data is fetching. Mimics the structure of the final content.

```css
.prime-skeleton-wrap {
  padding: 16px;
}

.prime-skeleton-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
}

.prime-skeleton-cell {
  height: 14px;
  border-radius: 6px;
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: ssSkeletonShimmer 1.5s infinite;
}

.prime-skeleton-cell-sm  { width: 40px; }
.prime-skeleton-cell-md  { width: 120px; }
.prime-skeleton-cell-lg  { width: 200px; }
.prime-skeleton-cell-xl  { width: 280px; }

.prime-skeleton-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(90deg, #f3f4f6 25%, #e5e7eb 50%, #f3f4f6 75%);
  background-size: 200% 100%;
  animation: ssSkeletonShimmer 1.5s infinite;
  flex-shrink: 0;
}
```

### Dark Mode Skeleton

```css
[data-bs-theme="dark"] .prime-skeleton-cell,
[data-bs-theme="dark"] .prime-skeleton-avatar {
  background: linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%);
  background-size: 200% 100%;
}
```

## React Native Skeleton

Use `react-native-skeleton-placeholder` or custom:

```javascript
const SkeletonLoader = () => (
  <View style={skeletonStyles.row}>
    <View style={skeletonStyles.avatar} />
    <View style={[skeletonStyles.cell, { width: 200 }]} />
  </View>
);

const skeletonStyles = {
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  cell: {
    height: 14,
    borderRadius: 6,
    backgroundColor: '#e5e7eb',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e5e7eb',
  },
};
```

## Loading Patterns

| Scenario | Pattern | Duration |
|----------|---------|----------|
| Page initial load | Skeleton loader matching content structure | Until data arrives |
| Table refresh | Skeleton rows in table body | Until data arrives |
| Card dashboard | Skeleton stat cards + skeleton table | Until data arrives |
| Button action | Disabled state + spinner icon | Until action completes |
| Form submission | Button loading state + overlay | Until response |
| Infinite scroll | Spinner at bottom of list | Until next page loads |

## Button Loading State

```css
.prime-btn-loading {
  opacity: 0.7;
  pointer-events: none;
  position: relative;
}

.prime-btn-loading::after {
  content: '';
  width: 14px;
  height: 14px;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
```

## React Native Button Loading

```javascript
const ButtonLoading = () => (
  <View style={[buttonStyles.base, buttonStyles.primary, { opacity: 0.7 }]}>
    <ActivityIndicator size="small" color="#2c5282" />
    <Text style={buttonStyles.primaryText}>Loading...</Text>
  </View>
);
```
