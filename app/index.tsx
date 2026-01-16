/**
 * Index Screen - тестовый экран для проверки Foundation
 *
 * Показывает:
 * - Цвета из палитры
 * - Текстовые стили
 * - Иконки
 * - Кнопку переключения темы
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Icon } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';

export default function IndexScreen() {
  const { theme, isDark, toggleTheme } = useTheme();
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
            Banking App
          </Text>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
            Дизайн-система готова
          </Text>
        </View>

        {/* Theme Toggle Button */}
        <TouchableOpacity
          style={[
            styles.themeButton,
            { backgroundColor: theme.colors.primary },
            theme.shadows.md,
          ]}
          onPress={toggleTheme}
          activeOpacity={0.8}
        >
          <Icon
            name={isDark ? 'eye' : 'eye-off'}
            size={24}
            color={theme.colors.textOnPrimary}
          />
          <Text
            style={[
              theme.typography.buttonMedium,
              { color: theme.colors.textOnPrimary, marginLeft: SPACING[2] },
            ]}
          >
            {isDark ? 'Светлая тема' : 'Темная тема'}
          </Text>
        </TouchableOpacity>

        {/* Demo Buttons */}
        <TouchableOpacity
          style={[
            styles.themeButton,
            { backgroundColor: theme.colors.secondary },
            theme.shadows.md,
          ]}
          onPress={() => router.push('/demo-buttons')}
          activeOpacity={0.8}
        >
          <Icon
            name="grid"
            size={24}
            color={theme.colors.textOnSecondary}
          />
          <Text
            style={[
              theme.typography.buttonMedium,
              { color: theme.colors.textOnSecondary, marginLeft: SPACING[2] },
            ]}
          >
            Button Components Demo
          </Text>
        </TouchableOpacity>

        {/* Demo Inputs */}
        <TouchableOpacity
          style={[
            styles.themeButton,
            { backgroundColor: theme.colors.info },
            theme.shadows.md,
          ]}
          onPress={() => router.push('/demo-inputs')}
          activeOpacity={0.8}
        >
          <Icon
            name="text"
            size={24}
            color={theme.colors.textOnPrimary}
          />
          <Text
            style={[
              theme.typography.buttonMedium,
              { color: theme.colors.textOnPrimary, marginLeft: SPACING[2] },
            ]}
          >
            Input Components Demo
          </Text>
        </TouchableOpacity>

        {/* Typography Examples */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
            Типографика
          </Text>
          <Text style={[theme.typography.display, { color: theme.colors.text }]}>
            ₽125,430
          </Text>
          <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
            Heading 1
          </Text>
          <Text style={[theme.typography.h2, { color: theme.colors.text }]}>
            Heading 2
          </Text>
          <Text style={[theme.typography.bodyLarge, { color: theme.colors.text }]}>
            Body Large - основной текст для важных блоков
          </Text>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
            Body Regular - обычный текст приложения
          </Text>
          <Text style={[theme.typography.caption, { color: theme.colors.textTertiary }]}>
            Caption - подписи и мета-информация
          </Text>
        </View>

        {/* Colors Examples */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
            Цвета
          </Text>
          <View style={styles.colorRow}>
            <View style={[
              styles.colorBox,
              {
                backgroundColor: theme.colors.primary,
                borderWidth: 2,
                borderColor: theme.colors.border
              }
            ]} />
            <Text style={[theme.typography.bodySmall, { color: theme.colors.text }]}>
              Primary
            </Text>
          </View>
          <View style={styles.colorRow}>
            <View style={[
              styles.colorBox,
              {
                backgroundColor: theme.colors.secondary,
                borderWidth: 2,
                borderColor: theme.colors.border
              }
            ]} />
            <Text style={[theme.typography.bodySmall, { color: theme.colors.text }]}>
              Secondary
            </Text>
          </View>
          <View style={styles.colorRow}>
            <View style={[
              styles.colorBox,
              {
                backgroundColor: theme.colors.success,
                borderWidth: 2,
                borderColor: theme.colors.border
              }
            ]} />
            <Text style={[theme.typography.bodySmall, { color: theme.colors.text }]}>
              Success
            </Text>
          </View>
          <View style={styles.colorRow}>
            <View style={[
              styles.colorBox,
              {
                backgroundColor: theme.colors.warning,
                borderWidth: 2,
                borderColor: theme.colors.border
              }
            ]} />
            <Text style={[theme.typography.bodySmall, { color: theme.colors.text }]}>
              Warning
            </Text>
          </View>
          <View style={styles.colorRow}>
            <View style={[
              styles.colorBox,
              {
                backgroundColor: theme.colors.error,
                borderWidth: 2,
                borderColor: theme.colors.border
              }
            ]} />
            <Text style={[theme.typography.bodySmall, { color: theme.colors.text }]}>
              Error
            </Text>
          </View>
        </View>

        {/* Icons Grid */}
        <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
          <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
            Иконки
          </Text>
          <View style={styles.iconsGrid}>
            <View style={styles.iconItem}>
              <Icon name="home" size={32} color={theme.colors.text} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="transactions" size={32} color={theme.colors.text} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="cards" size={32} color={theme.colors.text} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="payments" size={32} color={theme.colors.text} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="profile" size={32} color={theme.colors.text} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="send" size={32} color={theme.colors.primary} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="receive" size={32} color={theme.colors.success} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="scan" size={32} color={theme.colors.secondary} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="chart-line" size={32} color={theme.colors.info} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="success" size={32} color={theme.colors.success} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="error" size={32} color={theme.colors.error} />
            </View>
            <View style={styles.iconItem}>
              <Icon name="warning" size={32} color={theme.colors.warning} />
            </View>
          </View>
        </View>

        {/* Footer */}
        <Text
          style={[
            theme.typography.caption,
            { color: theme.colors.textTertiary, textAlign: 'center', marginTop: SPACING[6] },
          ]}
        >
          Foundation готов ✅ {'\n'}
          Переключите тему для проверки
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: SPACING[4],
    paddingTop: SPACING[12],
  },
  header: {
    marginBottom: SPACING[6],
  },
  themeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SPACING[6],
    paddingVertical: SPACING[3],
    borderRadius: 12,
    marginBottom: SPACING[6],
  },
  section: {
    padding: SPACING[4],
    borderRadius: 12,
    marginBottom: SPACING[4],
    gap: SPACING[3],
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[2],
  },
  colorBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
  },
  iconsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING[4],
  },
  iconItem: {
    padding: SPACING[2],
  },
});
