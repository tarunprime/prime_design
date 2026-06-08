# Layout Pattern — Sidebar

## Sidebar Structure

Although the demo app uses a **sidebar-less layout**, the sidebar component exists and is used in other contexts.

```css
.app-sidebar {
  width: 250px;
  background: var(--surface-secondary);
  border-right: 1px solid var(--surface-border);
  display: flex;
  flex-direction: column;
}

.app-sidebar .brand-link {
  padding: 12px 16px;
  border-bottom: 1px solid var(--surface-border);
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.app-sidebar .brand-link .brand-text {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
}
```

## Nav Tree

```css
.nav-sidebar .nav-item .nav-link {
  padding: 10px 16px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
  border-radius: 8px;
  margin: 2px 8px;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.15s ease;
}

.nav-sidebar .nav-item .nav-link:hover {
  background-color: var(--surface-hover);
  color: var(--primary);
}

.nav-sidebar .nav-item .nav-link.active {
  background-color: var(--prime-bg-primary);
  color: var(--prime-text-primary);
}

.nav-sidebar .nav-icon {
  font-size: 1rem;
  width: 20px;
  text-align: center;
}
```

## Treeview (Nested Menu)

```css
.nav-treeview .nav-link {
  padding-left: 40px;
  font-size: 0.85rem;
}
```

## Mobile Adaptation

On mobile:
- Sidebar becomes a **drawer** that slides in from the left
- Overlay scrim: `rgba(0,0,0,0.4)`
- Drawer width: `80%` of screen, max `300px`
- Border-radius on right side: `16px`

## React Native

Use `@react-navigation/drawer` or a custom drawer:

```javascript
const drawerStyles = {
  drawer: {
    width: 280,
    backgroundColor: '#f8fafc',
    borderRightWidth: 1,
    borderRightColor: '#e2e8f0',
  },
  navItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  navItemActive: {
    backgroundColor: '#e6f3ff',
  },
  navItemText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#475569',
  },
  navItemTextActive: {
    color: '#2c5282',
  },
};
```
