/**
 * Checkbox Component
 *
 * Компонент чекбокса с:
 * - Анимацией галочки
 * - Haptic feedback
 * - Label с возможностью клика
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
  interpolate,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Icon } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface CheckboxProps {
  /** Текст label */
  label?: string;
  /** Значение checked */
  checked: boolean;
  /** Callback при изменении */
  onChange?: (checked: boolean) => void;
  /** Заблокировано */
  disabled?: boolean;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Размер чекбокса */
  size?: 'small' | 'medium' | 'large';
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
  style,
  size = 'medium',
  disableHaptics = false,
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(checked ? 1 : 0);

  React.useEffect(() => {
    scale.value = withSpring(checked ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [checked]);

  const sizes = {
    small: 20,
    medium: 24,
    large: 28,
  };

  const checkboxSize = sizes[size];

  const handlePress = () => {
    if (!disabled) {
      onChange?.(!checked);
      if (!disableHaptics) {
        // Selection haptic для переключения checkbox
        Haptics.selectionAsync();
      }
    }
  };

  // Анимация галочки
  const checkmarkStyle = useAnimatedStyle(() => {
    const scaleValue = interpolate(scale.value, [0, 1], [0, 1]);
    const opacity = interpolate(scale.value, [0, 0.5, 1], [0, 0, 1]);

    return {
      transform: [{ scale: scaleValue }],
      opacity,
    };
  });

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[styles.container, style]}
    >
      {/* Checkbox Box */}
      <View
        style={[
          styles.checkbox,
          {
            width: checkboxSize,
            height: checkboxSize,
            borderColor: checked
              ? theme.colors.primary
              : disabled
              ? theme.colors.border
              : theme.colors.textSecondary,
            backgroundColor: checked
              ? theme.colors.primary
              : 'transparent',
          },
          disabled && styles.disabled,
        ]}
      >
        {checked && (
          <Animated.View style={checkmarkStyle}>
            <Icon
              name="checkmark"
              size={checkboxSize * 0.7}
              color={theme.colors.textOnPrimary}
            />
          </Animated.View>
        )}
      </View>

      {/* Label */}
      {label && (
        <Text
          style={[
            theme.typography.bodyRegular,
            {
              color: disabled ? theme.colors.textTertiary : theme.colors.text,
            },
            styles.label,
          ]}
        >
          {label}
        </Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    borderWidth: 2,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    marginLeft: SPACING[2],
    flex: 1,
  },
  disabled: {
    opacity: 0.5,
  },
});
