# Mobile Adaptation — Component Mappings

## Desktop → Mobile Component Map

| Desktop (Blade + CSS) | Mobile (React Native) | Notes |
|-----------------------|----------------------|-------|
| `prime-card` | `<Card>` component | Same radius, shadow, border |
| `prime-card-header` | `<Card.Header>` | Same padding, border-bottom |
| `stat-card` | `<StatCard>` | 2-col grid, reduced font size |
| `prime-table` | `<FlatList>` with `<EntityCard>` rows | No tables on mobile |
| `prime-table-clean` | `<FlatList>` with `<EntityCard>` rows | Same data, different layout |
| `prime-entity-card` | `<EntityCard>` | Full width, tap to detail |
| `prime-btn-*` | `<Button variant="*">` | Same pastel colors |
| `sb-btn-group` | `<SegmentedControl>` or action sheet | Grouped actions |
| `prime-badge-*` | `<Badge variant="*">` | Same colors, no gradients |
| `prime-filter-bar` | `<FilterSheet>` (bottom sheet) | Collapsed to button |
| `prime-filter-tag` | `<FilterChip>` | Horizontal scrollable |
| `search-bar-wrap` | `<SearchBar>` | Sticky top, debounced |
| `prime-empty-state` | `<EmptyState>` | Centered, larger icon |
| `prime-modal` | `<BottomSheet>` | Slide from bottom |
| `toast-item` | `<Toast>` | Top of screen |
| `prime-skeleton-*` | `<SkeletonLoader>` | Same shimmer pattern |
| `prime-activity-item` | `<ActivityCard>` | Full width card |
| `prime-quick-nav-btn` | `<QuickLink>` | Grid of buttons |
| `prime-section-header` | `<SectionHeader>` | Border-bottom divider |
| `form-check-input` (toggle) | `<Switch>` | Platform native switch |
| `prime-filter-input` | `<TextInput>` | 48px min height |
| `prime-filter-select` | `<Picker>` or `<SelectSheet>` | Bottom sheet selection |
| `nav-tabs` | `<TabView>` or `<ScrollView>` tabs | Horizontal scroll |
| `nav-pills` | `<ChipGroup>` | Horizontal scrollable chips |
| `app-header.navbar` | `<Header>` | 48px height, sticky |
| `app-sidebar` | `<Drawer.Navigator>` | Slide from left |
| `app-footer` | Hidden or minimal | Mobile rarely needs footer |
| `breadcrumb` | Hidden | Use back button instead |

## Layout Mappings

| Desktop Pattern | Mobile Equivalent |
|-----------------|-------------------|
| 4-column stat grid | 2-column stat grid |
| Horizontal filter bar | "Filter" button → bottom sheet |
| Inline search + select | Sticky search bar |
| Table with 8 columns | Card list with key info + detail navigation |
| Modal form | Bottom sheet form or full-screen form |
| Sidebar treeview | Drawer + bottom tab bar |
| Page-level actions | FAB (Floating Action Button) |
| Multi-step wizard | Stepper with horizontal progress |
| Data visualization | Simplified charts, tap to expand |

## Animation Mappings

| Desktop CSS | React Native |
|-------------|--------------|
| `fadeInUp` | `Animated.timing` with `translateY` |
| `prime-stagger` | `Animated.stagger` |
| `card:hover` shadow | `TouchableOpacity` active opacity |
| `translateY(-3px)` | Not recommended on mobile (no hover) |
| `toastSlideUp` | `Animated.timing` with `translateY` |
| `ssSkeletonShimmer` | `Animated.loop` with `translateX` on gradient |
| `tab-slider` | `react-native-tab-view` |

## State Management Patterns

| Desktop | Mobile |
|---------|--------|
| Page reload on filter | In-place list update with skeleton |
| Full page form submission | Optimistic update + toast |
| Pagination | Infinite scroll (`onEndReached`) |
| Delete confirmation | Swipe to delete + undo toast |
| Bulk actions | Long-press to select + action bar |
