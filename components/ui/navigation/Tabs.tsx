/**
 * Tabs Component
 *
 * Горизонтальные вкладки с:
 * - Анимированным индикатором
 * - Горизонтальным скроллом
 * - Haptic feedback
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ViewStyle,
  LayoutChangeEvent,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface Tab {
  label: string;
  value: string;
}

export interface TabsProps {
  /** Список табов */
  tabs: Tab[];
  /** Активный таб */
  activeTab: string;
  /** Callback при изменении таба */
  onTabChange: (value: string) => void;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
  style,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();
  const [tabLayouts, setTabLayouts] = useState<{ [key: string]: { x: number; width: number } }>({});

  const indicatorX = useSharedValue(0);
  const indicatorWidth = useSharedValue(0);

  // Обновляем позицию индикатора при изменении активного таба
  React.useEffect(() => {
    const activeLayout = tabLayouts[activeTab];
    if (activeLayout) {
      indicatorX.value = withTiming(activeLayout.x, {
        duration: 250,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
      indicatorWidth.value = withTiming(activeLayout.width, {
        duration: 250,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    }
  }, [activeTab, tabLayouts]);

  const handleTabPress = (value: string) => {
    if (value !== activeTab) {
      onTabChange(value);
      if (!disableHaptics) {
        // Selection haptic для переключения между табами
        Haptics.selectionAsync();
      }
    }
  };

  const handleTabLayout = (value: string, event: LayoutChangeEvent) => {
    const { x, width } = event.nativeEvent.layout;
    setTabLayouts((prev) => ({
      ...prev,
      [value]: { x, width },
    }));
  };

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
    width: indicatorWidth.value,
  }));

  return (
    <View style={[styles.container, style]}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tabs.map((tab) => {
          const isActive = tab.value === activeTab;

          return (
            <TouchableOpacity
              key={tab.value}
              onPress={() => handleTabPress(tab.value)}
              onLayout={(event) => handleTabLayout(tab.value, event)}
              style={styles.tab}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  theme.typography.bodyMedium,
                  {
                    color: isActive ? theme.colors.primary : theme.colors.textSecondary,
                  },
                  styles.tabText,
                ]}
              >
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Animated Indicator */}
      <Animated.View
        style={[
          styles.indicator,
          {
            backgroundColor: theme.colors.primary,
          },
          indicatorStyle,
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  scrollContent: {
    paddingHorizontal: SPACING[4],
    gap: SPACING[6],
  },
  tab: {
    paddingVertical: SPACING[3],
  },
  tabText: {
    textAlign: 'center',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    height: 2,
    borderRadius: 2,
  },
});
