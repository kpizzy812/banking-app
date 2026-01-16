/**
 * PasswordInput Component
 *
 * Компонент ввода пароля с функцией показа/скрытия
 */

import React, { useState } from 'react';
import {
  View,
  TextInput as RNTextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextInputProps as RNTextInputProps,
} from 'react-native';
import { Icon } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface PasswordInputProps extends Omit<RNTextInputProps, 'style' | 'secureTextEntry'> {
  /** Заголовок поля */
  label?: string;
  /** Текст подсказки */
  helperText?: string;
  /** Текст ошибки */
  errorText?: string;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Обязательное поле */
  required?: boolean;
}

export const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  helperText,
  errorText,
  style,
  required = false,
  editable = true,
  ...inputProps
}) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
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
        {/* Lock Icon */}
        <View style={styles.iconLeft}>
          <Icon name="lock" size={20} color={getIconColor()} />
        </View>

        {/* Password Input */}
        <RNTextInput
          {...inputProps}
          editable={editable}
          secureTextEntry={!isPasswordVisible}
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
          ]}
          placeholderTextColor={theme.colors.textTertiary}
        />

        {/* Toggle Visibility Button */}
        <TouchableOpacity
          onPress={() => setIsPasswordVisible(!isPasswordVisible)}
          style={styles.iconRight}
          disabled={isDisabled}
          activeOpacity={0.6}
        >
          <Icon
            name={isPasswordVisible ? 'eye' : 'eye-off'}
            size={20}
            color={getIconColor()}
          />
        </TouchableOpacity>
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
    marginLeft: SPACING[2],
    marginRight: SPACING[2],
  },
  iconLeft: {
    justifyContent: 'center',
  },
  iconRight: {
    justifyContent: 'center',
    padding: SPACING[1],
  },
  helperText: {
    marginTop: SPACING[1],
    marginLeft: SPACING[3],
  },
});
