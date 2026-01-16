/**
 * Numpad Component
 *
 * Клавиатура для ввода сумм с:
 * - Цифрами 0-9
 * - Десятичной точкой
 * - Backspace
 * - Haptic feedback
 * - Анимацией нажатия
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
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Icon } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

export interface NumpadProps {
  /** Callback при нажатии цифры */
  onNumberPress: (number: string) => void;
  /** Callback при нажатии backspace */
  onBackspace: () => void;
  /** Callback при нажатии decimal */
  onDecimal?: () => void;
  /** Разрешить decimal */
  allowDecimal?: boolean;
  /** Кастомные стили */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

interface NumpadButtonProps {
  value: string;
  onPress: () => void;
  isSpecial?: boolean;
  icon?: 'backspace' | 'decimal';
  theme: any;
  disableHaptics?: boolean;
}

const NumpadButton: React.FC<NumpadButtonProps> = ({
  value,
  onPress,
  isSpecial = false,
  icon,
  theme,
  disableHaptics,
}) => {
  const scale = useSharedValue(1);

  const handlePressIn = () => {
    scale.value = withSpring(0.95, {
      damping: 15,
      stiffness: 300,
    });
    if (!disableHaptics) {
      // Medium haptic для кнопки удаления, Light для остальных
      const hapticStyle =
        icon === 'backspace'
          ? Haptics.ImpactFeedbackStyle.Medium
          : Haptics.ImpactFeedbackStyle.Light;
      Haptics.impactAsync(hapticStyle);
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

  return (
    <AnimatedTouchable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      style={[
        styles.button,
        {
          backgroundColor: isSpecial
            ? 'transparent'
            : theme.colors.surface,
        },
        !isSpecial && theme.shadows.sm,
        animatedStyle,
      ]}
    >
      {icon === 'backspace' ? (
        <Icon name="backspace" size={28} color={theme.colors.text} />
      ) : icon === 'decimal' ? (
        <Text
          style={[
            theme.typography.h2,
            { color: theme.colors.text },
            styles.buttonText,
          ]}
        >
          ,
        </Text>
      ) : (
        <Text
          style={[
            theme.typography.h2,
            { color: theme.colors.text },
            styles.buttonText,
          ]}
        >
          {value}
        </Text>
      )}
    </AnimatedTouchable>
  );
};

export const Numpad: React.FC<NumpadProps> = ({
  onNumberPress,
  onBackspace,
  onDecimal,
  allowDecimal = true,
  style,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();

  const handleDecimal = () => {
    if (allowDecimal && onDecimal) {
      onDecimal();
    }
  };

  // Раскладка клавиатуры
  const rows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    [allowDecimal ? ',' : '', '0', 'backspace'],
  ];

  return (
    <View style={[styles.container, style]}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((key, keyIndex) => {
            if (key === '') {
              return <View key={keyIndex} style={styles.button} />;
            }

            if (key === 'backspace') {
              return (
                <NumpadButton
                  key={keyIndex}
                  value={key}
                  onPress={onBackspace}
                  isSpecial
                  icon="backspace"
                  theme={theme}
                  disableHaptics={disableHaptics}
                />
              );
            }

            if (key === ',') {
              return (
                <NumpadButton
                  key={keyIndex}
                  value={key}
                  onPress={handleDecimal}
                  isSpecial={false}
                  icon="decimal"
                  theme={theme}
                  disableHaptics={disableHaptics}
                />
              );
            }

            return (
              <NumpadButton
                key={keyIndex}
                value={key}
                onPress={() => onNumberPress(key)}
                theme={theme}
                disableHaptics={disableHaptics}
              />
            );
          })}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingVertical: SPACING[4],
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING[3],
    gap: SPACING[3],
  },
  button: {
    flex: 1,
    height: 64,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontWeight: '600',
  },
});
