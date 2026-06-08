# Implementation Checklist — React Native

## Setup

- [ ] Copy `06-mobile-adaptation/react-native-theme.js` into project
- [ ] Copy `06-mobile-adaptation/react-native-styles.ts` into project
- [ ] Install `react-native-vector-icons` (FontAwesome 6)
- [ ] Install `@react-navigation/native` + drawer + bottom-tabs
- [ ] Create `ThemeProvider` wrapping the entire app
- [ ] Implement dark mode toggle in settings

## Theme Provider

```javascript
import React, { createContext, useContext, useState } from 'react';
import { lightTheme, darkTheme } from './react-native-theme';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, setIsDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
```

## Components to Build

- [ ] `<Card>` — Matches `prime-card` spec
- [ ] `<CardHeader>` — Matches `prime-card-header` spec
- [ ] `<StatCard>` — 2-col grid, color variants
- [ ] `<Badge>` — All pastel variants, pill option
- [ ] `<Button>` — All variants, loading state
- [ ] `<EntityCard>` — List item alternative to table
- [ ] `<FilterSheet>` — Bottom sheet for filters
- [ ] `<FilterChip>` — Horizontal scrollable chips
- [ ] `<SearchBar>` — Sticky, debounced, with icon
- [ ] `<EmptyState>` — Icon + title + description
- [ ] `<BottomSheet>` — Modal replacement
- [ ] `<Toast>` — Top-positioned, auto-dismiss
- [ ] `<SkeletonLoader>` — Row + avatar shimmer
- [ ] `<Header>` — 48px navbar with title + actions
- [ ] `<Drawer>` — Slide-in navigation
- [ ] `<SectionHeader>` — Divider with title

## Screen Templates

### Dashboard Screen

```javascript
const DashboardScreen = () => {
  const { theme } = useTheme();
  return (
    <ScrollView style={{ backgroundColor: theme.surfaceSecondary }}>
      <View style={{ padding: 16 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <StatCard variant="primary" value="120" label="Students" style={{ width: '48%' }} />
          <StatCard variant="success" value="45" label="Teachers" style={{ width: '48%' }} />
        </View>
      </View>
    </ScrollView>
  );
};
```

### List Screen

```javascript
const ListScreen = () => {
  return (
    <View style={{ flex: 1 }}>
      <SearchBar placeholder="Search..." onSearch={handleSearch} />
      <FilterChips filters={activeFilters} onRemove={handleRemoveFilter} />
      <FlatList
        data={items}
        renderItem={({ item }) => <EntityCard item={item} />}
        keyExtractor={item => item.id}
        onEndReached={loadMore}
        ListEmptyComponent={<EmptyState icon="database" title="No items found" />}
      />
      <FAB icon="plus" onPress={handleCreate} />
    </View>
  );
};
```

## Navigation Structure

### Bottom Tab Bar (Primary)

```javascript
<Tab.Navigator>
  <Tab.Screen name="Dashboard" component={DashboardScreen} />
  <Tab.Screen name="Students" component={StudentsScreen} />
  <Tab.Screen name="Teachers" component={TeachersScreen} />
  <Tab.Screen name="More" component={MoreScreen} />
</Tab.Navigator>
```

### Drawer (Secondary)

```javascript
<Drawer.Navigator>
  <Drawer.Screen name="Home" component={TabNavigator} />
  <Drawer.Screen name="Settings" component={SettingsScreen} />
  <Drawer.Screen name="Profile" component={ProfileScreen} />
</Drawer.Navigator>
```

## Platform-Specific Rules

### iOS

- [ ] Use `SafeAreaView` for notch devices
- [ ] Status bar style matches theme (`dark-content` / `light-content`)
- [ ] Use `SF Pro` system font (default)
- [ ] Support pull-to-refresh with `RefreshControl`

### Android

- [ ] Use `StatusBar` component for color matching
- [ ] Support hardware back button with `BackHandler`
- [ ] Use `Roboto` system font (default)
- [ ] Support system dark mode detection

## Performance

- [ ] Use `React.memo` for list item components
- [ ] Use `useCallback` for event handlers passed to lists
- [ ] Images use `resizeMode="cover"` with explicit dimensions
- [ ] Animations use `useNativeDriver: true`
- [ ] FlatList has `initialNumToRender={10}` and `maxToRenderPerBatch={10}`

## Accessibility

- [ ] All touch targets ≥ 44px × 44px
- [ ] All images have `accessibilityLabel`
- [ ] All buttons have `accessibilityLabel` if icon-only
- [ ] Forms use `accessibilityLabel` on inputs
- [ ] Support screen reader navigation
- [ ] Use `accessibilityRole` appropriately (`button`, `link`, `header`)
