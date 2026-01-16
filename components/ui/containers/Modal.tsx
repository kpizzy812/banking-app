/**
 * Modal Component
 *
 * Центральное модальное окно с:
 * - Backdrop затемнением
 * - Анимацией появления
 * - Кнопками действий
 * - Иконкой (опционально)
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  Modal as RNModal,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Icon, IconName } from '@/constants/Icons';
import { Button } from '@/components/ui/buttons/Button';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface ModalAction {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'destructive';
}

export interface ModalProps {
  /** Видимость */
  visible: boolean;
  /** Callback при закрытии */
  onClose: () => void;
  /** Заголовок */
  title: string;
  /** Описание/сообщение */
  message?: string;
  /** Иконка */
  icon?: IconName;
  /** Цвет иконки */
  iconColor?: string;
  /** Контент */
  children?: React.ReactNode;
  /** Действия (кнопки) */
  actions?: ModalAction[];
  /** Показать кнопку закрытия */
  showCloseButton?: boolean;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Можно ли закрыть нажатием на backdrop */
  dismissable?: boolean;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  visible,
  onClose,
  title,
  message,
  icon,
  iconColor,
  children,
  actions = [],
  showCloseButton = true,
  style,
  dismissable = true,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();

  const scale = useSharedValue(0.9);
  const opacity = useSharedValue(0);
  const backdropOpacity = useSharedValue(0);

  // Анимация появления/исчезновения
  useEffect(() => {
    if (visible) {
      // Открытие
      if (!disableHaptics) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
      scale.value = withSpring(1, {
        damping: 20,
        stiffness: 300,
      });
      opacity.value = withTiming(1, {
        duration: 200,
      });
      backdropOpacity.value = withTiming(1, {
        duration: 200,
      });
    } else {
      // Закрытие
      scale.value = withTiming(0.9, {
        duration: 150,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
      opacity.value = withTiming(0, {
        duration: 150,
      });
      backdropOpacity.value = withTiming(0, {
        duration: 150,
      });
    }
  }, [visible, disableHaptics]);

  const modalStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const handleBackdropPress = () => {
    if (dismissable) {
      if (!disableHaptics) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      onClose();
    }
  };

  if (!visible) return null;

  return (
    <RNModal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Backdrop */}
      <Pressable style={styles.backdrop} onPress={handleBackdropPress}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: theme.colors.overlay },
            backdropStyle,
          ]}
        />
      </Pressable>

      {/* Modal Content */}
      <View style={styles.container} pointerEvents="box-none">
        <Animated.View
          style={[
            styles.modal,
            {
              backgroundColor: theme.colors.surface,
            },
            theme.shadows.xl,
            modalStyle,
            style,
          ]}
        >
          {/* Close Button */}
          {showCloseButton && (
            <TouchableOpacity
              onPress={() => {
                if (!disableHaptics) {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }
                onClose();
              }}
              style={styles.closeButton}
              activeOpacity={0.7}
            >
              <Icon name="close" size={20} color={theme.colors.textSecondary} />
            </TouchableOpacity>
          )}

          {/* Icon */}
          {icon && (
            <View style={styles.iconContainer}>
              <View
                style={[
                  styles.iconCircle,
                  {
                    backgroundColor: iconColor
                      ? `${iconColor}20`
                      : theme.colors.primarySubtle,
                  },
                ]}
              >
                <Icon
                  name={icon}
                  size={32}
                  color={iconColor || theme.colors.primary}
                />
              </View>
            </View>
          )}

          {/* Title */}
          <Text
            style={[
              theme.typography.h2,
              { color: theme.colors.text },
              styles.title,
            ]}
          >
            {title}
          </Text>

          {/* Message */}
          {message && (
            <Text
              style={[
                theme.typography.bodyRegular,
                { color: theme.colors.textSecondary },
                styles.message,
              ]}
            >
              {message}
            </Text>
          )}

          {/* Custom Content */}
          {children && <View style={styles.content}>{children}</View>}

          {/* Actions */}
          {actions.length > 0 && (
            <View style={styles.actions}>
              {actions.map((action, index) => (
                <Button
                  key={index}
                  title={action.label}
                  variant={action.variant || 'primary'}
                  size="medium"
                  onPress={action.onPress}
                  fullWidth
                />
              ))}
            </View>
          )}
        </Animated.View>
      </View>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING[6],
  },
  modal: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 24,
    padding: SPACING[6],
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: SPACING[4],
    right: SPACING[4],
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: SPACING[4],
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    marginBottom: SPACING[3],
  },
  message: {
    textAlign: 'center',
    marginBottom: SPACING[6],
  },
  content: {
    marginBottom: SPACING[6],
  },
  actions: {
    gap: SPACING[3],
  },
});
