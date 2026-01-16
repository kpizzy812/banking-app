/**
 * Система типографики Banking App
 *
 * Включает:
 * - Модульная шкала размеров (12px → 48px, 7+ уровней)
 * - Стили: Display, H1-4, Body Large/Regular/Small, Caption, Overline
 * - Веса: Regular, Medium, Semibold, Bold
 * - Line heights и letter spacing
 */

import { TextStyle } from 'react-native';

// Модульная шкала размеров (в пикселях)
export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 32,
  '5xl': 36,
  '6xl': 40,
  '7xl': 48,
} as const;

// Веса шрифтов
export const FONT_WEIGHTS = {
  regular: '400' as TextStyle['fontWeight'],
  medium: '500' as TextStyle['fontWeight'],
  semibold: '600' as TextStyle['fontWeight'],
  bold: '700' as TextStyle['fontWeight'],
  extrabold: '800' as TextStyle['fontWeight'],
} as const;

// Line heights (относительные коэффициенты)
export const LINE_HEIGHTS = {
  tight: 1.2,
  snug: 1.375,
  normal: 1.5,
  relaxed: 1.625,
  loose: 1.75,
} as const;

// Letter spacing (в пикселях)
export const LETTER_SPACING = {
  tighter: -0.5,
  tight: -0.4,
  normal: 0,
  wide: 0.25,
  wider: 0.5,
  widest: 0.8,
} as const;

// Готовые текстовые стили
export const TYPOGRAPHY = {
  // Display - для больших сумм и ключевых данных
  display: {
    fontSize: FONT_SIZES['7xl'],
    lineHeight: FONT_SIZES['7xl'] * LINE_HEIGHTS.tight,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.tight,
  },

  // H1 - главные заголовки экранов
  h1: {
    fontSize: FONT_SIZES['4xl'],
    lineHeight: FONT_SIZES['4xl'] * LINE_HEIGHTS.tight,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.tight,
  },

  // H2 - разделы и подзаголовки
  h2: {
    fontSize: FONT_SIZES['3xl'],
    lineHeight: FONT_SIZES['3xl'] * LINE_HEIGHTS.snug,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.normal,
  },

  // H3 - подразделы
  h3: {
    fontSize: FONT_SIZES['2xl'],
    lineHeight: FONT_SIZES['2xl'] * LINE_HEIGHTS.snug,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.normal,
  },

  // H4 - заголовки карточек и блоков
  h4: {
    fontSize: FONT_SIZES.xl,
    lineHeight: FONT_SIZES.xl * LINE_HEIGHTS.normal,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.normal,
  },

  // Body Large - крупный основной текст
  bodyLarge: {
    fontSize: FONT_SIZES.lg,
    lineHeight: FONT_SIZES.lg * LINE_HEIGHTS.normal,
    fontWeight: FONT_WEIGHTS.regular,
    letterSpacing: LETTER_SPACING.normal,
  },

  // Body Regular - основной текст
  bodyRegular: {
    fontSize: FONT_SIZES.base,
    lineHeight: FONT_SIZES.base * LINE_HEIGHTS.normal,
    fontWeight: FONT_WEIGHTS.regular,
    letterSpacing: LETTER_SPACING.normal,
  },

  // Body Medium - средний текст (alias for bodyRegular)
  bodyMedium: {
    fontSize: FONT_SIZES.base,
    lineHeight: FONT_SIZES.base * LINE_HEIGHTS.normal,
    fontWeight: FONT_WEIGHTS.medium,
    letterSpacing: LETTER_SPACING.normal,
  },

  // Body Small - вспомогательный текст
  bodySmall: {
    fontSize: FONT_SIZES.sm,
    lineHeight: FONT_SIZES.sm * LINE_HEIGHTS.normal,
    fontWeight: FONT_WEIGHTS.regular,
    letterSpacing: LETTER_SPACING.normal,
  },

  // Caption - подписи и метаданные
  caption: {
    fontSize: FONT_SIZES.xs,
    lineHeight: FONT_SIZES.xs * LINE_HEIGHTS.normal,
    fontWeight: FONT_WEIGHTS.medium,
    letterSpacing: LETTER_SPACING.wide,
  },

  // Overline - метки и лейблы (uppercase)
  overline: {
    fontSize: FONT_SIZES.xs,
    lineHeight: FONT_SIZES.xs * LINE_HEIGHTS.normal,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.widest,
    textTransform: 'uppercase' as TextStyle['textTransform'],
  },

  // Button Large - текст больших кнопок
  buttonLarge: {
    fontSize: FONT_SIZES.base,
    lineHeight: FONT_SIZES.base * LINE_HEIGHTS.tight,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.wide,
  },

  // Button Medium - текст средних кнопок
  buttonMedium: {
    fontSize: FONT_SIZES.sm,
    lineHeight: FONT_SIZES.sm * LINE_HEIGHTS.tight,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.wide,
  },

  // Button Small - текст маленьких кнопок
  buttonSmall: {
    fontSize: FONT_SIZES.xs,
    lineHeight: FONT_SIZES.xs * LINE_HEIGHTS.tight,
    fontWeight: FONT_WEIGHTS.medium,
    letterSpacing: LETTER_SPACING.wide,
  },

  // Amount - для отображения денежных сумм (tabular numbers)
  amount: {
    fontSize: FONT_SIZES['5xl'],
    lineHeight: FONT_SIZES['5xl'] * LINE_HEIGHTS.tight,
    fontWeight: FONT_WEIGHTS.bold,
    letterSpacing: LETTER_SPACING.tighter,
    fontVariant: ['tabular-nums'] as TextStyle['fontVariant'],
  },

  // Amount Small - для меньших денежных сумм
  amountSmall: {
    fontSize: FONT_SIZES.xl,
    lineHeight: FONT_SIZES.xl * LINE_HEIGHTS.tight,
    fontWeight: FONT_WEIGHTS.semibold,
    letterSpacing: LETTER_SPACING.normal,
    fontVariant: ['tabular-nums'] as TextStyle['fontVariant'],
  },
} as const;

// Семейства шрифтов (system fonts)
export const FONT_FAMILIES = {
  // Основной шрифт - system sans-serif
  default: 'System',

  // Для цифр - tabular для выравнивания
  tabular: 'System',

  // Моноширинный (для кодов и технических данных)
  mono: 'Courier',
} as const;

// Type exports
export type TypographyStyle = keyof typeof TYPOGRAPHY;
export type FontSize = keyof typeof FONT_SIZES;
export type FontWeight = keyof typeof FONT_WEIGHTS;
