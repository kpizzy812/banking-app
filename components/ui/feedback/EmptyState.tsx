/**
 * EmptyState Component
 *
 * Пустое состояние с:
 * - Иконкой
 * - Заголовком
 * - Описанием
 * - Опциональной кнопкой действия
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Icon, IconName } from '@/constants/Icons';
import { Button } from '@/components/ui/buttons/Button';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface EmptyStateProps {
  /** Иконка */
  icon?: IconName;
  /** Заголовок */
  title: string;
  /** Описание */
  description?: string;
  /** Текст кнопки действия */
  actionLabel?: string;
  /** Callback кнопки действия */
  onAction?: () => void;
  /** Кастомные стили */
  style?: ViewStyle;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'document-text',
  title,
  description,
  actionLabel,
  onAction,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, style]}>
      {/* Icon */}
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: theme.colors.surfaceElevated,
          },
        ]}
      >
        <Icon name={icon} size={48} color={theme.colors.textTertiary} />
      </View>

      {/* Title */}
      <Text
        style={[
          theme.typography.h3,
          { color: theme.colors.text },
          styles.title,
        ]}
      >
        {title}
      </Text>

      {/* Description */}
      {description && (
        <Text
          style={[
            theme.typography.bodyRegular,
            { color: theme.colors.textSecondary },
            styles.description,
          ]}
        >
          {description}
        </Text>
      )}

      {/* Action Button */}
      {actionLabel && onAction && (
        <Button
          title={actionLabel}
          variant="primary"
          size="medium"
          onPress={onAction}
          style={styles.button}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING[12],
    paddingHorizontal: SPACING[6],
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING[4],
  },
  title: {
    textAlign: 'center',
    marginBottom: SPACING[2],
  },
  description: {
    textAlign: 'center',
    marginBottom: SPACING[6],
  },
  button: {
    minWidth: 160,
  },
});
