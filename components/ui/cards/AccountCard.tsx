/**
 * AccountCard Component
 *
 * Карточка счёта/карты с:
 * - Градиентным фоном
 * - Балансом
 * - Номером карты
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
import { Card, Account } from '@/types';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export interface AccountCardProps {
  /** Карта */
  card?: Card;
  /** Счёт */
  account?: Account;
  /** Ширина карточки */
  width?: number;
  /** Показать детали карты */
  showDetails?: boolean;
  /** Показать баланс (или скрыть звездочками) */
  balanceVisible?: boolean;
  /** Callback при нажатии */
  onPress?: () => void;
  /** Кастомные стили */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const AccountCard: React.FC<AccountCardProps> = ({
  card,
  account,
  width = 320,
  showDetails = false,
  balanceVisible = true,
  onPress,
  style,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  // Если нет card или account, показываем пустое состояние
  if (!card && !account) return null;

  const balance = account?.balance || 0;
  const cardNumber = card?.lastFourDigits || account?.accountNumber?.slice(-4) || '****';
  const cardType = card?.brand || 'card';
  const cardColor = card?.color || theme.colors.primary;
  const accountName = account?.name || 'Счёт';

  // Определяем иконку по типу карты
  const getCardIcon = (): IconName => {
    if (card?.brand === 'visa') return 'card';
    if (card?.brand === 'mastercard') return 'card';
    if (card?.brand === 'mir') return 'card';
    return 'wallet';
  };

  // Цвета градиента на основе цвета карты
  const getGradientColors = (): [string, string] => {
    if (card?.color) {
      return [card.color, adjustColorBrightness(card.color, -20)];
    }
    return [theme.colors.primary, theme.colors.primaryHover];
  };

  // Утилита для затемнения цвета
  const adjustColorBrightness = (color: string, amount: number): string => {
    const hex = color.replace('#', '');
    const num = parseInt(hex, 16);
    const r = Math.max(0, Math.min(255, (num >> 16) + amount));
    const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00ff) + amount));
    const b = Math.max(0, Math.min(255, (num & 0x0000ff) + amount));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
  };

  const gradient = getGradientColors();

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
    if (!balanceVisible) {
      return '***** ₽';
    }
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      disabled={!onPress}
      style={[styles.container, { width }, animatedStyle, style]}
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
            <Icon name={getCardIcon()} size={24} color="rgba(255, 255, 255, 0.9)" />
          </View>
          <Text style={[theme.typography.bodySmall, styles.name]}>
            {accountName}
          </Text>
        </View>

        {/* Balance */}
        <View style={styles.balanceContainer}>
          <Text style={[theme.typography.h1, styles.balance]}>
            {formatBalance(balance)}
          </Text>
        </View>

        {/* Card Details */}
        <View style={styles.footer}>
          <View style={styles.cardDetails}>
            {card?.isVirtual && (
              <View style={styles.virtualBadge}>
                <Text style={[theme.typography.caption, styles.virtualText]}>
                  Виртуальная
                </Text>
              </View>
            )}
            <Text style={[theme.typography.bodySmall, styles.accountNumber]}>
              •••• {cardNumber}
            </Text>
          </View>
          {card && (
            <Text style={[theme.typography.caption, styles.expiryDate]}>
              {String(card.expiryMonth).padStart(2, '0')}/{String(card.expiryYear).slice(-2)}
            </Text>
          )}
        </View>

        {/* Card Design Elements */}
        <View style={styles.designElement1} />
        <View style={styles.designElement2} />
      </LinearGradient>
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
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
    fontSize: 32,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[2],
  },
  virtualBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: SPACING[2],
    paddingVertical: 2,
    borderRadius: 4,
  },
  virtualText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 10,
  },
  accountNumber: {
    color: 'rgba(255, 255, 255, 0.9)',
    letterSpacing: 2,
  },
  expiryDate: {
    color: 'rgba(255, 255, 255, 0.7)',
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
