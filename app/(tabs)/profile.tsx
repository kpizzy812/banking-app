/**
 * Profile Screen
 *
 * Профиль пользователя:
 * - Информация о пользователе
 * - Настройки приложения
 * - Безопасность
 * - Поддержка
 * - Выход
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Icon, IconName } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';
import { currentUser } from '@/data/mockData';
import { Switch } from '@/components/ui/inputs/Switch';

interface MenuItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: IconName;
  iconColor?: string;
  route?: string;
  action?: () => void;
  showArrow?: boolean;
  showSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (value: boolean) => void;
}

export default function ProfileScreen() {
  const { theme, isDark, toggleTheme } = useTheme();
  const router = useRouter();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Выход',
      'Вы уверены, что хотите выйти из аккаунта?',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Выйти',
          style: 'destructive',
          onPress: () => console.log('Logout'),
        },
      ]
    );
  };

  const settingsMenu: MenuItem[] = [
    {
      id: 'theme',
      title: 'Тёмная тема',
      icon: 'moon',
      showSwitch: true,
      switchValue: isDark,
      onSwitchChange: toggleTheme,
    },
    {
      id: 'notifications',
      title: 'Уведомления',
      icon: 'notification',
      showSwitch: true,
      switchValue: notificationsEnabled,
      onSwitchChange: setNotificationsEnabled,
    },
    {
      id: 'language',
      title: 'Язык',
      subtitle: '🇷🇺 Русский',
      icon: 'globe',
      showArrow: true,
      route: '/settings/language',
    },
    {
      id: 'currency',
      title: 'Валюта',
      subtitle: 'RUB (₽)',
      icon: 'cash',
      showArrow: true,
      route: '/settings/currency',
    },
  ];

  const securityMenu: MenuItem[] = [
    {
      id: 'biometric',
      title: 'Биометрия',
      subtitle: 'Face ID / Touch ID',
      icon: 'finger-print',
      showSwitch: true,
      switchValue: biometricEnabled,
      onSwitchChange: setBiometricEnabled,
    },
    {
      id: 'twoFactor',
      title: 'Двухфакторная аутентификация',
      icon: 'shield-checkmark',
      showArrow: true,
      route: '/settings/two-factor',
    },
    {
      id: 'changePassword',
      title: 'Изменить пароль',
      icon: 'lock-closed',
      showArrow: true,
      route: '/settings/change-password',
    },
    {
      id: 'devices',
      title: 'Доверенные устройства',
      icon: 'phone-portrait',
      showArrow: true,
      route: '/settings/devices',
    },
  ];

  const otherMenu: MenuItem[] = [
    {
      id: 'help',
      title: 'Помощь и поддержка',
      icon: 'help-circle',
      showArrow: true,
      route: '/help',
    },
    {
      id: 'about',
      title: 'О приложении',
      subtitle: 'Версия 1.0.0',
      icon: 'information-circle',
      showArrow: true,
      route: '/about',
    },
    {
      id: 'privacy',
      title: 'Конфиденциальность',
      icon: 'eye',
      showArrow: true,
      route: '/privacy',
    },
    {
      id: 'terms',
      title: 'Условия использования',
      icon: 'document-text',
      showArrow: true,
      route: '/terms',
    },
  ];

  const renderMenuItem = (item: MenuItem) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.menuItem,
        { borderBottomColor: theme.colors.border },
      ]}
      activeOpacity={item.showSwitch ? 1 : 0.7}
      onPress={() => {
        if (item.route) {
          console.log('Navigate to:', item.route);
        } else if (item.action) {
          item.action();
        }
      }}
      disabled={item.showSwitch}
    >
      <View style={styles.menuItemLeft}>
        <View
          style={[
            styles.menuItemIcon,
            { backgroundColor: item.iconColor ? item.iconColor + '20' : theme.colors.surfaceVariant },
          ]}
        >
          <Icon name={item.icon} size={24} color={item.iconColor || theme.colors.text} />
        </View>
        <View style={styles.menuItemText}>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.text }]}>
            {item.title}
          </Text>
          {item.subtitle && (
            <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 2 }]}>
              {item.subtitle}
            </Text>
          )}
        </View>
      </View>
      {item.showSwitch ? (
        <Switch
          value={item.switchValue || false}
          onChange={item.onSwitchChange}
        />
      ) : item.showArrow ? (
        <Icon name="chevron-forward" size={20} color={theme.colors.textTertiary} />
      ) : null}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
          Профиль
        </Text>
        <TouchableOpacity
          style={[styles.headerButton, { backgroundColor: theme.colors.surfaceVariant }]}
          activeOpacity={0.7}
        >
          <Icon name="qr-code" size={24} color={theme.colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* User Profile Card */}
        <TouchableOpacity
          style={[styles.profileCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}
          activeOpacity={0.9}
        >
          <View style={[styles.avatar, { backgroundColor: theme.colors.primary }]}>
            {currentUser.avatar ? (
              <Image source={{ uri: currentUser.avatar }} style={styles.avatarImage} />
            ) : (
              <Text style={[theme.typography.h1, { color: theme.colors.textOnPrimary }]}>
                {currentUser.firstName[0]}{currentUser.lastName[0]}
              </Text>
            )}
          </View>
          <View style={styles.profileInfo}>
            <Text style={[theme.typography.h2, { color: theme.colors.text }]}>
              {currentUser.firstName} {currentUser.lastName}
            </Text>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary, marginTop: 4 }]}>
              {currentUser.email}
            </Text>
            <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
              {currentUser.phone}
            </Text>
          </View>
          <Icon name="chevron-forward" size={24} color={theme.colors.textTertiary} />
        </TouchableOpacity>

        {/* Settings Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: SPACING[2] }]}>
            Настройки
          </Text>
          <View style={[styles.menuCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
            {settingsMenu.map(renderMenuItem)}
          </View>
        </View>

        {/* Security Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: SPACING[2] }]}>
            Безопасность
          </Text>
          <View style={[styles.menuCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
            {securityMenu.map(renderMenuItem)}
          </View>
        </View>

        {/* Other Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: SPACING[2] }]}>
            Прочее
          </Text>
          <View style={[styles.menuCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
            {otherMenu.map(renderMenuItem)}
          </View>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={[
            styles.logoutButton,
            { backgroundColor: theme.colors.surface, borderColor: theme.colors.error },
            theme.shadows.sm,
          ]}
          activeOpacity={0.7}
          onPress={handleLogout}
        >
          <Icon name="log-out" size={24} color={theme.colors.error} />
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.error, marginLeft: SPACING[2], fontWeight: '600' }]}>
            Выйти из аккаунта
          </Text>
        </TouchableOpacity>

        {/* Bottom Spacer */}
        <View style={{ height: SPACING[8] }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING[4],
    paddingTop: SPACING[15],
    paddingBottom: SPACING[4],
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingTop: SPACING[4],
    paddingHorizontal: SPACING[4],
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING[4],
    borderRadius: 20,
    marginBottom: SPACING[6],
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  profileInfo: {
    flex: 1,
    marginLeft: SPACING[4],
  },
  section: {
    marginBottom: SPACING[5],
  },
  menuCard: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING[4],
    borderBottomWidth: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING[3],
  },
  menuItemText: {
    flex: 1,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING[4],
    borderRadius: 16,
    borderWidth: 1,
  },
});
