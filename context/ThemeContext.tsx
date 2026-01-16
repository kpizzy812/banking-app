/**
 * ThemeContext - управление темой приложения
 *
 * Поддерживает:
 * - Light theme
 * - Dark theme
 * - Auto (следует системной теме)
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { THEME_LIGHT, THEME_DARK, Theme } from '@/constants/Theme';

type ThemeMode = 'light' | 'dark' | 'auto';

interface ThemeContextType {
  theme: Theme;
  themeMode: ThemeMode;
  isDark: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>('auto');

  // Определяем, используем ли мы темную тему
  const isDark = themeMode === 'auto'
    ? systemColorScheme === 'dark'
    : themeMode === 'dark';

  // Выбираем соответствующую тему
  const theme = isDark ? THEME_DARK : THEME_LIGHT;

  // Переключение между светлой и темной темой
  const toggleTheme = () => {
    setThemeMode((prev) => {
      if (prev === 'auto') {
        // Если было auto, переключаемся на противоположное системному
        return systemColorScheme === 'dark' ? 'light' : 'dark';
      }
      // Иначе переключаемся между light и dark
      return prev === 'light' ? 'dark' : 'light';
    });
  };

  // Обновляем тему при изменении системной темы (только если mode === 'auto')
  useEffect(() => {
    if (themeMode === 'auto') {
      // Тема автоматически обновится через isDark
    }
  }, [systemColorScheme, themeMode]);

  const value: ThemeContextType = {
    theme,
    themeMode,
    isDark,
    setThemeMode,
    toggleTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Hook для доступа к теме
 *
 * @example
 * const { theme, isDark, toggleTheme } = useTheme();
 *
 * <View style={{ backgroundColor: theme.colors.background }}>
 *   <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
 *     Hello World
 *   </Text>
 * </View>
 */
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }

  return context;
};

// Утилита для создания стилей, зависящих от темы
export const createThemedStyles = <T extends Record<string, any>>(
  stylesFn: (theme: Theme) => T
) => {
  return (theme: Theme): T => stylesFn(theme);
};
