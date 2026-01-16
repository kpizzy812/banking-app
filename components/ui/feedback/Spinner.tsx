/**
 * Spinner Component
 *
 * Индикатор загрузки с:
 * - Анимацией вращения
 * - 3 размера
 * - Кастомным цветом
 */

import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Icon } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';

export interface SpinnerProps {
  /** Размер */
  size?: 'small' | 'medium' | 'large';
  /** Цвет */
  color?: string;
  /** Кастомные стили */
  style?: ViewStyle;
}

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'medium',
  color,
  style,
}) => {
  const { theme } = useTheme();
  const rotation = useSharedValue(0);

  const sizes = {
    small: 20,
    medium: 32,
    large: 48,
  };

  const spinnerSize = sizes[size];
  const spinnerColor = color || theme.colors.primary;

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, {
        duration: 1000,
        easing: Easing.linear,
      }),
      -1, // Infinite
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={[styles.container, style]}>
      <Animated.View style={animatedStyle}>
        <Icon name="reload" size={spinnerSize} color={spinnerColor} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
