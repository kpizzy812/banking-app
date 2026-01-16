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
import { QuickAction } from '@/types';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export interface QuickActionCardProps {
  /** Действие */
  action: QuickAction;
  /** Callback при нажатии */
  onPress: () => void;
  /** Кастомные стили */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const QuickActionCard: React.FC<QuickActionCardProps> = ({
  action,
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

  const iconBackgroundColor = action.color ? action.color + '20' : theme.colors.primarySubtle;
  const iconColor = action.color || theme.colors.primary;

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
            backgroundColor: iconBackgroundColor,
          },
        ]}
      >
        <Icon
          name={action.icon as IconName}
          size={22}
          color={iconColor}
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
        {action.title}
      </Text>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '22%',
    aspectRatio: 1,
    padding: SPACING[2],
    paddingTop: SPACING[3],
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING[1],
  },
  label: {
    textAlign: 'center',
    fontWeight: '500',
    fontSize: 11,
  },
});
