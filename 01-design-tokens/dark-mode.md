# Design Tokens — Dark Mode

## Activation

Dark mode is toggled by setting `data-bs-theme="dark"` on the `<html>` element.

```html
<html data-bs-theme="dark">
```

For React Native, use a context provider that passes `theme: 'dark' | 'light'` to all components.

## Token Mapping

### Surfaces

| Light Token | Light Value | Dark Token | Dark Value |
|-------------|-------------|------------|------------|
| `--surface-bg` | `#ffffff` | `--surface-bg` | `#1e1e2d` |
| `--surface-secondary` | `#f8fafc` | `--surface-secondary` | `#252536` |
| `--surface-hover` | `#f1f5f9` | `--surface-hover` | `#2a2a3d` |
| `--surface-active` | `#e2e8f0` | `--surface-active` | `#323248` |
| `--surface-border` | `#e2e8f0` | `--surface-border` | `#323248` |
| `--surface-border-light` | `#f1f5f9` | `--surface-border-light` | `#2a2a3d` |

### Text

| Light Token | Light Value | Dark Token | Dark Value |
|-------------|-------------|------------|------------|
| `--text-primary` | `#1e293b` | `--text-primary` | `#e2e8f0` |
| `--text-secondary` | `#475569` | `--text-secondary` | `#94a3b8` |
| `--text-muted` | `#94a3b8` | `--text-muted` | `#64748b` |
| `--text-link` | `#3b82f6` | `--text-link` | `#60a5fa` |

### Shadows

| Light Token | Light Value | Dark Token | Dark Value |
|-------------|-------------|------------|------------|
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.04)` | `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.2)` |
| `--shadow-md` | `0 10px 25px -5px rgba(0,0,0,0.1)` | `--shadow-md` | `0 10px 25px -5px rgba(0,0,0,0.4)` |
| `--shadow-lg` | `0 25px 50px -12px rgba(0,0,0,0.15)` | `--shadow-lg` | `0 25px 50px -12px rgba(0,0,0,0.5)` |

### Component-Specific Mappings

#### Search Bar

| Element | Light | Dark |
|---------|-------|------|
| Wrap background | `#fff` | `#1e293b` |
| Wrap border | `#e2e8f0` | `#334155` |
| Input background | `#fff` | `#0f172a` |
| Input border | `#d1d5db` | `#475569` |
| Input text | `#1e293b` | `#e2e8f0` |
| Placeholder | `#9ca3af` | `#64748b` |
| Search icon | `#94a3b8` | `#64748b` |

#### Filter Tags

| Element | Light | Dark |
|---------|-------|------|
| Tag background | `#f3f4f6` | `#1e293b` |
| Tag border | `#e5e7eb` | `#334155` |
| Tag text | `#374151` | `#e2e8f0` |
| Tag hover bg | `#e5e7eb` | `#334155` |
| Label text | `#6b7280` | `#94a3b8` |

#### Skeleton Loaders

| Element | Light | Dark |
|---------|-------|------|
| Shimmer gradient | `#f3f4f6 → #e5e7eb → #f3f4f6` | `#1e293b → #334155 → #1e293b` |

#### Cards

Cards in dark mode should use `--surface-secondary` (`#252536`) as background with `--surface-border` (`#323248`) as border.

#### Tables

- Header text: `#94a3b8`
- Body text: `#e2e8f0`
- Row hover: `#2a2a3d`
- Border: `#323248`

## Implementation Notes

### Laravel Blade
Use CSS custom properties in `:root` and `[data-bs-theme="dark"]`. Components automatically adapt.

### React Native
Use a `ThemeProvider` with two objects:

```javascript
const lightTheme = {
  surfaceBg: '#ffffff',
  surfaceSecondary: '#f8fafc',
  // ... all tokens
};

const darkTheme = {
  surfaceBg: '#1e1e2d',
  surfaceSecondary: '#252536',
  // ... all tokens
};
```

Every styled component must read from the theme object. No hardcoded colors.
