/**
 * TransactionCard Component
 *
 * Карточка транзакции с:
 * - Иконкой категории
 * - Названием и датой
 * - Суммой с цветом по типу
 * - Статусом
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

export type TransactionType = 'income' | 'expense';
export type TransactionStatus = 'completed' | 'pending' | 'failed';

export interface TransactionCardProps {
  /** Название транзакции */
  title: string;
  /** Категория */
  category?: string;
  /** Сумма */
  amount: number;
  /** Валюта */
  currency?: string;
  /** Тип транзакции */
  type: TransactionType;
  /** Дата */
  date: Date;
  /** Статус */
  status?: TransactionStatus;
  /** Иконка категории */
  icon?: IconName;
  /** Callback при нажатии */
  onPress?: () => void;
  /** Кастомные стили */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const TransactionCard: React.FC<TransactionCardProps> = ({
  title,
  category,
  amount,
  currency = '₽',
  type,
  date,
  status = 'completed',
  icon,
  onPress,
  style,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  // Определяем иконку по умолчанию
  const defaultIcon: IconName = icon || (type === 'income' ? 'receive' : 'send');

  // Цвет суммы в зависимости от типа
  const getAmountColor = () => {
    if (status === 'pending') return theme.colors.pending;
    if (status === 'failed') return theme.colors.error;
    return type === 'income' ? theme.colors.income : theme.colors.expense;
  };

  // Цвет фона иконки
  const getIconBackgroundColor = () => {
    if (status === 'pending') return theme.colors.warningBg;
    if (status === 'failed') return theme.colors.errorBg;
    return type === 'income' ? theme.colors.successBg : theme.colors.errorBg;
  };

  // Цвет иконки
  const getIconColor = () => {
    if (status === 'pending') return theme.colors.pending;
    if (status === 'failed') return theme.colors.error;
    return type === 'income' ? theme.colors.income : theme.colors.expense;
  };

  const handlePressIn = () => {
    scale.value = withSpring(0.98, {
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

  // Форматирование даты
  const formatDate = (date: Date) => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Сегодня';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Вчера';
    } else {
      return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'short',
      });
    }
  };

  // Форматирование суммы
  const formatAmount = (amount: number) => {
    const formatted = amount.toLocaleString('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return type === 'income' ? `+${formatted}` : `-${formatted}`;
  };

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      disabled={!onPress}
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
      {/* Left - Icon */}
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: getIconBackgroundColor(),
          },
        ]}
      >
        <Icon name={defaultIcon} size={24} color={getIconColor()} />
      </View>

      {/* Center - Info */}
      <View style={styles.info}>
        <Text
          style={[
            theme.typography.bodyMedium,
            { color: theme.colors.text },
            styles.title,
          ]}
          numberOfLines={1}
        >
          {title}
        </Text>
        <View style={styles.details}>
          {category && (
            <>
              <Text
                style={[
                  theme.typography.caption,
                  { color: theme.colors.textSecondary },
                ]}
              >
                {category}
              </Text>
              <Text
                style={[
                  theme.typography.caption,
                  { color: theme.colors.textTertiary },
                ]}
              >
                {' • '}
              </Text>
            </>
          )}
          <Text
            style={[
              theme.typography.caption,
              { color: theme.colors.textSecondary },
            ]}
          >
            {formatDate(date)}
          </Text>
          {status === 'pending' && (
            <>
              <Text
                style={[
                  theme.typography.caption,
                  { color: theme.colors.textTertiary },
                ]}
              >
                {' • '}
              </Text>
              <Text
                style={[
                  theme.typography.caption,
                  { color: theme.colors.pending },
                ]}
              >
                В обработке
              </Text>
            </>
          )}
        </View>
      </View>

      {/* Right - Amount */}
      <View style={styles.amountContainer}>
        <Text
          style={[
            theme.typography.bodyMedium,
            {
              color: getAmountColor(),
              fontWeight: '600',
            },
          ]}
        >
          {formatAmount(amount)} {currency}
        </Text>
      </View>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING[3],
    borderRadius: 16,
    marginVertical: SPACING[1],
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING[3],
  },
  info: {
    flex: 1,
  },
  title: {
    marginBottom: SPACING[1],
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountContainer: {
    marginLeft: SPACING[2],
  },
});
