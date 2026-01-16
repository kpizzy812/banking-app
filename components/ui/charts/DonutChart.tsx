/**
 * DonutChart Component
 *
 * Круговая диаграмма с правильной отрисовкой
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Svg, { Path, G, Defs, RadialGradient, Stop } from 'react-native-svg';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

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

// Конвертация полярных координат в декартовы
function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

// Функция для создания Path сегмента
function createArcPath(centerX: number, centerY: number, radius: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(centerX, centerY, radius, endAngle);
  const end = polarToCartesian(centerX, centerY, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? '0' : '1';

  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
}

export const DonutChart: React.FC<DonutChartProps> = ({
  data,
  size = 200,
  strokeWidth = 30,
  showLegend = true,
  showCenterValue = true,
  centerValue,
  style,
}) => {
  const { theme } = useTheme();

  const center = size / 2;
  const radius = (size - strokeWidth) / 2;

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
    const color = item.color || defaultColors[index % defaultColors.length];

    return {
      ...item,
      percentage,
      angle,
      color,
    };
  });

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
          <Defs>
            {/* Градиенты для объёмности каждого сегмента */}
            {segments.map((segment, index) => (
              <RadialGradient
                key={`gradient-${index}`}
                id={`gradient-${index}`}
                cx="30%"
                cy="30%"
                r="70%"
              >
                <Stop offset="0%" stopColor={segment.color} stopOpacity="1" />
                <Stop offset="100%" stopColor={segment.color} stopOpacity="0.75" />
              </RadialGradient>
            ))}
          </Defs>

          <G>
            {/* Shadow layer для глубины */}
            {segments.map((segment, index) => {
              let startAngle = 0;
              for (let i = 0; i < index; i++) {
                startAngle += segments[i].angle;
              }
              const endAngle = startAngle + segment.angle;
              const path = createArcPath(center, center, radius, startAngle, endAngle);

              return (
                <Path
                  key={`shadow-${index}`}
                  d={path}
                  stroke="#000000"
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeLinecap="round"
                  opacity={0.12}
                  transform={`translate(0, 2)`}
                />
              );
            })}

            {/* Основные сегменты с градиентом */}
            {segments.map((segment, index) => {
              let startAngle = 0;
              for (let i = 0; i < index; i++) {
                startAngle += segments[i].angle;
              }
              const endAngle = startAngle + segment.angle;
              const path = createArcPath(center, center, radius, startAngle, endAngle);

              return (
                <Path
                  key={index}
                  d={path}
                  stroke={`url(#gradient-${index})`}
                  strokeWidth={strokeWidth}
                  fill="none"
                  strokeLinecap="round"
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
                  {
                    backgroundColor: segment.color,
                    shadowColor: segment.color,
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.3,
                    shadowRadius: 3,
                    elevation: 3,
                  },
                ]}
              />
              <View style={styles.legendText}>
                <Text
                  style={[
                    theme.typography.bodySmall,
                    {
                      color: theme.colors.text,
                      flex: 1,
                      marginRight: SPACING[2],
                    },
                  ]}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {segment.label}
                </Text>
                <Text
                  style={[
                    theme.typography.bodySmall,
                    {
                      color: theme.colors.textSecondary,
                      fontWeight: '600',
                      minWidth: 45,
                      textAlign: 'right',
                    },
                  ]}
                >
                  {segment.percentage.toFixed(0)}%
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
    width: '100%',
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
    marginTop: SPACING[4],
    gap: SPACING[1],
    paddingHorizontal: SPACING[2],
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING[1],
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 3,
    marginRight: SPACING[2],
  },
  legendText: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
