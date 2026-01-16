/**
 * NumberInput Component
 *
 * Компонент ввода только цифр:
 * - Числовая клавиатура
 * - Форматирование с разделителями тысяч (опционально)
 * - Ограничение на min/max значения
 */

import React, { useState } from 'react';
import {
  View,
  TextInput as RNTextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextInputProps as RNTextInputProps,
} from 'react-native';
import { Icon, IconName } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface NumberInputProps extends Omit<RNTextInputProps, 'style' | 'keyboardType'> {
  /** Заголовок поля */
  label?: string;
  /** Текст подсказки */
  helperText?: string;
  /** Текст ошибки */
  errorText?: string;
  /** Иконка слева */
  iconLeft?: IconName;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Обязательное поле */
  required?: boolean;
  /** Форматировать с разделителями тысяч */
  formatThousands?: boolean;
  /** Минимальное значение */
  min?: number;
  /** Максимальное значение */
  max?: number;
  /** Разрешить десятичные числа */
  allowDecimals?: boolean;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  label,
  helperText,
  errorText,
  iconLeft,
  style,
  required = false,
  editable = true,
  formatThousands = false,
  min,
  max,
  allowDecimals = false,
  value: controlledValue,
  onChangeText,
  ...inputProps
}) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const hasError = !!errorText;
  const isDisabled = !editable;

  // Форматирование числа с разделителями
  const formatNumber = (text: string): string => {
    if (!formatThousands || !text) return text;

    // Удаляем все не цифры и точки/запятые
    const cleaned = text.replace(/[^\d.,]/g, '');

    // Разделяем на целую и дробную части
    const parts = cleaned.split(/[.,]/);
    const integerPart = parts[0];
    const decimalPart = parts[1];

    // Добавляем разделители тысяч
    const formatted = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

    return decimalPart !== undefined ? `${formatted},${decimalPart}` : formatted;
  };

  // Убираем форматирование для получения числового значения
  const unformatNumber = (text: string): string => {
    return text.replace(/\s/g, '').replace(',', '.');
  };

  const handleChangeText = (text: string) => {
    // Разрешаем только цифры и опционально точку/запятую для десятичных
    let cleaned = text;

    if (allowDecimals) {
      cleaned = text.replace(/[^\d.,]/g, '');
      // Разрешаем только одну точку/запятую
      const parts = cleaned.split(/[.,]/);
      if (parts.length > 2) {
        cleaned = parts[0] + '.' + parts.slice(1).join('');
      }
    } else {
      cleaned = text.replace(/[^\d]/g, '');
    }

    // Проверяем min/max
    if (cleaned) {
      const numValue = parseFloat(unformatNumber(cleaned));
      if (min !== undefined && numValue < min) {
        cleaned = min.toString();
      }
      if (max !== undefined && numValue > max) {
        cleaned = max.toString();
      }
    }

    onChangeText?.(cleaned);
  };

  // Определяем цвет границы
  const getBorderColor = () => {
    if (hasError) return theme.colors.error;
    if (isFocused) return theme.colors.primary;
    return theme.colors.border;
  };

  // Определяем цвет иконок
  const getIconColor = () => {
    if (hasError) return theme.colors.error;
    if (isFocused) return theme.colors.primary;
    if (isDisabled) return theme.colors.textTertiary;
    return theme.colors.textSecondary;
  };

  // Отображаемое значение с форматированием
  const displayValue = formatThousands && controlledValue
    ? formatNumber(controlledValue)
    : controlledValue;

  return (
    <View style={[styles.container, style]}>
      {/* Label */}
      {label && (
        <View style={styles.labelContainer}>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.text }]}>
            {label}
          </Text>
          {required && (
            <Text style={[theme.typography.bodySmall, { color: theme.colors.error }]}>
              {' '}*
            </Text>
          )}
        </View>
      )}

      {/* Input Container */}
      <View
        style={[
          styles.inputContainer,
          {
            borderColor: getBorderColor(),
            backgroundColor: isDisabled
              ? theme.colors.disabled
              : theme.colors.surface,
          },
          isFocused && theme.shadows.sm,
        ]}
      >
        {/* Left Icon */}
        {iconLeft && (
          <View style={styles.iconLeft}>
            <Icon name={iconLeft} size={20} color={getIconColor()} />
          </View>
        )}

        {/* Number Input */}
        <RNTextInput
          {...inputProps}
          value={displayValue}
          onChangeText={handleChangeText}
          editable={editable}
          keyboardType={allowDecimals ? 'decimal-pad' : 'number-pad'}
          onFocus={(e) => {
            setIsFocused(true);
            inputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            inputProps.onBlur?.(e);
          }}
          style={[
            theme.typography.bodyRegular,
            styles.input,
            {
              color: isDisabled ? theme.colors.textTertiary : theme.colors.text,
              textAlignVertical: 'center',
            },
            iconLeft && styles.inputWithIconLeft,
          ]}
          placeholderTextColor={theme.colors.textTertiary}
        />
      </View>

      {/* Helper or Error Text */}
      {(helperText || errorText) && (
        <Text
          style={[
            theme.typography.caption,
            styles.helperText,
            {
              color: hasError ? theme.colors.error : theme.colors.textSecondary,
            },
          ]}
        >
          {errorText || helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  labelContainer: {
    flexDirection: 'row',
    marginBottom: SPACING[2],
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: SPACING[3],
  },
  input: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
  },
  inputWithIconLeft: {
    marginLeft: SPACING[2],
  },
  iconLeft: {
    justifyContent: 'center',
  },
  helperText: {
    marginTop: SPACING[1],
    marginLeft: SPACING[3],
  },
});
