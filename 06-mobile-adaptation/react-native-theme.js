/**
 * Prime Design System — React Native Theme
 * Extracted from pg_demosite AdminLTE backend with --prime-* pastel system
 *
 * Usage:
 *   import { lightTheme, darkTheme } from './react-native-theme';
 *   const theme = useTheme(); // returns lightTheme or darkTheme
 */

export const lightTheme = {
  // ===== Brand =====
  primary: '#6673fc',
  secondary: '#64748b',
  success: '#3fcc7e',
  info: '#4abad2',
  warning: '#facc15',
  danger: '#e44f56',
  light: '#f4f6f9',
  dark: '#222c3c',

  // ===== Surfaces =====
  surfaceBg: '#ffffff',
  surfaceSecondary: '#f8fafc',
  surfaceHover: '#f1f5f9',
  surfaceActive: '#e2e8f0',
  surfaceBorder: '#e2e8f0',
  surfaceBorderLight: '#f1f5f9',

  // ===== Text =====
  textPrimary: '#1e293b',
  textSecondary: '#475569',
  textMuted: '#94a3b8',
  textLink: '#3b82f6',

  // ===== Shadows =====
  shadowSm: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 3, elevation: 1 },
  shadowMd: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.1, shadowRadius: 25, elevation: 4 },
  shadowLg: { shadowColor: '#000', shadowOffset: { width: 0, height: 25 }, shadowOpacity: 0.15, shadowRadius: 50, elevation: 8 },

  // ===== Pastel Backgrounds =====
  ssBgPrimary: '#e6f3ff',
  ssBgSuccess: '#def7ec',
  ssBgWarning: '#fef3c7',
  ssBgDanger: '#fee2e2',
  ssBgInfo: '#e9d8fd',
  ssBgSecondary: '#f3f4f6',
  ssBgIndigo: '#e0e7ff',
  ssBgOrange: '#ffedd5',

  // ===== Pastel Borders =====
  ssBorderPrimary: '#4299e1',
  ssBorderSuccess: '#10b981',
  ssBorderWarning: '#f59e0b',
  ssBorderDanger: '#dc2626',
  ssBorderInfo: '#9f7aea',
  ssBorderSecondary: '#6b7280',
  ssBorderIndigo: '#6366f1',
  ssBorderOrange: '#d97706',

  // ===== Pastel Text =====
  ssTextPrimary: '#2c5282',
  ssTextSuccess: '#03543f',
  ssTextWarning: '#92400e',
  ssTextDanger: '#991b1b',
  ssTextInfo: '#553c9a',
  ssTextSecondary: '#4b5563',
  ssTextIndigo: '#3730a3',
  ssTextOrange: '#9a3412',
  ssTextPurple: '#6b46c1',
  ssTextMuted: '#6b7280',

  // ===== Structural =====
  ssCardBorder: '#e5e7eb',
  ssCardHeaderBg: '#f9fafb',
  ssTableHeaderBg: '#ffffff',
  ssTableHover: '#f9fafb',
  ssProgressTrack: '#edf2f7',
  ssInputBorder: '#e2e8f0',
  ssInputFocus: '#b8d9ff',

  // ===== Typography =====
  fontSizeXs: 11,
  fontSizeSm: 12,
  fontSizeBase: 13,
  fontSizeMd: 14,
  fontSizeLg: 16,
  fontSizeXl: 18,
  fontSize2xl: 20,
  fontSize3xl: 24,
  fontSize4xl: 28,

  // ===== Spacing =====
  space1: 4,
  space2: 8,
  space3: 12,
  space4: 16,
  space5: 20,
  space6: 24,
  space8: 32,
  space10: 40,

  // ===== Radius =====
  radiusSm: 6,
  radiusBase: 8,
  radiusLg: 10,
  radiusFull: 999,
};

export const darkTheme = {
  ...lightTheme,

  // ===== Surfaces (Dark) =====
  surfaceBg: '#1e1e2d',
  surfaceSecondary: '#252536',
  surfaceHover: '#2a2a3d',
  surfaceActive: '#323248',
  surfaceBorder: '#323248',
  surfaceBorderLight: '#2a2a3d',

  // ===== Text (Dark) =====
  textPrimary: '#e2e8f0',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  textLink: '#60a5fa',

  // ===== Shadows (Dark) =====
  shadowSm: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 3, elevation: 1 },
  shadowMd: { shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.4, shadowRadius: 25, elevation: 4 },
  shadowLg: { shadowColor: '#000', shadowOffset: { width: 0, height: 25 }, shadowOpacity: 0.5, shadowRadius: 50, elevation: 8 },

  // ===== Structural (Dark) =====
  ssCardBorder: '#323248',
  ssCardHeaderBg: '#252536',
  ssTableHeaderBg: '#1e1e2d',
  ssTableHover: '#2a2a3d',
  ssProgressTrack: '#2a2a3d',
  ssInputBorder: '#475569',
  ssInputFocus: '#3b82f6',
};

// ===== Helper: Get semantic colors =====
export const getSemanticColors = (theme, variant) => {
  const map = {
    primary:   { bg: theme.ssBgPrimary,   text: theme.ssTextPrimary,   border: theme.ssBorderPrimary },
    success:   { bg: theme.ssBgSuccess,   text: theme.ssTextSuccess,   border: theme.ssBorderSuccess },
    warning:   { bg: theme.ssBgWarning,   text: theme.ssTextWarning,   border: theme.ssBorderWarning },
    danger:    { bg: theme.ssBgDanger,    text: theme.ssTextDanger,    border: theme.ssBorderDanger },
    info:      { bg: theme.ssBgInfo,      text: theme.ssTextInfo,      border: theme.ssBorderInfo },
    secondary: { bg: theme.ssBgSecondary, text: theme.ssTextSecondary, border: theme.ssBorderSecondary },
    indigo:    { bg: theme.ssBgIndigo,    text: theme.ssTextIndigo,    border: theme.ssBorderIndigo },
    orange:    { bg: theme.ssBgOrange,    text: theme.ssTextOrange,    border: theme.ssBorderOrange },
  };
  return map[variant] || map.secondary;
};
