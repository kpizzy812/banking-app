/**
 * TopBar Component
 *
 * Верхняя панель навигации с:
 * - Кнопкой назад
 * - Заголовком
 * - Действиями справа (иконки)
 * - Вариантами: title-only, back-title, back-title-action
 */

import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
  StatusBar,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Icon, IconName } from '@/constants/Icons';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export interface TopBarAction {
  icon: IconName;
  onPress: () => void;
  testID?: string;
}

export interface TopBarProps {
  /** Заголовок */
  title?: string;
  /** Показать кнопку назад */
  showBack?: boolean;
  /** Кастомный обработчик кнопки назад */
  onBackPress?: () => void;
  /** Действия справа */
  actions?: TopBarAction[];
  /** Кастомные стили контейнера */
  style?: ViewStyle;
  /** Elevated стиль (с тенью) */
  elevated?: boolean;
  /** Отключить haptic feedback */
  disableHaptics?: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  title,
  showBack = false,
  onBackPress,
  actions = [],
  style,
  elevated = false,
  disableHaptics = false,
}) => {
  const { theme, isDark } = useTheme();
  const router = useRouter();

  const handleBackPress = () => {
    if (!disableHaptics) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    if (onBackPress) {
      onBackPress();
    } else {
      router.back();
    }
  };

  return (
    <>
      {/* Status Bar */}
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.surface}
      />

      {/* TopBar Container */}
      <View
        style={[
          styles.container,
          {
            backgroundColor: theme.colors.surface,
            borderBottomColor: theme.colors.divider,
          },
          elevated && theme.shadows.sm,
          elevated && styles.elevated,
          style,
        ]}
      >
        {/* Left Section - Back Button */}
        <View style={styles.leftSection}>
          {showBack && (
            <TouchableOpacity
              onPress={handleBackPress}
              style={styles.backButton}
              activeOpacity={0.7}
              testID="top-bar-back-button"
            >
              <Icon
                name="chevron-back"
                size={24}
                color={theme.colors.text}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Center Section - Title */}
        <View style={styles.centerSection}>
          {title && (
            <Text
              style={[
                theme.typography.h3,
                { color: theme.colors.text },
                styles.title,
              ]}
              numberOfLines={1}
            >
              {title}
            </Text>
          )}
        </View>

        {/* Right Section - Actions */}
        <View style={styles.rightSection}>
          {actions.map((action, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                if (!disableHaptics) {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }
                action.onPress();
              }}
              style={styles.actionButton}
              activeOpacity={0.7}
              testID={action.testID}
            >
              <Icon
                name={action.icon}
                size={24}
                color={theme.colors.text}
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    height: Platform.OS === 'ios' ? 56 + 44 : 56, // +44 for iOS status bar
    paddingTop: Platform.OS === 'ios' ? 44 : 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING[4],
    borderBottomWidth: 1,
  },
  elevated: {
    borderBottomWidth: 0,
  },
  leftSection: {
    width: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  centerSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rightSection: {
    width: 80,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: SPACING[2],
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  actionButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
  },
});
