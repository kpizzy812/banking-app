/**
 * BottomSheet Component
 *
 * Модальное окно снизу с:
 * - Свайпом для закрытия
 * - Анимацией появления/исчезновения
 * - Backdrop с затемнением
 * - Варианты высоты: partial, full, auto
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Dimensions,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  runOnJS,
  Easing,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { Icon } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

export interface BottomSheetProps {
  /** Видимость */
  visible: boolean;
  /** Callback при закрытии */
  onClose: () => void;
  /** Заголовок */
  title?: string;
  /** Контент */
  children: React.ReactNode;
  /** Высота: 'partial' (50%), 'full' (90%), 'auto' */
  heightMode?: 'partial' | 'full' | 'auto';
  /** Кастомная высота */
  customHeight?: number;
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Показать кнопку закрытия */
  showCloseButton?: boolean;
  /** Включить свайп для закрытия */
  enableSwipeToClose?: boolean;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  title,
  children,
  heightMode = 'partial',
  customHeight,
  style,
  showCloseButton = true,
  enableSwipeToClose = true,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();

  const translateY = useSharedValue(SCREEN_HEIGHT);
  const backdropOpacity = useSharedValue(0);

  // Определяем высоту sheet
  const getSheetHeight = () => {
    if (customHeight) return customHeight;
    switch (heightMode) {
      case 'full':
        return SCREEN_HEIGHT * 0.9;
      case 'partial':
        return SCREEN_HEIGHT * 0.57;
      case 'auto':
      default:
        return undefined; // Auto height based on content
    }
  };

  const sheetHeight = getSheetHeight();

  // Анимация появления/исчезновения
  useEffect(() => {
    if (visible) {
      // Открытие
      if (!disableHaptics) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
      translateY.value = withTiming(0, {
        duration: 350,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
      backdropOpacity.value = withTiming(1, {
        duration: 250,
      });
    } else {
      // Закрытие
      translateY.value = withTiming(SCREEN_HEIGHT, {
        duration: 250,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      });
      backdropOpacity.value = withTiming(0, {
        duration: 250,
      });
    }
  }, [visible, disableHaptics]);

  // Свайп жест для закрытия (только на handle)
  const panGesture = Gesture.Pan()
    .enabled(enableSwipeToClose)
    .onUpdate((event) => {
      if (event.translationY > 0) {
        translateY.value = event.translationY;
      }
    })
    .onEnd((event) => {
      // Если свайп вниз больше 150px или скорость > 500, закрываем
      if (event.translationY > 150 || event.velocityY > 500) {
        if (!disableHaptics) {
          runOnJS(Haptics.impactAsync)(Haptics.ImpactFeedbackStyle.Light);
        }
        translateY.value = withTiming(SCREEN_HEIGHT, {
          duration: 250,
        });
        backdropOpacity.value = withTiming(0, {
          duration: 250,
        });
        runOnJS(onClose)();
      } else {
        // Возвращаем на место
        translateY.value = withTiming(0, {
          duration: 250,
        });
      }
    });

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      {/* Backdrop */}
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: 'rgba(0, 0, 0, 0.5)' },
            backdropStyle,
          ]}
        />
      </Pressable>

      {/* Sheet Content */}
      <Animated.View
        style={[
          styles.sheet,
          {
            backgroundColor: theme.colors.surface,
            height: sheetHeight,
          },
          sheetStyle,
          style,
        ]}
      >
        {/* Handle (drag indicator) - только handle имеет gesture */}
        {enableSwipeToClose && (
          <GestureDetector gesture={panGesture}>
            <View style={styles.handleContainer}>
              <View
                style={[
                  styles.handle,
                  { backgroundColor: theme.colors.border },
                ]}
              />
            </View>
          </GestureDetector>
        )}

        {/* Header */}
        {(title || showCloseButton) && (
          <View style={styles.header}>
            <Text
              style={[
                theme.typography.h3,
                { color: theme.colors.text },
                styles.title,
              ]}
              numberOfLines={1}
            >
              {title || ''}
            </Text>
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
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* Content */}
        <View style={styles.content}>{children}</View>
      </Animated.View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: SPACING[6],
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: SPACING[2],
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING[4],
    paddingVertical: SPACING[3],
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  title: {
    flex: 1,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -8,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING[4],
    paddingTop: SPACING[4],
  },
});
