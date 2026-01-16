/**
 * TransactionCard Component
 *
 * Карточка транзакции с:
 * - Иконкой категории
 * - Описанием и мерчантом
 * - Суммой (цвет по типу)
 * - Датой
 * - Анимацией при нажатии
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  Image,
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
import { Transaction } from '@/types';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export interface TransactionCardProps {
  /** Транзакция */
  transaction: Transaction;
  /** Callback при нажатии */
  onPress?: () => void;
  /** Кастомные стили */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const TransactionCard: React.FC<TransactionCardProps> = ({
  transaction,
  onPress,
  style,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  if (!transaction) return null;

  const {
    type,
    amount,
    description,
    merchant,
    date,
    category,
    metadata,
  } = transaction;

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
  const formatDate = (dateString: string) => {
    if (!dateString) return '';

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';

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

  // Форматирование времени
  const formatTime = (dateString: string) => {
    if (!dateString) return '';

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';

    return date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Форматирование суммы
  const formatAmount = (amount: number) => {
    const absAmount = Math.abs(amount);
    const formatted = absAmount.toLocaleString('ru-RU', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    });
    return type === 'income' ? `+${formatted}` : `−${formatted}`;
  };

  // Получаем иконку и цвет
  const icon = (metadata?.icon as IconName) || 'cash';
  const iconColor = metadata?.color || theme.colors.textSecondary;
  const logo = metadata?.logo;
  const amountColor = type === 'income' ? theme.colors.success : theme.colors.text;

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
        animatedStyle,
        style,
      ]}
    >
      {/* Иконка или логотип категории */}
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: logo ? theme.colors.surface : iconColor + '20' },
          logo && theme.shadows.sm,
        ]}
      >
        {logo ? (
          <Image source={logo} style={styles.logo} resizeMode="contain" />
        ) : (
          <Icon name={icon} size={24} color={iconColor} />
        )}
      </View>

      {/* Информация о транзакции */}
      <View style={styles.infoContainer}>
        <Text
          style={[theme.typography.bodyRegular, { color: theme.colors.text }]}
          numberOfLines={1}
        >
          {merchant || description || 'Транзакция'}
        </Text>
        <Text
          style={[
            theme.typography.caption,
            { color: theme.colors.textSecondary, marginTop: 2 },
          ]}
        >
          {formatDate(date)} • {formatTime(date)}
        </Text>
      </View>

      {/* Сумма */}
      <View style={styles.amountContainer}>
        <Text
          style={[
            theme.typography.bodyLarge,
            { color: amountColor, fontWeight: '600' },
          ]}
        >
          {formatAmount(amount)} ₽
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
    borderRadius: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  infoContainer: {
    flex: 1,
    marginLeft: SPACING[3],
  },
  amountContainer: {
    marginLeft: SPACING[2],
  },
});
