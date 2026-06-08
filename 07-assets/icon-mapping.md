# Assets — Icon Mapping

## Icon Libraries Used

| Library | Version | CDN / Package | Usage |
|---------|---------|---------------|-------|
| **Bootstrap Icons** | 1.11.3 | `bootstrap-icons@1.11.3` | Backend nav, UI elements, toasts |
| **FontAwesome 6** | 6.7.2 | `font-awesome@6.7.2` | Action buttons, app launcher, tables |
| **Feather Icons** | — | `feather-icons` | Legacy frontend (data-feather) |

## Canonical Icon Set

For cross-platform consistency, **standardize on FontAwesome 6 Free** for all new work.

| Context | FontAwesome Class | Bootstrap Icon | Mobile (vector) |
|---------|-------------------|----------------|-----------------|
| Dashboard | `fa-solid fa-gauge` | `bi-speedometer2` | `gauge` |
| Search | `fa-solid fa-magnifying-glass` | `bi-search` | `magnifying-glass` |
| Filter | `fa-solid fa-filter` | `bi-funnel-fill` | `filter` |
| Create / Add | `fa-solid fa-plus` | `bi-plus-lg` | `plus` |
| Edit | `fa-solid fa-pen` | `bi-pencil` | `pen` |
| Delete | `fa-solid fa-trash` | `bi-trash` | `trash` |
| Archive | `fa-solid fa-box-archive` | `bi-archive` | `box-archive` |
| Restore | `fa-solid fa-rotate-left` | `bi-arrow-counterclockwise` | `rotate-left` |
| Save | `fa-solid fa-floppy-disk` | `bi-floppy` | `floppy-disk` |
| Cancel | `fa-solid fa-xmark` | `bi-x-lg` | `xmark` |
| Close | `fa-solid fa-xmark` | `bi-x-lg` | `xmark` |
| View / Eye | `fa-solid fa-eye` | `bi-eye` | `eye` |
| Download | `fa-solid fa-download` | `bi-download` | `download` |
| Upload | `fa-solid fa-upload` | `bi-upload` | `upload` |
| Refresh | `fa-solid fa-rotate` | `bi-arrow-clockwise` | `rotate` |
| Settings | `fa-solid fa-gear` | `bi-gear` | `gear` |
| User | `fa-solid fa-user` | `bi-person` | `user` |
| Users | `fa-solid fa-users` | `bi-people` | `users` |
| Logout | `fa-solid fa-right-from-bracket` | `bi-box-arrow-right` | `right-from-bracket` |
| Notification | `fa-solid fa-bell` | `bi-bell` | `bell` |
| Message | `fa-solid fa-comment-dots` | `bi-chat-dots` | `comment-dots` |
| Menu / Hamburger | `fa-solid fa-bars` | `bi-list` | `bars` |
| Chevron Down | `fa-solid fa-chevron-down` | `bi-chevron-down` | `chevron-down` |
| Chevron Right | `fa-solid fa-chevron-right` | `bi-chevron-right` | `chevron-right` |
| Calendar | `fa-solid fa-calendar-days` | `bi-calendar` | `calendar-days` |
| Clock | `fa-solid fa-clock` | `bi-clock` | `clock` |
| Location | `fa-solid fa-location-dot` | `bi-geo-alt` | `location-dot` |
| Phone | `fa-solid fa-phone` | `bi-telephone` | `phone` |
| Email | `fa-solid fa-envelope` | `bi-envelope` | `envelope` |
| Check | `fa-solid fa-check` | `bi-check-lg` | `check` |
| Warning | `fa-solid fa-triangle-exclamation` | `bi-exclamation-triangle` | `triangle-exclamation` |
| Info | `fa-solid fa-circle-info` | `bi-info-circle` | `circle-info` |
| Success Toast | `fa-solid fa-circle-check` | `bi-check-circle-fill` | `circle-check` |
| Error Toast | `fa-solid fa-circle-xmark` | `bi-x-circle-fill` | `circle-xmark` |
| App Launcher | `fa-solid fa-grid-2` | `bi-grid-3x3-gap-fill` | `grid-2` |
| School | `fa-solid fa-school` | `bi-building` | `school` |
| Book | `fa-solid fa-book` | `bi-book` | `book` |
| Graduation | `fa-solid fa-graduation-cap` | `bi-mortarboard` | `graduation-cap` |
| Bus | `fa-solid fa-bus` | `bi-bus-front` | `bus` |
| Money | `fa-solid fa-money-bill` | `bi-cash` | `money-bill` |
| Chart | `fa-solid fa-chart-line` | `bi-graph-up` | `chart-line` |
| Database | `fa-solid fa-database` | `bi-database` | `database` |
| Cubes | `fa-solid fa-cubes` | `bi-boxes` | `cubes` |

## Mobile Icon Strategy

### Option A: FontAwesome React Native Vector Icons

```javascript
import Icon from 'react-native-vector-icons/FontAwesome6';

<Icon name="gauge" size={20} color="#475569" />
```

### Option B: Custom SVG Icons

For pixel-perfect control, use `react-native-svg` with custom icon components:

```javascript
import Svg, { Path } from 'react-native-svg';

export const SearchIcon = ({ size = 20, color = '#475569' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke={color} strokeWidth={2} />
  </Svg>
);
```

### Recommendation

Use **Option A (FontAwesome 6)** for rapid development. Switch to Option B only if specific icons are missing or sizing is inconsistent.

## Icon Sizing

| Context | Size |
|---------|------|
| Navbar icons | `20px` |
| Button icons | `14px` |
| Table action icons | `14px` |
| Card header icons | `16px` |
| Stat card background | `52px` (decorative, low opacity) |
| Toast icons | `18px` |
| Empty state icons | `48px` |
| Badge icons | `10px` |
| Filter tag icons | `10px` |
