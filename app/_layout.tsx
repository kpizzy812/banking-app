/**
 * Root Layout - главный layout приложения
 *
 * Оборачивает приложение в:
 * - GestureHandlerRootView (для жестов)
 * - ThemeProvider (темы)
 * - Expo Router Stack
 */

import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ThemeProvider } from '@/hooks/useTheme';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="transfer/input" />
          <Stack.Screen name="transfer/confirm" />
          <Stack.Screen name="transfer/success" />
          <Stack.Screen name="transaction/[id]" />
          <Stack.Screen name="demo-foundation" />
          <Stack.Screen name="demo-buttons" />
          <Stack.Screen name="demo-inputs" />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
