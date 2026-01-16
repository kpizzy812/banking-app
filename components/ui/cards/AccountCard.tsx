/**
 * AccountCard Component
 *
 * Карточка счёта/карты с:
 * - Градиентным фоном
 * - Балансом
 * - Номером счёта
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
import { LinearGradient } from 'expo-linear-gradient';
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

export interface AccountCardProps {
  /** Название счёта */
  name: string;
  /** Баланс */
  balance: number;
  /** Валюта */
  currency?: string;
  /** Номер счёта (последние 4 цифры) */
  accountNumber?: string;
  /** Иконка */
  icon?: IconName;
  /** Цвета градиента */
  gradientColors?: [string, string];
  /** Callback при нажатии */
  onPress?: () => void;
  /** Кастомные стили */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const AccountCard: React.FC<AccountCardProps> = ({
  name,
  balance,
  currency = '₽',
  accountNumber,
  icon = 'card',
  gradientColors,
  onPress,
  style,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  // Цвета градиента по умолчанию
  const defaultGradient: [string, string] = [
    theme.colors.primary,
    theme.colors.primaryHover,
  ];

  const gradient = gradientColors || defaultGradient;

  const handlePressIn = () => {
    scale.value = withSpring(0.97, {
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

  // Форматирование баланса
  const formatBalance = (amount: number) => {
    return amount.toLocaleString('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      disabled={!onPress}
      style={[styles.container, animatedStyle, style]}
    >
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        {/* Header - Icon and Name */}
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Icon name={icon} size={24} color="rgba(255, 255, 255, 0.9)" />
          </View>
          <Text style={[theme.typography.bodySmall, styles.name]}>
            {name}
          </Text>
        </View>

        {/* Balance */}
        <View style={styles.balanceContainer}>
          <Text style={[theme.typography.h1, styles.balance]}>
            {formatBalance(balance)}
          </Text>
          <Text style={[theme.typography.h3, styles.currency]}>
            {currency}
          </Text>
        </View>

        {/* Account Number */}
        {accountNumber && (
          <View style={styles.footer}>
            <Text style={[theme.typography.caption, styles.accountNumber]}>
              •••• {accountNumber}
            </Text>
          </View>
        )}

        {/* Card Design Elements */}
        <View style={styles.designElement1} />
        <View style={styles.designElement2} />
      </LinearGradient>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 320,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    padding: SPACING[4],
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    color: 'rgba(255, 255, 255, 0.9)',
    flex: 1,
    textAlign: 'right',
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  balance: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '700',
  },
  currency: {
    color: 'rgba(255, 255, 255, 0.9)',
    marginLeft: SPACING[2],
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  accountNumber: {
    color: 'rgba(255, 255, 255, 0.7)',
    letterSpacing: 2,
  },
  // Декоративные элементы
  designElement1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  designElement2: {
    position: 'absolute',
    bottom: -30,
    left: -30,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
});
