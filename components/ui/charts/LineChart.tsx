/**
 * LineChart Component
 *
 * График линии с:
 * - Анимацией рисования
 * - SVG path
 * - Градиентом заливки
 * - Точками данных
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  Dimensions,
} from 'react-native';
import Svg, {
  Path,
  Defs,
  LinearGradient as SvgLinearGradient,
  Stop,
  Circle,
} from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export interface ChartDataPoint {
  value: number;
  label?: string;
}

export interface LineChartProps {
  /** Данные графика */
  data: ChartDataPoint[];
  /** Высота графика */
  height?: number;
  /** Ширина графика */
  width?: number;
  /** Цвет линии */
  lineColor?: string;
  /** Цвет заливки градиента */
  fillColor?: string;
  /** Показать точки */
  showPoints?: boolean;
  /** Анимировать появление */
  animated?: boolean;
  /** Кастомные стили */
  style?: ViewStyle;
}

export const LineChart: React.FC<LineChartProps> = ({
  data,
  height = 200,
  width,
  lineColor,
  fillColor,
  showPoints = true,
  animated = true,
  style,
}) => {
  const { theme } = useTheme();
  const animationProgress = useSharedValue(0);

  const chartWidth = width || Dimensions.get('window').width - SPACING[8];
  const chartHeight = height;
  const padding = 20;

  const effectiveWidth = chartWidth - padding * 2;
  const effectiveHeight = chartHeight - padding * 2;

  const chartLineColor = lineColor || theme.colors.primary;
  const chartFillColor = fillColor || theme.colors.chartFill;

  // Анимация появления
  useEffect(() => {
    if (animated) {
      animationProgress.value = withTiming(1, {
        duration: 1500,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    } else {
      animationProgress.value = 1;
    }
  }, [data]);

  // Находим min и max значения
  const values = data.map((d) => d.value);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const valueRange = maxValue - minValue || 1;

  // Конвертируем точки данных в координаты SVG
  const points = data.map((point, index) => {
    const x = padding + (index / (data.length - 1)) * effectiveWidth;
    const y =
      padding +
      effectiveHeight -
      ((point.value - minValue) / valueRange) * effectiveHeight;
    return { x, y, value: point.value };
  });

  // Создаем SVG path для линии
  const linePath = points.reduce((path, point, index) => {
    if (index === 0) {
      return `M ${point.x} ${point.y}`;
    }
    // Используем кривые Безье для плавности
    const prevPoint = points[index - 1];
    const cpX = (prevPoint.x + point.x) / 2;
    return `${path} Q ${cpX} ${prevPoint.y}, ${cpX} ${(prevPoint.y + point.y) / 2} Q ${cpX} ${point.y}, ${point.x} ${point.y}`;
  }, '');

  // Создаем area path (заливка под линией)
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartHeight - padding} L ${padding} ${chartHeight - padding} Z`;

  // Анимированные props для strokeDashoffset
  const animatedLineProps = useAnimatedProps(() => {
    const pathLength = 1000; // Примерная длина пути
    return {
      strokeDashoffset: pathLength * (1 - animationProgress.value),
    };
  });

  const animatedAreaProps = useAnimatedProps(() => {
    return {
      opacity: animationProgress.value,
    };
  });

  return (
    <View style={[styles.container, style]}>
      <Svg width={chartWidth} height={chartHeight}>
        <Defs>
          <SvgLinearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor={chartLineColor} stopOpacity="0.3" />
            <Stop offset="100%" stopColor={chartLineColor} stopOpacity="0" />
          </SvgLinearGradient>
        </Defs>

        {/* Area fill */}
        <AnimatedPath
          d={areaPath}
          fill="url(#chartGradient)"
          animatedProps={animatedAreaProps}
        />

        {/* Line */}
        <AnimatedPath
          d={linePath}
          stroke={chartLineColor}
          strokeWidth={3}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={animated ? 1000 : 0}
          animatedProps={animated ? animatedLineProps : undefined}
        />

        {/* Points */}
        {showPoints &&
          points.map((point, index) => (
            <Circle
              key={index}
              cx={point.x}
              cy={point.y}
              r={4}
              fill={chartLineColor}
              opacity={animationProgress}
            />
          ))}
      </Svg>

      {/* Labels */}
      {data.some((d) => d.label) && (
        <View style={styles.labelsContainer}>
          {data.map((point, index) => (
            <Text
              key={index}
              style={[
                theme.typography.caption,
                { color: theme.colors.textTertiary },
                styles.label,
              ]}
            >
              {point.label || ''}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: SPACING[2],
  },
  label: {
    fontSize: 10,
  },
});
