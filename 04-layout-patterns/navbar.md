# Layout Pattern — Navbar

## Top Navbar

```css
.app-header.navbar {
  height: var(--topbar-height); /* 48px */
  padding: 0 1rem;
  background: var(--surface-bg);
  border-bottom: 1px solid var(--surface-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: sticky;
  top: 0;
  z-index: 1030;
}
```

### Left Section

- App launcher toggle (`bi-grid-3x3-gap-fill`)
- Contextual module links (horizontal nav)
- Page breadcrumb (on desktop only)

### Right Section

- Messages dropdown (`bi-chat-dots`)
- Notifications dropdown (`bi-bell`)
- Theme toggle (light/dark)
- User avatar menu

### Nav Link Style

```css
.navbar-nav .nav-link {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.navbar-nav .nav-link:hover {
  color: var(--primary);
  background-color: rgba(102, 115, 252, 0.08);
}

.navbar-nav .nav-link.active {
  color: var(--primary);
  background-color: rgba(102, 115, 252, 0.12);
}
```

## Mobile Navbar

On mobile (≤ 768px):
- Breadcrumb hidden
- Module links collapsed into hamburger menu or bottom tab bar
- User menu accessible from avatar only

## React Native

Use a top header with:

```javascript
const navbarStyles = {
  container: {
    height: 48,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
};
```
