/**
 * DonutChart Component
 *
 * Круговая диаграмма с:
 * - Анимацией заполнения сегментов
 * - Легендой
 * - Процентами
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export interface DonutChartDataPoint {
  label: string;
  value: number;
  color?: string;
}

export interface DonutChartProps {
  /** Данные диаграммы */
  data: DonutChartDataPoint[];
  /** Размер диаграммы */
  size?: number;
  /** Толщина кольца */
  strokeWidth?: number;
  /** Показать легенду */
  showLegend?: boolean;
  /** Показать проценты в центре */
  showCenterValue?: boolean;
  /** Центральное значение (если не указано, показывается сумма) */
  centerValue?: string;
  /** Анимировать появление */
  animated?: boolean;
  /** Кастомные стили */
  style?: ViewStyle;
}

export const DonutChart: React.FC<DonutChartProps> = ({
  data,
  size = 200,
  strokeWidth = 30,
  showLegend = true,
  showCenterValue = true,
  centerValue,
  animated = true,
  style,
}) => {
  const { theme } = useTheme();

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  // Цвета по умолчанию
  const defaultColors = [
    theme.colors.primary,
    theme.colors.secondary,
    theme.colors.success,
    theme.colors.warning,
    theme.colors.info,
    theme.colors.error,
  ];

  // Вычисляем общую сумму
  const total = data.reduce((sum, item) => sum + item.value, 0);

  // Создаем сегменты с процентами и углами
  const segments = data.map((item, index) => {
    const percentage = (item.value / total) * 100;
    const angle = (item.value / total) * 360;
    const strokeDasharray = `${(item.value / total) * circumference} ${circumference}`;
    const color = item.color || defaultColors[index % defaultColors.length];

    return {
      ...item,
      percentage,
      angle,
      strokeDasharray,
      color,
    };
  });

  // Shared values для анимации каждого сегмента
  const animationValues = segments.map(() => useSharedValue(0));

  useEffect(() => {
    if (animated) {
      animationValues.forEach((value, index) => {
        value.value = withDelay(
          index * 100,
          withTiming(1, {
            duration: 800,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          })
        );
      });
    } else {
      animationValues.forEach((value) => {
        value.value = 1;
      });
    }
  }, [data]);

  // Форматирование суммы
  const formatTotal = () => {
    if (centerValue) return centerValue;
    return total.toLocaleString('ru-RU', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
  };

  return (
    <View style={[styles.container, style]}>
      {/* Donut Chart */}
      <View style={styles.chartContainer}>
        <Svg width={size} height={size}>
          <G rotation="-90" origin={`${center}, ${center}`}>
            {segments.map((segment, index) => {
              // Вычисляем rotation для каждого сегмента
              const previousAngles = segments
                .slice(0, index)
                .reduce((sum, s) => sum + s.angle, 0);

              const animatedProps = useAnimatedProps(() => {
                const progress = animationValues[index].value;
                const currentCircumference = (segment.value / total) * circumference * progress;
                return {
                  strokeDasharray: `${currentCircumference} ${circumference}`,
                };
              });

              return (
                <AnimatedCircle
                  key={index}
                  cx={center}
                  cy={center}
                  r={radius}
                  stroke={segment.color}
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeDashoffset={-previousAngles * (circumference / 360)}
                  strokeLinecap="round"
                  animatedProps={animated ? animatedProps : undefined}
                  strokeDasharray={!animated ? segment.strokeDasharray : undefined}
                />
              );
            })}
          </G>
        </Svg>

        {/* Center Value */}
        {showCenterValue && (
          <View style={styles.centerValueContainer}>
            <Text
              style={[
                theme.typography.h2,
                { color: theme.colors.text },
                styles.centerValue,
              ]}
            >
              {formatTotal()}
            </Text>
            <Text
              style={[
                theme.typography.caption,
                { color: theme.colors.textSecondary },
              ]}
            >
              {centerValue ? '' : '₽'}
            </Text>
          </View>
        )}
      </View>

      {/* Legend */}
      {showLegend && (
        <View style={styles.legend}>
          {segments.map((segment, index) => (
            <View key={index} style={styles.legendItem}>
              <View
                style={[
                  styles.legendColor,
                  { backgroundColor: segment.color },
                ]}
              />
              <View style={styles.legendText}>
                <Text
                  style={[
                    theme.typography.bodySmall,
                    { color: theme.colors.text },
                  ]}
                  numberOfLines={1}
                >
                  {segment.label}
                </Text>
                <Text
                  style={[
                    theme.typography.caption,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {segment.percentage.toFixed(1)}%
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  chartContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerValueContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerValue: {
    fontWeight: '700',
  },
  legend: {
    width: '100%',
    marginTop: SPACING[6],
    gap: SPACING[3],
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendColor: {
    width: 16,
    height: 16,
    borderRadius: 4,
    marginRight: SPACING[3],
  },
  legendText: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
