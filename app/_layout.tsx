/**
 * Root Layout - главный layout приложения
 *
 * Оборачивает приложение в:
 * - ThemeProvider (темы)
 * - Expo Router Stack
 */

import { Stack } from 'expo-router';
import { ThemeProvider } from '@/hooks/useTheme';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="demo-buttons" options={{ headerShown: false }} />
        <Stack.Screen name="demo-inputs" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
