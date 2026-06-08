# Layout Pattern — Page Layout

## Backend Layout (Sidebar-less)

The demo app uses a **full-width layout without sidebar**. Navigation is contextual in the top navbar.

```html
<body class="layout-fixed bg-body-tertiary">
  <div class="app-wrapper">
    <!-- Top Priority Banner -->
    <div id="top-priority-banner" class="top-priority-banner">...</div>
    
    <!-- Header Navbar -->
    <x-backend.partials.navbar />
    
    <!-- Main Content -->
    <main class="app-main">
      <div class="app-content">
        @yield('content')
      </div>
    </main>
    
    <!-- Footer -->
    <x-backend.partials.footer />
  </div>
</body>
```

### CSS Grid Override

```css
.app-wrapper {
  grid-template-areas:
    "top-banner"
    "lte-app-header"
    "lte-app-main"
    "lte-app-footer" !important;
  grid-template-columns: 1fr !important;
}
```

### App Content Header

```css
.app-main .app-content-header {
  padding: 1rem 0.75rem 0.2rem 0.75rem;
}
```

### App Content

```css
.app-content {
  animation: fadeInUp 0.3s ease-out;
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

## Staggered Card Entrance

Cards animate in with staggered delays when the page loads.

```css
.app-content .row > [class*="col-"] > .card {
  animation: fadeInUp 0.35s ease-out both;
}

.app-content .row > [class*="col-"]:nth-child(1) > .card { animation-delay: 0s; }
.app-content .row > [class*="col-"]:nth-child(2) > .card { animation-delay: 0.05s; }
.app-content .row > [class*="col-"]:nth-child(3) > .card { animation-delay: 0.1s; }
.app-content .row > [class*="col-"]:nth-child(4) > .card { animation-delay: 0.15s; }
```

## Mobile Layout

On mobile (≤ 768px):
- Full width content, no side padding on containers
- Cards stack vertically with `1rem` gap
- Stat cards use 2-column grid
- Filter bar stacks vertically

## React Native Screen Structure

```javascript
const screenLayout = {
  container: {
    flex: 1,
    backgroundColor: '#f8fafc', // surface-secondary
  },
  scrollView: {
    padding: 16,
  },
  section: {
    marginBottom: 16,
  },
};
```
