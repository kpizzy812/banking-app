/**
 * Центральная система токенов Banking App
 *
 * Объединяет все design tokens:
 * - Colors (цветовая система)
 * - Typography (типографика)
 * - Spacing (отступы)
 * - Border Radius (скругления)
 * - Shadows (тени)
 * - Animation (анимации)
 */

import { ViewStyle } from 'react-native';
import { COLORS_LIGHT, COLORS_DARK, ColorPalette } from './Colors';
import { TYPOGRAPHY, FONT_SIZES, FONT_WEIGHTS } from './Typography';

// ========== SPACING ==========
// Система отступов на основе 4px сетки
export const SPACING = {
  0: 0,
  1: 4,    // xs
  2: 8,    // sm
  3: 12,   // md
  4: 16,   // base
  5: 20,   // md-lg (для Button)
  6: 24,   // lg
  8: 32,   // xl
  12: 48,  // 2xl
  15: 60,  // safe-area-top (для Dynamic Island и status bar)
  16: 64,  // 3xl
  18: 72,  // safe-area-top-lg (для экранов с дополнительным отступом)
  20: 80,  // 4xl
  24: 96,  // 5xl
} as const;

// ========== BORDER RADIUS ==========
// 4 уровня скруглений
export const BORDER_RADIUS = {
  none: 0,
  small: 4,
  medium: 8,
  large: 16,
  xlarge: 24,
  full: 9999,
} as const;

// ========== SHADOWS (ELEVATION) ==========
// 4 уровня теней для светлой темы
export const SHADOWS_LIGHT = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

// 4 уровня теней для темной темы (более заметные)
export const SHADOWS_DARK = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 5,
  },
  xl: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

// ========== ANIMATION ==========
// Длительности анимаций
export const ANIMATION = {
  fast: 150,
  normal: 250,
  slow: 350,
  verySlow: 500,
} as const;

// Easing functions для анимаций
export const EASING = {
  standard: [0.2, 0, 0, 1] as const,
  decelerate: [0, 0, 0.2, 1] as const,
  accelerate: [0.4, 0, 1, 1] as const,
  sharp: [0.4, 0, 0.6, 1] as const,
} as const;

// ========== SIZES ==========
// Стандартные размеры компонентов
export const SIZES = {
  // Button heights
  buttonSmall: 36,
  buttonMedium: 48,
  buttonLarge: 56,

  // Input heights
  inputSmall: 36,
  inputMedium: 48,
  inputLarge: 56,

  // Icon sizes
  iconXs: 16,
  iconSm: 20,
  iconMd: 24,
  iconLg: 32,
  iconXl: 48,

  // Navigation
  topBarHeight: 56,
  bottomNavHeight: 64,
  tabBarHeight: 48,

  // Touch targets (минимум 44x44)
  minTouchTarget: 44,
} as const;

// ========== Z-INDEX ==========
// Уровни наложения
export const Z_INDEX = {
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  modal: 1300,
  popover: 1400,
  tooltip: 1500,
  toast: 1600,
} as const;

// ========== ОБЪЕДИНЕННЫЕ ТЕМЫ ==========

// Светлая тема
export const THEME_LIGHT = {
  colors: COLORS_LIGHT,
  typography: TYPOGRAPHY,
  fontSizes: FONT_SIZES,
  fontWeights: FONT_WEIGHTS,
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  shadows: SHADOWS_LIGHT,
  animation: ANIMATION,
  easing: EASING,
  sizes: SIZES,
  zIndex: Z_INDEX,
} as const;

// Темная тема
export const THEME_DARK = {
  colors: COLORS_DARK,
  typography: TYPOGRAPHY,
  fontSizes: FONT_SIZES,
  fontWeights: FONT_WEIGHTS,
  spacing: SPACING,
  borderRadius: BORDER_RADIUS,
  shadows: SHADOWS_DARK,
  animation: ANIMATION,
  easing: EASING,
  sizes: SIZES,
  zIndex: Z_INDEX,
} as const;

// Type exports
export type Theme = typeof THEME_LIGHT;
export type ThemeColors = ColorPalette;
export type Spacing = keyof typeof SPACING;
export type BorderRadius = keyof typeof BORDER_RADIUS;
export type Shadow = keyof typeof SHADOWS_LIGHT;
export type AnimationDuration = keyof typeof ANIMATION;

// Утилита для получения значения spacing
export const spacing = (...values: Spacing[]): number => {
  return values.reduce((acc, val) => acc + SPACING[val], 0 as number);
};

// Утилита для создания shadow стиля
export const getShadow = (level: Shadow, isDark: boolean): ViewStyle => {
  return isDark ? SHADOWS_DARK[level] : SHADOWS_LIGHT[level];
};
