/**
 * Radio Component
 *
 * Компонент радио-кнопки с:
 * - Анимацией выбора
 * - Haptic feedback
 * - Группировкой опций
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
  interpolate,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface RadioOption {
  label: string;
  value: string;
  description?: string;
}

export interface RadioProps {
  /** Список опций */
  options: RadioOption[];
  /** Выбранное значение */
  value?: string;
  /** Callback при выборе */
  onChange?: (value: string) => void;
  /** Заблокировано */
  disabled?: boolean;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Размер радио-кнопки */
  size?: 'small' | 'medium' | 'large';
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const Radio: React.FC<RadioProps> = ({
  options,
  value,
  onChange,
  disabled = false,
  style,
  size = 'medium',
  disableHaptics = false,
}) => {
  const { theme } = useTheme();

  const sizes = {
    small: 20,
    medium: 24,
    large: 28,
  };

  const radioSize = sizes[size];
  const innerSize = radioSize * 0.5;

  const handleSelect = (optionValue: string) => {
    if (!disabled && value !== optionValue) {
      onChange?.(optionValue);
      if (!disableHaptics) {
        // Selection haptic для выбора опции
        Haptics.selectionAsync();
      }
    }
  };

  return (
    <View style={[styles.container, style]}>
      {options.map((option) => {
        const isSelected = value === option.value;

        return (
          <RadioButton
            key={option.value}
            option={option}
            isSelected={isSelected}
            onPress={() => handleSelect(option.value)}
            disabled={disabled}
            size={radioSize}
            innerSize={innerSize}
            theme={theme}
          />
        );
      })}
    </View>
  );
};

// Отдельный компонент для одной радио-кнопки
const RadioButton: React.FC<{
  option: RadioOption;
  isSelected: boolean;
  onPress: () => void;
  disabled: boolean;
  size: number;
  innerSize: number;
  theme: any;
}> = ({ option, isSelected, onPress, disabled, size, innerSize, theme }) => {
  const scale = useSharedValue(isSelected ? 1 : 0);

  React.useEffect(() => {
    scale.value = withSpring(isSelected ? 1 : 0, {
      damping: 15,
      stiffness: 150,
    });
  }, [isSelected]);

  // Анимация внутреннего круга
  const innerCircleStyle = useAnimatedStyle(() => {
    const scaleValue = interpolate(scale.value, [0, 1], [0, 1]);

    return {
      transform: [{ scale: scaleValue }],
    };
  });

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={styles.radioButton}
    >
      {/* Radio Circle */}
      <View
        style={[
          styles.radioCircle,
          {
            width: size,
            height: size,
            borderColor: isSelected
              ? theme.colors.primary
              : disabled
              ? theme.colors.border
              : theme.colors.textSecondary,
          },
          disabled && styles.disabled,
        ]}
      >
        <Animated.View
          style={[
            styles.radioInner,
            {
              width: innerSize,
              height: innerSize,
              backgroundColor: theme.colors.primary,
            },
            innerCircleStyle,
          ]}
        />
      </View>

      {/* Label and Description */}
      <View style={styles.textContainer}>
        <Text
          style={[
            theme.typography.bodyRegular,
            {
              color: disabled ? theme.colors.textTertiary : theme.colors.text,
            },
          ]}
        >
          {option.label}
        </Text>
        {option.description && (
          <Text
            style={[
              theme.typography.caption,
              {
                color: disabled
                  ? theme.colors.textTertiary
                  : theme.colors.textSecondary,
              },
              styles.description,
            ]}
          >
            {option.description}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: SPACING[3],
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  radioCircle: {
    borderWidth: 2,
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    borderRadius: 9999,
  },
  textContainer: {
    marginLeft: SPACING[2],
    flex: 1,
  },
  description: {
    marginTop: SPACING[1],
  },
  disabled: {
    opacity: 0.5,
  },
});
