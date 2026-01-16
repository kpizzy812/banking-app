/**
 * Button Demo Screen - демонстрация всех вариантов кнопок
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Button } from '@/components/ui/buttons/Button';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export default function DemoButtonsScreen() {
  const { theme, isDark, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(false);

  const handleAsyncAction = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
            Button Component
          </Text>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
            Все варианты и состояния
          </Text>
        </View>

        {/* Theme Toggle */}
        <Button
          title={isDark ? 'Светлая тема' : 'Темная тема'}
          variant="tertiary"
          size="medium"
          iconLeft={isDark ? 'eye' : 'eye-off'}
          onPress={toggleTheme}
          fullWidth
          style={{ marginBottom: SPACING[6] }}
        />

        {/* Primary Buttons */}
        <Section title="Primary" theme={theme}>
          <Button title="Small Primary" variant="primary" size="small" fullWidth />
          <Button title="Medium Primary" variant="primary" size="medium" fullWidth />
          <Button title="Large Primary" variant="primary" size="large" fullWidth />

          <View style={styles.row}>
            <Button
              title="With Icon Left"
              variant="primary"
              iconLeft="send"
              style={{ flex: 1, marginRight: SPACING[2] }}
            />
            <Button
              title="With Icon Right"
              variant="primary"
              iconRight="arrow-forward"
              style={{ flex: 1, marginLeft: SPACING[2] }}
            />
          </View>

          <View style={styles.row}>
            <Button
              iconOnly="add"
              variant="primary"
              size="small"
              style={{ marginRight: SPACING[2] }}
            />
            <Button
              iconOnly="add"
              variant="primary"
              size="medium"
              style={{ marginRight: SPACING[2] }}
            />
            <Button
              iconOnly="add"
              variant="primary"
              size="large"
            />
          </View>

          <Button
            title={loading ? "Loading..." : "Loading State"}
            variant="primary"
            loading={loading}
            onPress={handleAsyncAction}
            fullWidth
          />

          <Button title="Disabled" variant="primary" disabled fullWidth />
        </Section>

        {/* Secondary Buttons */}
        <Section title="Secondary" theme={theme}>
          <Button title="Small Secondary" variant="secondary" size="small" fullWidth />
          <Button title="Medium Secondary" variant="secondary" size="medium" fullWidth />
          <Button title="Large Secondary" variant="secondary" size="large" fullWidth />

          <Button
            title="With Icon"
            variant="secondary"
            iconLeft="card"
            fullWidth
          />

          <Button
            iconOnly="scan"
            variant="secondary"
            size="medium"
          />

          <Button title="Disabled" variant="secondary" disabled fullWidth />
        </Section>

        {/* Tertiary Buttons */}
        <Section title="Tertiary (Outlined)" theme={theme}>
          <Button title="Small Tertiary" variant="tertiary" size="small" fullWidth />
          <Button title="Medium Tertiary" variant="tertiary" size="medium" fullWidth />
          <Button title="Large Tertiary" variant="tertiary" size="large" fullWidth />

          <Button
            title="With Icon"
            variant="tertiary"
            iconLeft="filter"
            fullWidth
          />

          <Button
            iconOnly="settings"
            variant="tertiary"
            size="medium"
          />

          <Button title="Disabled" variant="tertiary" disabled fullWidth />
        </Section>

        {/* Destructive Buttons */}
        <Section title="Destructive" theme={theme}>
          <Button title="Small Destructive" variant="destructive" size="small" fullWidth />
          <Button title="Medium Destructive" variant="destructive" size="medium" fullWidth />
          <Button title="Large Destructive" variant="destructive" size="large" fullWidth />

          <Button
            title="Delete Account"
            variant="destructive"
            iconLeft="trash"
            fullWidth
          />

          <Button
            iconOnly="close"
            variant="destructive"
            size="medium"
          />

          <Button title="Disabled" variant="destructive" disabled fullWidth />
        </Section>

        {/* Real Use Cases */}
        <Section title="Реальные примеры" theme={theme}>
          <Button
            title="Перевести средства"
            variant="primary"
            size="large"
            iconLeft="send"
            fullWidth
          />

          <Button
            title="Пополнить счет"
            variant="secondary"
            size="large"
            iconLeft="add"
            fullWidth
          />

          <View style={styles.row}>
            <Button
              title="Отмена"
              variant="tertiary"
              size="medium"
              style={{ flex: 1, marginRight: SPACING[2] }}
            />
            <Button
              title="Подтвердить"
              variant="primary"
              size="medium"
              style={{ flex: 1, marginLeft: SPACING[2] }}
            />
          </View>

          <View style={styles.row}>
            <Button
              iconOnly="home"
              variant="tertiary"
              size="large"
              style={{ marginRight: SPACING[2] }}
            />
            <Button
              iconOnly="transactions"
              variant="tertiary"
              size="large"
              style={{ marginRight: SPACING[2] }}
            />
            <Button
              iconOnly="cards"
              variant="primary"
              size="large"
              style={{ marginRight: SPACING[2] }}
            />
            <Button
              iconOnly="payments"
              variant="tertiary"
              size="large"
              style={{ marginRight: SPACING[2] }}
            />
            <Button
              iconOnly="profile"
              variant="tertiary"
              size="large"
            />
          </View>
        </Section>

        {/* Footer note */}
        <Text
          style={[
            theme.typography.caption,
            {
              color: theme.colors.textTertiary,
              textAlign: 'center',
              marginTop: SPACING[4],
              marginBottom: SPACING[8],
            },
          ]}
        >
          Нажмите на кнопки чтобы увидеть анимацию и haptic feedback
        </Text>
      </ScrollView>
    </View>
  );
}

// Section компонент для группировки
const Section: React.FC<{
  title: string;
  theme: any;
  children: React.ReactNode;
}> = ({ title, theme, children }) => (
  <View style={[styles.section, { backgroundColor: theme.colors.surface }]}>
    <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: SPACING[4] }]}>
      {title}
    </Text>
    <View style={styles.sectionContent}>
      {children}
    </View>
  </View>
);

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
  section: {
    padding: SPACING[4],
    borderRadius: 16,
    marginBottom: SPACING[4],
  },
  sectionContent: {
    gap: SPACING[3],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
