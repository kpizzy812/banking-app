/**
 * LineChart Component
 *
 * Улучшенный график линии с:
 * - Плавными кривыми Безье
 * - Интерактивными точками
 * - Красивыми градиентами
 * - Анимацией появления
 * - Tooltip при нажатии
 */

import React, { useEffect, useState } from 'react';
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
  Line,
} from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';
import { LineChartData } from '@/types';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export interface LineChartProps {
  /** Данные графика */
  data: LineChartData;
  /** Высота графика */
  height?: number;
  /** Ширина графика */
  width?: number;
  /** Показать сетку */
  showGrid?: boolean;
  /** Показать точки */
  showDots?: boolean;
  /** Анимировать появление */
  animated?: boolean;
  /** Кастомные стили */
  style?: ViewStyle;
}

export const LineChart: React.FC<LineChartProps> = ({
  data,
  height = 200,
  width,
  showGrid = false,
  showDots = true,
  animated = true,
  style,
}) => {
  const { theme } = useTheme();
  const animationProgress = useSharedValue(0);
  const [selectedPoint, setSelectedPoint] = useState<number | null>(null);

  const chartWidth = width || Dimensions.get('window').width - SPACING[8];
  const chartHeight = height;
  const labelWidth = 30; // Ширина метки для центрирования
  const horizontalPadding = labelWidth / 2; // Половина ширины метки по бокам
  const bottomPadding = 28; // Для меток внизу
  const topPadding = 10;

  const effectiveWidth = chartWidth - horizontalPadding * 2;
  const effectiveHeight = chartHeight - bottomPadding - topPadding;

  // Анимация появления
  useEffect(() => {
    if (animated) {
      animationProgress.value = withTiming(1, {
        duration: 1800,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
    } else {
      animationProgress.value = 1;
    }
  }, [data]);

  // Проверка данных
  if (!data.datasets || data.datasets.length === 0 || !data.datasets[0].data) {
    return (
      <View style={[styles.container, { height: chartHeight, width: chartWidth }, style]}>
        <Text style={{ color: theme.colors.textSecondary }}>Нет данных</Text>
      </View>
    );
  }

  const dataset = data.datasets[0];
  const values = dataset.data;

  // Находим min и max значения с отступами для красоты
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);
  const valueRange = maxValue - minValue || 1;
  const paddingValue = valueRange * 0.1; // 10% padding сверху и снизу

  // Конвертируем точки данных в координаты SVG
  const points = values.map((value, index) => {
    const x = horizontalPadding + (index / (values.length - 1)) * effectiveWidth;
    const y =
      topPadding +
      effectiveHeight -
      ((value - minValue + paddingValue) / (valueRange + paddingValue * 2)) * effectiveHeight;
    return { x, y, value };
  });

  // Создаём плавную кривую Безье
  const createSmoothPath = (pts: Array<{ x: number; y: number; value: number }>) => {
    if (pts.length < 2) return '';

    let path = `M ${pts[0].x} ${pts[0].y}`;

    for (let i = 0; i < pts.length - 1; i++) {
      const current = pts[i];
      const next = pts[i + 1];

      // Контрольные точки для плавной кривой
      const controlPointX1 = current.x + (next.x - current.x) / 3;
      const controlPointY1 = current.y;
      const controlPointX2 = current.x + (2 * (next.x - current.x)) / 3;
      const controlPointY2 = next.y;

      path += ` C ${controlPointX1} ${controlPointY1}, ${controlPointX2} ${controlPointY2}, ${next.x} ${next.y}`;
    }

    return path;
  };

  const linePath = createSmoothPath(points);

  // Создаём path для градиентной заливки
  const fillPath = `${linePath} L ${points[points.length - 1].x} ${
    chartHeight - bottomPadding
  } L ${horizontalPadding} ${chartHeight - bottomPadding} Z`;

  // Анимированные props для линии
  const animatedLineProps = useAnimatedProps(() => {
    return {
      strokeDashoffset: (1 - animationProgress.value) * 1500,
    };
  });

  // Форматируем значения для tooltip
  const formatValue = (value: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const lineColor = dataset.color || theme.colors.primary;

  // Grid lines
  const gridLines = showGrid ? [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const y = topPadding + effectiveHeight * ratio;
    return y;
  }) : [];

  return (
    <View style={[styles.container, { height: chartHeight, width: chartWidth }, style]}>
      <Svg width={chartWidth} height={chartHeight}>
        <Defs>
          {/* Градиент для заливки */}
          <SvgLinearGradient id="fillGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={lineColor} stopOpacity="0.4" />
            <Stop offset="0.5" stopColor={lineColor} stopOpacity="0.2" />
            <Stop offset="1" stopColor={lineColor} stopOpacity="0" />
          </SvgLinearGradient>

          {/* Градиент для линии */}
          <SvgLinearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor={lineColor} stopOpacity="0.8" />
            <Stop offset="0.5" stopColor={lineColor} stopOpacity="1" />
            <Stop offset="1" stopColor={lineColor} stopOpacity="0.8" />
          </SvgLinearGradient>
        </Defs>

        {/* Grid lines (сетка) */}
        {showGrid && gridLines.map((y, index) => (
          <Line
            key={`grid-${index}`}
            x1={horizontalPadding}
            y1={y}
            x2={chartWidth - horizontalPadding}
            y2={y}
            stroke={theme.colors.border}
            strokeWidth={1}
            strokeDasharray="4 4"
            opacity={0.3}
          />
        ))}

        {/* Заливка под линией */}
        <Path d={fillPath} fill="url(#fillGradient)" />

        {/* Основная линия с градиентом */}
        <AnimatedPath
          d={linePath}
          stroke="url(#lineGradient)"
          strokeWidth={3.5}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1500"
          animatedProps={animatedLineProps}
        />

        {/* Shadow line для глубины */}
        <AnimatedPath
          d={linePath}
          stroke={lineColor}
          strokeWidth={8}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1500"
          opacity={0.1}
          animatedProps={animatedLineProps}
        />

        {/* Точки на линии */}
        {showDots &&
          points.map((point, index) => {
            const isSelected = selectedPoint === index;
            const dotSize = isSelected ? 7 : 5;
            const innerDotSize = isSelected ? 3.5 : 2.5;

            return (
              <React.Fragment key={index}>
                {/* Внешнее кольцо */}
                <Circle
                  cx={point.x}
                  cy={point.y}
                  r={dotSize}
                  fill={theme.colors.surface}
                  stroke={lineColor}
                  strokeWidth={isSelected ? 3 : 2.5}
                />
                {/* Центральная точка */}
                <Circle
                  cx={point.x}
                  cy={point.y}
                  r={innerDotSize}
                  fill={lineColor}
                />
                {/* Интерактивная область для нажатия */}
                <Circle
                  cx={point.x}
                  cy={point.y}
                  r={20}
                  fill="transparent"
                  onPress={() => setSelectedPoint(index === selectedPoint ? null : index)}
                />
                {/* Пульсирующее кольцо для выбранной точки */}
                {isSelected && (
                  <Circle
                    cx={point.x}
                    cy={point.y}
                    r={12}
                    fill="transparent"
                    stroke={lineColor}
                    strokeWidth={2}
                    opacity={0.3}
                  />
                )}
              </React.Fragment>
            );
          })}

        {/* Вертикальная линия для выбранной точки */}
        {selectedPoint !== null && (
          <Line
            x1={points[selectedPoint].x}
            y1={topPadding}
            x2={points[selectedPoint].x}
            y2={chartHeight - bottomPadding}
            stroke={lineColor}
            strokeWidth={1.5}
            strokeDasharray="4 4"
            opacity={0.5}
          />
        )}
      </Svg>

      {/* Tooltip для выбранной точки */}
      {selectedPoint !== null && (
        <View
          style={[
            styles.tooltip,
            {
              backgroundColor: theme.colors.surface,
              borderColor: lineColor,
              left: points[selectedPoint].x - 50,
              top: points[selectedPoint].y - 50,
            },
            theme.shadows.lg,
          ]}
        >
          <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
            {data.labels[selectedPoint]}
          </Text>
          <Text style={[theme.typography.bodyRegular, { color: lineColor, marginTop: 2, fontWeight: '600' }]}>
            {formatValue(points[selectedPoint].value)}
          </Text>
        </View>
      )}

      {/* Labels внизу */}
      {data.labels && (
        <View style={styles.labelsContainer}>
          {data.labels.map((label, index) => {
            // Показываем только первый, средний и последний label
            const isFirst = index === 0;
            const isLast = index === data.labels.length - 1;
            const isMiddle = index === Math.floor(data.labels.length / 2);
            const showLabel = isFirst || isLast || isMiddle;

            if (!showLabel) return null;

            // Вычисляем позицию точки на графике
            const pointX = horizontalPadding + (index / (data.labels.length - 1)) * effectiveWidth;

            return (
              <View
                key={index}
                style={{
                  position: 'absolute',
                  left: pointX - labelWidth / 2, // Центрируем метку относительно точки
                  width: labelWidth,
                }}
              >
                <Text
                  style={[
                    theme.typography.caption,
                    {
                      color: theme.colors.textTertiary,
                      fontSize: 11,
                      textAlign: 'center',
                    },
                  ]}
                >
                  {label}
                </Text>
              </View>
            );
          })}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  labelsContainer: {
    position: 'relative',
    marginTop: SPACING[2],
    height: 20,
    width: '100%',
  },
  tooltip: {
    position: 'absolute',
    paddingHorizontal: SPACING[3],
    paddingVertical: SPACING[2],
    borderRadius: 8,
    borderWidth: 2,
    minWidth: 100,
    alignItems: 'center',
  },
});
