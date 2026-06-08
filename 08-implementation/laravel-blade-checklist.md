# Implementation Checklist — Laravel Blade

## Setup

- [ ] Copy `02-css-reference/variables.css` into `public/css/design-tokens.css`
- [ ] Import design tokens in `resources/views/backend/layouts/app.blade.php` before `adminlte-custom.css`
- [ ] Ensure `adminlte-custom.css` is loaded on all backend pages
- [ ] Add `data-bs-theme="light"` to `<html>` by default
- [ ] Implement theme toggle that switches `data-bs-theme` to `"dark"`

## Components to Build/Reuse

- [ ] `<x-ss.card>` — Wrapper with `header`, `body` slots
- [ ] `<x-ss.stat-card>` — Color variant prop (`primary`, `success`, etc.)
- [ ] `<x-ss.badge>` — Variant + pill boolean prop
- [ ] `<x-ss.button>` — Variant + outline boolean prop
- [ ] `<x-ss.table>` — Sortable headers, row state variants
- [ ] `<x-ss.entity-card>` — For list views
- [ ] `<x-ss.filter-bar>` — Search + filter inputs + button group
- [ ] `<x-ss.filter-tags>` — Active filter chips with remove
- [ ] `<x-ss.empty-state>` — Icon + title + description slots
- [ ] `<x-ss.modal>` — Bootstrap 5 modal with segmented footer
- [ ] `<x-ss.toast>` — Container + individual toast items
- [ ] `<x-ss.skeleton>` — Table row skeleton, card skeleton
- [ ] `<x-ss.search-bar>` — Icon + input + select + search button

## Page Structure

Every backend page should follow this structure:

```blade
@extends('backend.layouts.app')

@section('content')
    <x-ss.breadcrumb title="Page Title"
        description="Optional description"
        :links="[['title' => 'Page Title']]" />

    <div class="container-fluid" id="page-app">
        {{-- Stat Cards --}}
        <div class="row g-3 mb-4 prime-stagger">
            <div class="col-6 col-lg-3 prime-animate-in">
                <x-ss.stat-card variant="primary" ... />
            </div>
            ...
        </div>

        {{-- Search + Filter --}}
        <x-ss.search-bar ... />
        <x-ss.filter-tags ... />

        {{-- Data Table --}}
        <x-ss.card>
            <x-ss.table :columns="$columns" :rows="$rows" sortable />
        </x-ss.card>
    </div>
@endsection
```

## CSS Rules

- [ ] All new components use `prime-*` prefix for CSS classes
- [ ] All colors reference CSS custom properties (`var(--prime-bg-primary)`)
- [ ] All animations respect `prefers-reduced-motion`
- [ ] Focus rings use `var(--primary)` with `outline-offset: 2px`
- [ ] Dark mode variants use `[data-bs-theme="dark"]` selector
- [ ] No hardcoded hex colors outside of CSS custom properties

## Accessibility

- [ ] All buttons have `aria-label` if icon-only
- [ ] All inputs have associated `<label>`
- [ ] Tables use `<caption>` or `aria-label`
- [ ] Modals trap focus and return focus on close
- [ ] Color is not the sole indicator of state (icons + text)
- [ ] Minimum contrast ratio: 4.5:1 for body text, 3:1 for large text
