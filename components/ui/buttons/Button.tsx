/**
 * Button Component
 *
 * Основной компонент кнопки с:
 * - 4 варианта: primary, secondary, tertiary, destructive
 * - 3 размера: small (36px), medium (48px), large (56px)
 * - Состояния: default, pressed, disabled, loading
 * - Haptic feedback при нажатии
 * - Scale анимация
 * - Поддержка иконок слева/справа
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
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

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'destructive';
export type ButtonSize = 'small' | 'medium' | 'large';

export interface ButtonProps {
  /** Текст кнопки */
  title?: string;
  /** Текст кнопки как children (альтернатива title) */
  children?: React.ReactNode;
  /** Вариант стиля кнопки */
  variant?: ButtonVariant;
  /** Размер кнопки */
  size?: ButtonSize;
  /** Иконка (используется с iconPosition) */
  icon?: IconName;
  /** Позиция иконки */
  iconPosition?: 'left' | 'right';
  /** Иконка слева от текста */
  iconLeft?: IconName;
  /** Иконка справа от текста */
  iconRight?: IconName;
  /** Только иконка без текста */
  iconOnly?: IconName;
  /** Состояние загрузки */
  loading?: boolean;
  /** Заблокирована */
  disabled?: boolean;
  /** Занимать всю ширину */
  fullWidth?: boolean;
  /** Обработчик нажатия */
  onPress?: () => void;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export const Button: React.FC<ButtonProps> = ({
  title,
  children,
  variant = 'primary',
  size = 'medium',
  icon,
  iconPosition = 'right',
  iconLeft,
  iconRight,
  iconOnly,
  loading = false,
  disabled = false,
  fullWidth = false,
  onPress,
  style,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  // Resolve icon props - icon+iconPosition takes precedence
  const resolvedIconLeft = iconLeft || (icon && iconPosition === 'left' ? icon : undefined);
  const resolvedIconRight = iconRight || (icon && iconPosition === 'right' ? icon : undefined);

  // Resolve button text - children takes precedence over title
  const buttonText = typeof children === 'string' ? children : title;

  // Определение размеров
  const sizeStyles = {
    small: {
      height: 36,
      paddingHorizontal: SPACING[3],
      borderRadius: theme.borderRadius.medium,
    },
    medium: {
      height: 48,
      paddingHorizontal: SPACING[4],
      borderRadius: theme.borderRadius.medium,
    },
    large: {
      height: 56,
      paddingHorizontal: SPACING[5],
      borderRadius: theme.borderRadius.large,
    },
  };

  // Определение цветов для вариантов
  const variantStyles = {
    primary: {
      backgroundColor: disabled
        ? theme.colors.disabled
        : theme.colors.primary,
      textColor: disabled
        ? theme.colors.textSecondary
        : theme.colors.textOnPrimary,
    },
    secondary: {
      backgroundColor: disabled
        ? theme.colors.disabled
        : theme.colors.secondary,
      textColor: disabled
        ? theme.colors.textSecondary
        : theme.colors.textOnSecondary,
    },
    tertiary: {
      backgroundColor: 'transparent',
      textColor: disabled
        ? theme.colors.textSecondary
        : theme.colors.primary,
      borderWidth: 1.5,
      borderColor: disabled
        ? theme.colors.border
        : theme.colors.primary,
    },
    destructive: {
      backgroundColor: disabled
        ? theme.colors.disabled
        : theme.colors.error,
      textColor: disabled
        ? theme.colors.textSecondary
        : theme.colors.textOnPrimary,
    },
  };

  // Размеры иконок
  const iconSizes = {
    small: 16,
    medium: 20,
    large: 24,
  };

  // Стили текста
  const textStyles = {
    small: theme.typography.buttonSmall,
    medium: theme.typography.buttonMedium,
    large: theme.typography.buttonLarge,
  };

  const currentSize = sizeStyles[size];
  const currentVariant = variantStyles[variant];
  const currentIconSize = iconSizes[size];
  const currentTextStyle = textStyles[size];

  // Анимация нажатия
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  const handlePressIn = () => {
    if (!disabled && !loading) {
      scale.value = withSpring(0.95, {
        damping: 15,
        stiffness: 150,
      });
      if (!disableHaptics) {
        // Разные уровни haptic в зависимости от variant
        const hapticStyle =
          variant === 'primary' || variant === 'destructive'
            ? Haptics.ImpactFeedbackStyle.Medium
            : Haptics.ImpactFeedbackStyle.Light;
        Haptics.impactAsync(hapticStyle);
      }
    }
  };

  const handlePressOut = () => {
    if (!disabled && !loading) {
      scale.value = withSpring(1, {
        damping: 15,
        stiffness: 150,
      });
    }
  };

  const handlePress = () => {
    if (!disabled && !loading && onPress) {
      onPress();
    }
  };

  // Определение контента
  const renderContent = () => {
    if (loading) {
      return (
        <ActivityIndicator
          size="small"
          color={currentVariant.textColor}
        />
      );
    }

    if (iconOnly) {
      return (
        <Icon
          name={iconOnly}
          size={currentIconSize}
          color={currentVariant.textColor}
        />
      );
    }

    return (
      <>
        {resolvedIconLeft && (
          <Icon
            name={resolvedIconLeft}
            size={currentIconSize}
            color={currentVariant.textColor}
            style={{ marginRight: SPACING[2] }}
          />
        )}
        {buttonText && (
          <Text
            style={[
              currentTextStyle,
              { color: currentVariant.textColor },
            ]}
          >
            {buttonText}
          </Text>
        )}
        {resolvedIconRight && (
          <Icon
            name={resolvedIconRight}
            size={currentIconSize}
            color={currentVariant.textColor}
            style={{ marginLeft: SPACING[2] }}
          />
        )}
      </>
    );
  };

  return (
    <AnimatedTouchable
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[
        styles.button,
        currentSize,
        {
          backgroundColor: currentVariant.backgroundColor,
          borderWidth: currentVariant.borderWidth,
          borderColor: currentVariant.borderColor,
        },
        fullWidth && styles.fullWidth,
        iconOnly && styles.iconOnlyButton,
        disabled && styles.disabled,
        theme.shadows.sm,
        animatedStyle,
        style,
      ]}
    >
      {renderContent()}
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fullWidth: {
    width: '100%',
  },
  iconOnlyButton: {
    aspectRatio: 1,
    paddingHorizontal: 0,
  },
  disabled: {
    opacity: 0.65,
  },
  disabledText: {
    opacity: 1,
  },
});
