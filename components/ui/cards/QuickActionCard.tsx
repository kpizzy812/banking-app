/**
 * QuickActionCard Component
 *
 * Компактная карточка быстрого действия с:
 * - Иконкой
 * - Текстом
 * - Анимацией при нажатии
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Icon, IconName } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export interface QuickActionCardProps {
  /** Текст действия */
  label: string;
  /** Иконка */
  icon: IconName;
  /** Цвет иконки */
  iconColor?: string;
  /** Цвет фона иконки */
  iconBackgroundColor?: string;
  /** Callback при нажатии */
  onPress: () => void;
  /** Кастомные стили */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const QuickActionCard: React.FC<QuickActionCardProps> = ({
  label,
  icon,
  iconColor,
  iconBackgroundColor,
  onPress,
  style,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, {
      damping: 15,
      stiffness: 300,
    });
    if (!disableHaptics) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 300,
    });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
        },
        theme.shadows.sm,
        animatedStyle,
        style,
      ]}
    >
      {/* Icon */}
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: iconBackgroundColor || theme.colors.primarySubtle,
          },
        ]}
      >
        <Icon
          name={icon}
          size={28}
          color={iconColor || theme.colors.primary}
        />
      </View>

      {/* Label */}
      <Text
        style={[
          theme.typography.bodySmall,
          { color: theme.colors.text },
          styles.label,
        ]}
        numberOfLines={2}
      >
        {label}
      </Text>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 150,
    padding: SPACING[4],
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING[3],
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    textAlign: 'center',
    fontWeight: '500',
  },
});
