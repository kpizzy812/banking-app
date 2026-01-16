/**
 * Skeleton Component
 *
 * Skeleton loader с:
 * - Shimmer анимацией
 * - Различными формами
 * - Кастомными размерами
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
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/hooks/useTheme';

export interface SkeletonProps {
  /** Ширина */
  width?: number | string;
  /** Высота */
  height?: number;
  /** Форма: rectangle, circle, rounded */
  variant?: 'rectangle' | 'circle' | 'rounded';
  /** Кастомные стили */
  style?: ViewStyle;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  variant = 'rounded',
  style,
}) => {
  const { theme } = useTheme();
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, {
        duration: 1500,
        easing: Easing.linear,
      }),
      -1, // Infinite
      false
    );
  }, []);

  const getBorderRadius = () => {
    switch (variant) {
      case 'circle':
        return typeof height === 'number' ? height / 2 : 0;
      case 'rounded':
        return 8;
      case 'rectangle':
      default:
        return 0;
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    const translateX = interpolate(shimmer.value, [0, 1], [-200, 200]);

    return {
      transform: [{ translateX }],
    };
  });

  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          borderRadius: getBorderRadius(),
          backgroundColor: theme.colors.surfaceElevated,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      <Animated.View style={[StyleSheet.absoluteFill, animatedStyle]}>
        <LinearGradient
          colors={[
            'transparent',
            'rgba(255, 255, 255, 0.3)',
            'transparent',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
