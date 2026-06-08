# Component Spec — Search & Filters

## Search Bar Wrap

The primary search/filter component for list pages.

```css
.search-bar-wrap {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 12px 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}

.search-bar-inner {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
```

### Search Input with Icon

```css
.search-bar-input-wrap {
  position: relative;
  flex: 1 1 280px;
  min-width: 200px;
}

.search-bar-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #94a3b8;
  font-size: 0.9rem;
  pointer-events: none;
  z-index: 2;
}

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

### Search Button

```css
.search-bar-btn-search {
  height: 38px;
  padding: 0 18px;
  font-size: 0.85rem;
  font-weight: 500;
  background: #6366f1;
  color: #fff;
  border: none;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.search-bar-btn-search:hover {
  background: #4f46e5;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}

.search-bar-btn-search:active {
  transform: translateY(1px);
}
```

## Filter Bar

```css
.prime-filter-bar {
  background: #fff;
  border: 1px solid var(--prime-card-border);
  border-radius: 10px;
  padding: 12px 16px;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
```

## Filter Tags

Active filter chips displayed below the search bar.

```css
.prime-filter-tags-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 1rem;
  padding: 0 4px;
  animation: ssFadeIn 0.2s ease;
}

.prime-filter-tags-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.prime-filter-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  color: #374151;
  text-decoration: none;
  transition: all 0.15s ease;
  cursor: pointer;
}

.prime-filter-tag:hover {
  background: #e5e7eb;
  border-color: #d1d5db;
  color: #111827;
}

.prime-filter-tag-close {
  font-size: 0.65rem;
  color: #9ca3af;
  margin-left: 2px;
  transition: color 0.15s ease;
}

.prime-filter-tag:hover .prime-filter-tag-close {
  color: #ef4444;
}

.prime-filter-tag-clear {
  background: transparent;
  border-color: transparent;
  color: #9ca3af;
  font-weight: 500;
  padding-left: 8px;
}

.prime-filter-tag-clear:hover {
  background: #fef2f2;
  color: #dc2626;
}
```

### Semantic Filter Tag Variants

| Class | Background | Border | Text |
|-------|------------|--------|------|
| `prime-filter-tag-success` | `#ecfdf5` | `#a7f3d0` | `#065f46` |
| `prime-filter-tag-secondary` | `#f1f5f9` | `#cbd5e1` | `#475569` |

## Mobile Adaptation

On mobile (≤ 768px):
- Search bar inner gap reduces to `8px`
- Filter bar stacks vertically with full-width children
- Filter tags wrap and reduce padding

## React Native

Use a horizontal `ScrollView` for filter tags and a `TextInput` with `search` icon for search.
