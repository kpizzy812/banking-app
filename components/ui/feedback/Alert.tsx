/**
 * Alert Component
 *
 * Баннеры-алерты с:
 * - Типами: success, error, warning, info
 * - Dismissible опцией
 * - Иконкой
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { Icon, IconName } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export type AlertType = 'success' | 'error' | 'warning' | 'info';

export interface AlertProps {
  /** Тип алерта */
  type: AlertType;
  /** Заголовок */
  title?: string;
  /** Сообщение */
  message: string;
  /** Можно ли закрыть */
  dismissible?: boolean;
  /** Callback при закрытии */
  onDismiss?: () => void;
  /** Кастомные стили */
  style?: ViewStyle;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const Alert: React.FC<AlertProps> = ({
  type,
  title,
  message,
  dismissible = false,
  onDismiss,
  style,
  disableHaptics = false,
}) => {
  const { theme } = useTheme();

  // Конфигурация для разных типов
  const getAlertConfig = () => {
    switch (type) {
      case 'success':
        return {
          icon: 'checkmark-circle' as IconName,
          iconColor: theme.colors.success,
          backgroundColor: theme.colors.successBg,
          borderColor: theme.colors.success,
          textColor: theme.colors.successText,
        };
      case 'error':
        return {
          icon: 'close-circle' as IconName,
          iconColor: theme.colors.error,
          backgroundColor: theme.colors.errorBg,
          borderColor: theme.colors.error,
          textColor: theme.colors.errorText,
        };
      case 'warning':
        return {
          icon: 'warning' as IconName,
          iconColor: theme.colors.warning,
          backgroundColor: theme.colors.warningBg,
          borderColor: theme.colors.warning,
          textColor: theme.colors.warningText,
        };
      case 'info':
        return {
          icon: 'information-circle' as IconName,
          iconColor: theme.colors.info,
          backgroundColor: theme.colors.infoBg,
          borderColor: theme.colors.info,
          textColor: theme.colors.infoText,
        };
    }
  };

  const config = getAlertConfig();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: config.backgroundColor,
          borderColor: config.borderColor,
        },
        style,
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
              { color: config.textColor },
              styles.title,
            ]}
          >
            {title}
          </Text>
        )}
        <Text
          style={[
            theme.typography.bodySmall,
            { color: theme.colors.text },
          ]}
        >
          {message}
        </Text>
      </View>

      {/* Dismiss Button */}
      {dismissible && (
        <TouchableOpacity
          onPress={() => {
            if (!disableHaptics) {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }
            onDismiss?.();
          }}
          style={styles.dismissButton}
          activeOpacity={0.7}
        >
          <Icon name="close" size={20} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: SPACING[3],
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  iconContainer: {
    marginRight: SPACING[3],
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  title: {
    marginBottom: SPACING[1],
    fontWeight: '600',
  },
  dismissButton: {
    marginLeft: SPACING[2],
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
