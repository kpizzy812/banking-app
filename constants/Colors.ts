/**
 * Цветовая система Banking App
 *
 * Включает:
 * - PRIMARY: 10 оттенков (50-900) - синий для банка
 * - SECONDARY: 10 оттенков (50-900) - оранжевый/золотой для акцентов
 * - NEUTRAL: 12 оттенков (0-1000) - градации серого
 * - SEMANTIC: Success/Warning/Error/Info по 5 оттенков
 * - COLORS_LIGHT и COLORS_DARK - маппинг для тем
 */

// PRIMARY - Синий для банковского приложения
export const PRIMARY = {
  50: '#E3F2FD',
  100: '#BBDEFB',
  200: '#90CAF9',
  300: '#64B5F6',
  400: '#42A5F5',
  500: '#1F51BA',  // Main primary color
  600: '#1E88E5',
  700: '#1976D2',
  800: '#1565C0',
  900: '#0D47A1',
} as const;

// SECONDARY - Оранжевый/Золотой для акцентов
export const SECONDARY = {
  50: '#FFF3E0',
  100: '#FFE0B2',
  200: '#FFCC80',
  300: '#FFB74D',
  400: '#FFA726',
  500: '#FF9800',  // Main secondary color
  600: '#FB8C00',
  700: '#F57C00',
  800: '#EF6C00',
  900: '#E65100',
} as const;

// NEUTRAL - Градации серого для текста, фонов, границ
export const NEUTRAL = {
  0: '#FFFFFF',
  50: '#FAFAFA',
  100: '#F5F5F5',
  200: '#EEEEEE',
  300: '#E0E0E0',
  400: '#BDBDBD',
  500: '#9E9E9E',
  600: '#757575',
  700: '#616161',
  800: '#424242',
  900: '#212121',
  950: '#121212',
  1000: '#000000',
} as const;

// SEMANTIC COLORS

// Success - Зеленый для успешных операций
export const SUCCESS = {
  50: '#E8F5E9',
  100: '#C8E6C9',
  200: '#A5D6A7',
  300: '#81C784',
  400: '#66BB6A',
  500: '#4CAF50',  // Main success
  600: '#43A047',
  700: '#388E3C',
  800: '#2E7D32',
  900: '#1B5E20',
} as const;

// Warning - Янтарный для предупреждений
export const WARNING = {
  50: '#FFF8E1',
  100: '#FFECB3',
  200: '#FFE082',
  300: '#FFD54F',
  400: '#FFCA28',
  500: '#FFC107',  // Main warning
  600: '#FFB300',
  700: '#FFA000',
  800: '#FF8F00',
  900: '#FF6F00',
} as const;

// Error - Красный для ошибок
export const ERROR = {
  50: '#FFEBEE',
  100: '#FFCDD2',
  200: '#EF9A9A',
  300: '#E57373',
  400: '#EF5350',
  500: '#F44336',  // Main error
  600: '#E53935',
  700: '#D32F2F',
  800: '#C62828',
  900: '#B71C1C',
} as const;

// Info - Голубой для информации
export const INFO = {
  50: '#E1F5FE',
  100: '#B3E5FC',
  200: '#81D4FA',
  300: '#4FC3F7',
  400: '#29B6F6',
  500: '#03A9F4',  // Main info
  600: '#039BE5',
  700: '#0288D1',
  800: '#0277BD',
  900: '#01579B',
} as const;

// LIGHT THEME - Маппинг цветов для светлой темы
export const COLORS_LIGHT = {
  // Primary colors
  primary: PRIMARY[500],
  primaryLight: PRIMARY[100],
  primaryHover: PRIMARY[600],
  primaryPressed: PRIMARY[700],
  primaryDisabled: PRIMARY[200],
  primarySubtle: PRIMARY[50],

  // Secondary colors
  secondary: SECONDARY[500],
  secondaryHover: SECONDARY[600],
  secondaryPressed: SECONDARY[700],
  secondaryDisabled: SECONDARY[200],
  secondarySubtle: SECONDARY[50],

  // Background colors
  background: NEUTRAL[0],        // Main background
  surface: NEUTRAL[50],          // Card surfaces
  surfaceElevated: NEUTRAL[100], // Elevated components
  surfaceHover: NEUTRAL[100],    // Hover state
  overlay: 'rgba(0, 0, 0, 0.5)', // Modal overlay

  // Text colors
  text: NEUTRAL[900],            // Primary text
  textSecondary: NEUTRAL[600],   // Secondary text
  textTertiary: NEUTRAL[500],    // Tertiary text
  textDisabled: NEUTRAL[400],    // Disabled text
  textOnPrimary: NEUTRAL[0],     // Text on primary color
  textOnSecondary: NEUTRAL[0],   // Text on secondary color
  textLink: PRIMARY[600],        // Links

  // Border colors
  border: NEUTRAL[300],          // Default borders
  borderLight: NEUTRAL[200],     // Light borders
  borderStrong: NEUTRAL[400],    // Strong borders
  borderFocus: PRIMARY[500],     // Focus state
  divider: NEUTRAL[200],         // Dividers

  // Semantic colors - backgrounds
  successBg: SUCCESS[50],
  warningBg: WARNING[50],
  errorBg: ERROR[50],
  infoBg: INFO[50],

  // Semantic colors - main
  success: SUCCESS[500],
  successHover: SUCCESS[700],
  warning: WARNING[500],
  warningHover: WARNING[700],
  error: ERROR[500],
  errorHover: ERROR[700],
  info: INFO[500],
  infoHover: INFO[700],

  // Semantic colors - text
  successText: SUCCESS[700],
  warningText: WARNING[700],
  errorText: ERROR[700],
  infoText: INFO[700],

  // Special colors
  income: SUCCESS[500],          // Income transactions
  expense: ERROR[500],           // Expense transactions
  pending: WARNING[500],         // Pending status

  // Chart colors
  chartLine: PRIMARY[500],
  chartFill: `${PRIMARY[500]}20`, // 20% opacity
  chartGrid: NEUTRAL[200],

  // Generic disabled state
  disabled: NEUTRAL[200],
} as const;

// DARK THEME - Маппинг цветов для темной темы
export const COLORS_DARK = {
  // Primary colors (lighter for dark background)
  primary: PRIMARY[400],
  primaryLight: PRIMARY[200],
  primaryHover: PRIMARY[300],
  primaryPressed: PRIMARY[200],
  primaryDisabled: PRIMARY[800],
  primarySubtle: PRIMARY[900],

  // Secondary colors
  secondary: SECONDARY[400],
  secondaryHover: SECONDARY[300],
  secondaryPressed: SECONDARY[200],
  secondaryDisabled: SECONDARY[800],
  secondarySubtle: SECONDARY[900],

  // Background colors
  background: NEUTRAL[950],      // Main background
  surface: NEUTRAL[900],         // Card surfaces
  surfaceElevated: NEUTRAL[800], // Elevated components
  surfaceHover: NEUTRAL[800],    // Hover state
  overlay: 'rgba(0, 0, 0, 0.7)', // Modal overlay (darker)

  // Text colors
  text: NEUTRAL[50],             // Primary text
  textSecondary: NEUTRAL[400],   // Secondary text
  textTertiary: NEUTRAL[500],    // Tertiary text
  textDisabled: NEUTRAL[600],    // Disabled text
  textOnPrimary: NEUTRAL[950],   // Text on primary color
  textOnSecondary: NEUTRAL[950], // Text on secondary color
  textLink: PRIMARY[300],        // Links

  // Border colors
  border: NEUTRAL[700],          // Default borders
  borderLight: NEUTRAL[800],     // Light borders
  borderStrong: NEUTRAL[600],    // Strong borders
  borderFocus: PRIMARY[400],     // Focus state
  divider: NEUTRAL[800],         // Dividers

  // Semantic colors - backgrounds (darker)
  successBg: `${SUCCESS[900]}40`, // 40% opacity
  warningBg: `${WARNING[900]}40`,
  errorBg: `${ERROR[900]}40`,
  infoBg: `${INFO[900]}40`,

  // Semantic colors - main (brighter for visibility)
  success: SUCCESS[400],
  successHover: SUCCESS[300],
  warning: WARNING[400],
  warningHover: WARNING[300],
  error: ERROR[400],
  errorHover: ERROR[300],
  info: INFO[400],
  infoHover: INFO[300],

  // Semantic colors - text
  successText: SUCCESS[300],
  warningText: WARNING[300],
  errorText: ERROR[300],
  infoText: INFO[300],

  // Special colors
  income: SUCCESS[400],
  expense: ERROR[400],
  pending: WARNING[400],

  // Chart colors
  chartLine: PRIMARY[400],
  chartFill: `${PRIMARY[400]}20`,
  chartGrid: NEUTRAL[800],

  // Generic disabled state
  disabled: NEUTRAL[800],
} as const;

// Type exports
export type ColorPalette = typeof COLORS_LIGHT;
export type ColorName = keyof ColorPalette;
