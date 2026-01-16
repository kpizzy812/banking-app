/**
 * SearchInput Component
 *
 * Компонент поиска с:
 * - Иконкой поиска
 * - Кнопкой очистки
 * - Автофокусом (опционально)
 */

import React, { useState, useRef } from 'react';
import {
  View,
  TextInput as RNTextInput,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  TextInputProps as RNTextInputProps,
} from 'react-native';
import { Icon } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface SearchInputProps extends Omit<RNTextInputProps, 'style'> {
  /** Callback при изменении текста поиска */
  onSearch?: (text: string) => void;
  /** Callback при очистке */
  onClear?: () => void;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Автофокус */
  autoFocus?: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  onSearch,
  onClear,
  style,
  autoFocus = false,
  value: controlledValue,
  onChangeText,
  placeholder = 'Поиск...',
  ...inputProps
}) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [internalValue, setInternalValue] = useState('');
  const inputRef = useRef<RNTextInput>(null);

  // Используем либо контролируемое значение, либо внутреннее состояние
  const value = controlledValue !== undefined ? controlledValue : internalValue;

  const handleChangeText = (text: string) => {
    if (controlledValue === undefined) {
      setInternalValue(text);
    }
    onChangeText?.(text);
    onSearch?.(text);
  };

  const handleClear = () => {
    if (controlledValue === undefined) {
      setInternalValue('');
    }
    onChangeText?.('');
    onClear?.();
    inputRef.current?.focus();
  };

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.inputContainer,
          {
            borderColor: isFocused ? theme.colors.primary : theme.colors.border,
            backgroundColor: theme.colors.surface,
          },
          isFocused && theme.shadows.sm,
        ]}
      >
        {/* Search Icon */}
        <View style={styles.iconLeft}>
          <Icon
            name="search"
            size={20}
            color={isFocused ? theme.colors.primary : theme.colors.textSecondary}
          />
        </View>

        {/* Search Input */}
        <RNTextInput
          {...inputProps}
          ref={inputRef}
          value={value}
          onChangeText={handleChangeText}
          placeholder={placeholder}
          autoFocus={autoFocus}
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
              color: theme.colors.text,
              textAlignVertical: 'center',
            },
          ]}
          placeholderTextColor={theme.colors.textTertiary}
          returnKeyType="search"
        />

        {/* Clear Button */}
        {value.length > 0 && (
          <TouchableOpacity
            onPress={handleClear}
            style={styles.clearButton}
            activeOpacity={0.6}
          >
            <Icon
              name="close-circle"
              size={20}
              color={theme.colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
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
  clearButton: {
    justifyContent: 'center',
    padding: SPACING[1],
  },
});
