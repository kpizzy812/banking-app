/**
 * Bottom Tabs Layout
 *
 * 5 главных экранов:
 * - Home (Dashboard)
 * - Transactions
 * - Cards
 * - Payments
 * - Profile
 */

import { Tabs } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Icon } from '@/constants/Icons';
import { Platform, StyleSheet } from 'react-native';
import { SPACING } from '@/constants/Theme';

export default function TabsLayout() {
  const { theme, isDark } = useTheme();

  // Haptic feedback при переключении табов
  const handleTabPress = () => {
    Haptics.selectionAsync();
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textTertiary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 88 : 64,
          paddingBottom: Platform.OS === 'ios' ? 28 : 8,
          paddingTop: 8,
          ...theme.shadows.sm,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          marginTop: 4,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Главная',
          tabBarIcon: ({ color, size }) => (
            <Icon name="home" size={size} color={color} />
          ),
        }}
        listeners={{
          tabPress: handleTabPress,
        }}
      />
      <Tabs.Screen
        name="transactions"
        options={{
          title: 'Операции',
          tabBarIcon: ({ color, size }) => (
            <Icon name="transactions" size={size} color={color} />
          ),
        }}
        listeners={{
          tabPress: handleTabPress,
        }}
      />
      <Tabs.Screen
        name="cards"
        options={{
          title: 'Карты',
          tabBarIcon: ({ color, size }) => (
            <Icon name="cards" size={size} color={color} />
          ),
        }}
        listeners={{
          tabPress: handleTabPress,
        }}
      />
      <Tabs.Screen
        name="payments"
        options={{
          title: 'Платежи',
          tabBarIcon: ({ color, size }) => (
            <Icon name="payments" size={size} color={color} />
          ),
        }}
        listeners={{
          tabPress: handleTabPress,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Профиль',
          tabBarIcon: ({ color, size }) => (
            <Icon name="profile" size={size} color={color} />
          ),
        }}
        listeners={{
          tabPress: handleTabPress,
        }}
      />
    </Tabs>
  );
}
