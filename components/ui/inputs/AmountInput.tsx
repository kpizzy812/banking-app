/**
 * AmountInput Component
 *
 * Специальный компонент для ввода денежных сумм:
 * - Крупный шрифт (Display стиль)
 * - Центрированный текст
 * - Автоматическое форматирование с разделителями
 * - Символ валюты
 * - Без границ (минималистичный дизайн)
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface AmountInputProps {
  /** Значение суммы */
  value: string;
  /** Символ валюты */
  currency?: string;
  /** Минимальное отображаемое значение (placeholder) */
  placeholder?: string;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
}

export const AmountInput: React.FC<AmountInputProps> = ({
  value,
  currency = '₽',
  placeholder = '0',
  style,
}) => {
  const { theme } = useTheme();

  // Форматирование числа с разделителями тысяч
  const formatAmount = (amount: string): string => {
    if (!amount || amount === '0') return placeholder;

    // Удаляем все кроме цифр и точки
    const cleaned = amount.replace(/[^\d.]/g, '');

    // Разделяем на целую и дробную части
    const parts = cleaned.split('.');
    const integerPart = parts[0];
    const decimalPart = parts[1];

    // Добавляем разделители тысяч
    const formatted = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

    // Возвращаем с дробной частью если есть
    if (decimalPart !== undefined) {
      // Ограничиваем дробную часть до 2 знаков
      const limitedDecimal = decimalPart.slice(0, 2);
      return `${formatted}.${limitedDecimal}`;
    }

    return formatted;
  };

  const formattedValue = formatAmount(value);
  const isEmpty = !value || value === '0' || value === '';

  return (
    <View style={[styles.container, style]}>
      <View style={styles.amountContainer}>
        {/* Currency Symbol */}
        <Text
          style={[
            theme.typography.h1,
            styles.currency,
            {
              color: isEmpty ? theme.colors.textTertiary : theme.colors.text,
            },
          ]}
        >
          {currency}
        </Text>

        {/* Amount */}
        <Text
          style={[
            theme.typography.display,
            styles.amount,
            {
              color: isEmpty ? theme.colors.textTertiary : theme.colors.text,
            },
          ]}
        >
          {formattedValue}
        </Text>
      </View>

      {/* Decimal Note */}
      {!isEmpty && value.includes('.') && (
        <Text
          style={[
            theme.typography.caption,
            styles.note,
            { color: theme.colors.textSecondary },
          ]}
        >
          Дробная часть будет округлена до копеек
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: SPACING[6],
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  currency: {
    marginRight: SPACING[2],
  },
  amount: {
    // Используем tabular-nums для выравнивания цифр
    fontVariant: ['tabular-nums'],
  },
  note: {
    marginTop: SPACING[2],
  },
});
