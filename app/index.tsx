/**
 * Root Index - вход в приложение
 *
 * Сразу перенаправляет на основное приложение (tabs)
 */

import { Redirect } from 'expo-router';

export default function Index() {
  return <Redirect href="/(tabs)" />;
}
