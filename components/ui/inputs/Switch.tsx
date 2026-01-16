/**
 * Switch Component
 *
 * Компонент переключателя с:
 * - Плавной анимацией
 * - Haptic feedback
 * - Label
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
  withTiming,
  interpolate,
  interpolateColor,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Icon } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface SwitchProps {
  /** Текст label */
  label?: string;
  /** Значение */
  value: boolean;
  /** Callback при изменении */
  onChange?: (value: boolean) => void;
  /** Заблокировано */
  disabled?: boolean;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Размер переключателя */
  size?: 'small' | 'medium' | 'large';
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const Switch: React.FC<SwitchProps> = ({
  label,
  value,
  onChange,
  disabled = false,
  style,
  size = 'medium',
  disableHaptics = false,
}) => {
  const { theme } = useTheme();
  const position = useSharedValue(value ? 1 : 0);

  React.useEffect(() => {
    position.value = withTiming(value ? 1 : 0, {
      duration: 200,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, [value]);

  const sizes = {
    small: {
      trackWidth: 44,
      trackHeight: 24,
      thumbSize: 18,
      padding: 3,
    },
    medium: {
      trackWidth: 52,
      trackHeight: 28,
      thumbSize: 22,
      padding: 3,
    },
    large: {
      trackWidth: 60,
      trackHeight: 32,
      thumbSize: 26,
      padding: 3,
    },
  };

  const { trackWidth, trackHeight, thumbSize, padding } = sizes[size];

  const handlePress = () => {
    if (!disabled) {
      onChange?.(!value);
      if (!disableHaptics) {
        // Selection haptic для переключения состояния
        Haptics.selectionAsync();
      }
    }
  };

  // Анимация трека (фона)
  const trackStyle = useAnimatedStyle(() => {
    if (disabled) {
      // Для disabled показываем статичный цвет без анимации
      return {
        backgroundColor: value ? theme.colors.primary : theme.colors.border,
      };
    }

    const backgroundColor = interpolateColor(
      position.value,
      [0, 1],
      [theme.colors.border, theme.colors.primary]
    );

    return { backgroundColor };
  });

  // Анимация кнопки
  const thumbStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      position.value,
      [0, 1],
      [padding, trackWidth - thumbSize - padding]
    );

    return {
      transform: [{ translateX }],
    };
  });

  return (
    <TouchableOpacity
      onPress={handlePress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[styles.container, style]}
    >
      {/* Switch Track */}
      <Animated.View
        style={[
          styles.track,
          {
            width: trackWidth,
            height: trackHeight,
            borderRadius: trackHeight / 2,
          },
          trackStyle,
        ]}
      >
        {/* Switch Thumb */}
        <Animated.View
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              borderRadius: thumbSize / 2,
              backgroundColor: theme.colors.textOnPrimary,
            },
            thumbStyle,
          ]}
        >
          {disabled && (
            <Icon
              name="lock"
              size={thumbSize * 0.5}
              color={theme.colors.textSecondary}
            />
          )}
        </Animated.View>
      </Animated.View>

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
  track: {
    justifyContent: 'center',
    overflow: 'hidden',
  },
  thumb: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  label: {
    marginLeft: SPACING[2],
    flex: 1,
  },
  disabled: {
    opacity: 0.5,
  },
});
