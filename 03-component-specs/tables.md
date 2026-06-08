# Component Spec — Tables

## SS Table (Full Width)

The canonical table style for data-dense pages.

```css
.prime-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 0;
}

.prime-table thead th {
  background: transparent;
  color: #6b7280;
  font-weight: 600;
  font-size: 0.8rem;
  padding: 10px 24px 10px 16px;
  white-space: nowrap;
  border-bottom: 1px solid #e5e7eb;
  text-transform: none;
  letter-spacing: normal;
  vertical-align: middle;
}

.prime-table tbody td {
  padding: 10px 24px 10px 16px;
  font-size: 0.9rem;
  color: #374151;
  vertical-align: middle;
  border-bottom: 1px solid #f3f4f6;
  cursor: pointer;
}

.prime-table tbody tr:hover td {
  background-color: #f9fafb !important;
}

.prime-table tbody tr:last-child td {
  border-bottom: 1px solid #f3f4f6;
}
```

## SS Table Clean (Auto Width)

For compact tables inside cards where the card defines the width.

```css
.prime-table-clean {
  width: auto;
  border-collapse: collapse;
  margin-bottom: 0;
}

/* Same th/td styles as prime-table */
```

## Sortable Headers

```css
.prime-table thead th.sortable {
  cursor: pointer;
  user-select: none;
}

.prime-table thead th.sortable:hover {
  color: #374151;
}

.prime-table thead th.sortable .sort-icon {
  font-size: 0.7rem;
  margin-left: 4px;
  color: #9ca3af;
  vertical-align: middle;
  transition: color 0.15s ease;
}

.prime-table thead th.sortable:hover .sort-icon {
  color: #6b7280;
}

.prime-table thead th.sortable.sort-asc .sort-icon,
.prime-table thead th.sortable.sort-desc .sort-icon {
  color: #0369a1;
}
```

## Row State Variants

| Class | Background | Usage |
|-------|------------|-------|
| `prime-table-row-danger` | `#fee2e2` | Deleted/archived rows |
| `prime-table-row-warning` | `#fef3c7` | Pending/warning rows |
| `prime-table-row-success` | `#def7ec` | Approved/completed rows |

## Clean Table Wrap

A card-less wrapper for clean tables.

```css
.prime-table-clean-wrap {
  background: transparent;
  border: none;
  box-shadow: none;
}

.prime-table-clean-wrap .card-header {
  background: transparent;
  border-bottom: 1px solid #e5e7eb;
  padding: 12px 4px;
}

.prime-table-clean-wrap .card-body {
  padding: 0;
}

.prime-table-clean-wrap .table-responsive {
  background: transparent;
}
```

## Mobile Adaptation

On mobile (≤ 768px):
- Horizontal scroll via `.table-responsive`
- Reduce cell padding if needed
- Consider card-based list view as alternative to table

## React Native Alternative

Tables do not work well on mobile. Use a **FlatList** with row items styled as `prime-entity-card` or `prime-card` instead.

```javascript
// Row item instead of table
const TableRow = ({ item }) => (
  <View style={entityCardStyles.container}>
    <Text style={entityCardStyles.title}>{item.name}</Text>
    <PrimeBadge variant={item.status} />
  </View>
);
```
