/**
 * Prime Design System — React Native StyleSheet Patterns
 * Maps desktop CSS patterns to React Native StyleSheet objects
 */

import { StyleSheet } from 'react-native';
import { lightTheme as t } from './react-native-theme';

// ===== CARD =====
export const cardStyles = StyleSheet.create({
  container: {
    borderRadius: t.radiusLg,
    borderWidth: 1,
    borderColor: t.ssCardBorder,
    backgroundColor: t.surfaceBg,
    ...t.shadowSm,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: t.ssCardHeaderBg,
    paddingVertical: t.space3,
    paddingHorizontal: t.space4,
    borderBottomWidth: 1,
    borderBottomColor: t.ssCardBorder,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: t.fontSizeMd,
    fontWeight: '600',
    color: t.textPrimary,
  },
  body: {
    padding: t.space4,
  },
});

// ===== STAT CARD =====
export const statCardStyles = StyleSheet.create({
  container: {
    borderRadius: t.radiusLg,
    borderLeftWidth: 4,
    padding: t.space4,
    minHeight: 110,
    ...t.shadowSm,
  },
  value: {
    fontSize: t.fontSize4xl,
    fontWeight: '700',
    color: t.textPrimary,
    marginBottom: t.space1,
  },
  label: {
    fontSize: t.fontSizeMd,
    fontWeight: '500',
    color: t.textSecondary,
  },
  sub: {
    fontSize: t.fontSizeSm,
    color: t.textMuted,
    marginTop: 2,
  },
});

// ===== BUTTON =====
export const buttonStyles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: t.radiusBase,
    minHeight: 38,
    borderWidth: 1,
  },
  primary: {
    backgroundColor: t.ssBgPrimary,
    borderColor: '#b8d9ff',
  },
  primaryText: {
    color: t.ssTextPrimary,
    fontSize: t.fontSizeBase,
    fontWeight: '500',
  },
  secondary: {
    backgroundColor: t.ssBgSecondary,
    borderColor: '#d1d5db',
  },
  secondaryText: {
    color: t.ssTextSecondary,
    fontSize: t.fontSizeBase,
    fontWeight: '500',
  },
  success: {
    backgroundColor: t.ssBgSuccess,
    borderColor: '#9ae6b4',
  },
  successText: {
    color: t.ssTextSuccess,
    fontSize: t.fontSizeBase,
    fontWeight: '500',
  },
  danger: {
    backgroundColor: t.ssBgDanger,
    borderColor: '#fecaca',
  },
  dangerText: {
    color: t.ssTextDanger,
    fontSize: t.fontSizeBase,
    fontWeight: '500',
  },
  outlinePrimary: {
    backgroundColor: 'transparent',
    borderColor: '#b8d9ff',
  },
  outlineDanger: {
    backgroundColor: 'transparent',
    borderColor: '#fecaca',
  },
});

// ===== BADGE =====
export const badgeStyles = StyleSheet.create({
  base: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: t.radiusSm,
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  primary: {
    backgroundColor: t.ssBgPrimary,
    borderColor: '#90cdf4',
  },
  primaryText: {
    color: t.ssTextPrimary,
    fontSize: t.fontSizeXs,
    fontWeight: '500',
  },
  success: {
    backgroundColor: t.ssBgSuccess,
    borderColor: '#9ae6b4',
  },
  successText: {
    color: t.ssTextSuccess,
    fontSize: t.fontSizeXs,
    fontWeight: '500',
  },
  warning: {
    backgroundColor: t.ssBgWarning,
    borderColor: '#fbd38d',
  },
  warningText: {
    color: t.ssTextWarning,
    fontSize: t.fontSizeXs,
    fontWeight: '500',
  },
  danger: {
    backgroundColor: t.ssBgDanger,
    borderColor: '#fca5a5',
  },
  dangerText: {
    color: t.ssTextDanger,
    fontSize: t.fontSizeXs,
    fontWeight: '500',
  },
  info: {
    backgroundColor: t.ssBgInfo,
    borderColor: '#d6bcfa',
  },
  infoText: {
    color: t.ssTextInfo,
    fontSize: t.fontSizeXs,
    fontWeight: '500',
  },
  secondary: {
    backgroundColor: t.ssBgSecondary,
    borderColor: '#d1d5db',
  },
  secondaryText: {
    color: t.ssTextSecondary,
    fontSize: t.fontSizeXs,
    fontWeight: '500',
  },
  pill: {
    borderRadius: t.radiusFull,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
});

// ===== INPUT =====
export const inputStyles = StyleSheet.create({
  container: {
    height: 48,
    borderRadius: t.radiusBase,
    borderWidth: 1,
    borderColor: t.ssInputBorder,
    backgroundColor: t.surfaceBg,
    paddingHorizontal: 12,
    fontSize: t.fontSizeBase,
    color: t.textPrimary,
  },
  focused: {
    borderColor: '#6366f1',
  },
  placeholder: {
    color: t.textMuted,
  },
});

// ===== ENTITY CARD (Table Row Alternative) =====
export const entityCardStyles = StyleSheet.create({
  container: {
    borderRadius: t.radiusLg,
    borderWidth: 1,
    borderColor: 'transparent',
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: t.surfaceBg,
    marginBottom: t.space2,
  },
  title: {
    fontSize: t.fontSizeMd,
    fontWeight: '500',
    color: t.textPrimary,
  },
  subtitle: {
    fontSize: t.fontSizeSm,
    color: t.textSecondary,
    marginTop: 2,
  },
});

// ===== EMPTY STATE =====
export const emptyStateStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  icon: {
    fontSize: 48,
    opacity: 0.3,
    marginBottom: 12,
  },
  title: {
    fontSize: t.fontSizeLg,
    fontWeight: '600',
    color: t.textSecondary,
    marginBottom: 6,
  },
  description: {
    fontSize: t.fontSizeBase,
    color: t.textMuted,
    textAlign: 'center',
    marginBottom: 16,
    maxWidth: 320,
  },
});

// ===== FILTER TAG =====
export const filterTagStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 12,
    backgroundColor: '#f3f4f6',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 20,
  },
  text: {
    fontSize: t.fontSizeSm,
    fontWeight: '500',
    color: '#374151',
  },
  closeIcon: {
    fontSize: 10,
    color: '#9ca3af',
    marginLeft: 2,
  },
});

// ===== SKELETON =====
export const skeletonStyles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  cell: {
    height: 14,
    borderRadius: 6,
    backgroundColor: '#e5e7eb',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#e5e7eb',
  },
});

// ===== NAVBAR =====
export const navbarStyles = StyleSheet.create({
  container: {
    height: 48,
    backgroundColor: t.surfaceBg,
    borderBottomWidth: 1,
    borderBottomColor: t.surfaceBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: t.space4,
  },
  title: {
    fontSize: t.fontSizeLg,
    fontWeight: '700',
    color: t.textPrimary,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: t.radiusBase,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// ===== BOTTOM SHEET =====
export const bottomSheetStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: t.surfaceBg,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: t.space5,
    ...t.shadowLg,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: t.surfaceBorder,
    alignSelf: 'center',
    marginBottom: t.space4,
  },
});
