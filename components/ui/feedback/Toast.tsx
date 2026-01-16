/**
 * Toast Component
 *
 * Уведомления с:
 * - Анимацией появления/исчезновения
 * - Автоскрытием
 * - Типами: success, error, warning, info
 * - Haptic feedback
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Icon, IconName } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TOAST_WIDTH = SCREEN_WIDTH - SPACING[8];

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
  /** Тип тоста */
  type: ToastType;
  /** Сообщение */
  message: string;
  /** Заголовок */
  title?: string;
  /** Видимость */
  visible: boolean;
  /** Callback при скрытии */
  onHide?: () => void;
  /** Длительность показа (мс) */
  duration?: number;
  /** Отключить автоскрытие */
  disableAutoHide?: boolean;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const Toast: React.FC<ToastProps> = ({
  type,
  message,
  title,
  visible,
  onHide,
  duration = 3000,
  disableAutoHide = false,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();

  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);

  // Конфигурация для разных типов
  const getToastConfig = () => {
    switch (type) {
      case 'success':
        return {
          icon: 'checkmark-circle' as IconName,
          iconColor: theme.colors.success,
          backgroundColor: theme.colors.successBg,
          borderColor: theme.colors.success,
        };
      case 'error':
        return {
          icon: 'close-circle' as IconName,
          iconColor: theme.colors.error,
          backgroundColor: theme.colors.errorBg,
          borderColor: theme.colors.error,
        };
      case 'warning':
        return {
          icon: 'warning' as IconName,
          iconColor: theme.colors.warning,
          backgroundColor: theme.colors.warningBg,
          borderColor: theme.colors.warning,
        };
      case 'info':
        return {
          icon: 'information-circle' as IconName,
          iconColor: theme.colors.info,
          backgroundColor: theme.colors.infoBg,
          borderColor: theme.colors.info,
        };
    }
  };

  const config = getToastConfig();

  // Анимация появления/исчезновения
  useEffect(() => {
    if (visible) {
      // Появление
      translateY.value = withSpring(Platform.OS === 'ios' ? 60 : 20, {
        damping: 20,
        stiffness: 300,
      });
      opacity.value = withTiming(1, {
        duration: 200,
      });

      // Haptic feedback
      if (!disableHaptics) {
        switch (type) {
          case 'success':
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            break;
          case 'error':
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            break;
          case 'warning':
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            break;
          default:
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
      }

      // Автоскрытие
      if (!disableAutoHide && onHide) {
        const timer = setTimeout(() => {
          translateY.value = withTiming(-100, {
            duration: 250,
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          });
          opacity.value = withTiming(0, {
            duration: 250,
          }, () => {
            runOnJS(onHide)();
          });
        }, duration);

        return () => clearTimeout(timer);
      }
    } else {
      // Скрытие
      translateY.value = withTiming(-100, {
        duration: 250,
      });
      opacity.value = withTiming(0, {
        duration: 250,
      });
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          backgroundColor: config.backgroundColor,
          borderColor: config.borderColor,
        },
        theme.shadows.md,
        animatedStyle,
      ]}
    >
      {/* Icon */}
      <View style={styles.iconContainer}>
        <Icon name={config.icon} size={24} color={config.iconColor} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {title && (
          <Text
            style={[
              theme.typography.bodyMedium,
              { color: theme.colors.text },
              styles.title,
            ]}
            numberOfLines={1}
          >
            {title}
          </Text>
        )}
        <Text
          style={[
            theme.typography.bodySmall,
            { color: theme.colors.textSecondary },
          ]}
          numberOfLines={2}
        >
          {message}
        </Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: SPACING[4],
    width: TOAST_WIDTH,
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING[3],
    borderRadius: 12,
    borderWidth: 1,
    zIndex: 9999,
  },
  iconContainer: {
    marginRight: SPACING[3],
  },
  content: {
    flex: 1,
  },
  title: {
    marginBottom: SPACING[1],
    fontWeight: '600',
  },
});
