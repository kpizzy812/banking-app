/**
 * TextInput Component
 *
 * Базовый компонент ввода текста с:
 * - Label (заголовок)
 * - Placeholder
 * - Helper text (подсказка)
 * - Error state (ошибка)
 * - Иконки слева/справа
 * - Disabled состояние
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

export interface TextInputProps extends Omit<RNTextInputProps, 'style'> {
  /** Заголовок поля */
  label?: string;
  /** Текст подсказки */
  helperText?: string;
  /** Текст ошибки */
  errorText?: string;
  /** Иконка слева */
  iconLeft?: IconName;
  /** Иконка справа */
  iconRight?: IconName;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Обязательное поле */
  required?: boolean;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  helperText,
  errorText,
  iconLeft,
  iconRight,
  style,
  required = false,
  editable = true,
  ...inputProps
}) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const hasError = !!errorText;
  const isDisabled = !editable;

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
          theme.shadows.sm,
        ]}
      >
        {/* Left Icon */}
        {iconLeft && (
          <View style={styles.iconLeft}>
            <Icon
              name={iconLeft}
              size={20}
              color={getIconColor()}
            />
          </View>
        )}

        {/* Text Input */}
        <RNTextInput
          {...inputProps}
          editable={editable}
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
            iconRight && styles.inputWithIconRight,
          ]}
          placeholderTextColor={theme.colors.textTertiary}
        />

        {/* Right Icon */}
        {iconRight && (
          <View style={styles.iconRight}>
            <Icon name={iconRight} size={20} color={getIconColor()} />
          </View>
        )}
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
  inputWithIconRight: {
    marginRight: SPACING[2],
  },
  iconLeft: {
    justifyContent: 'center',
  },
  iconRight: {
    justifyContent: 'center',
  },
  helperText: {
    marginTop: SPACING[1],
    marginLeft: SPACING[3],
  },
});
