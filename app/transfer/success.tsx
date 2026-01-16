/**
 * Transfer Success Screen
 *
 * Финальный этап перевода - успех:
 * - Анимированная иконка успеха
 * - Детали перевода
 * - Действия: на главную, поделиться, повторить
 */

import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  Share,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';
import { Icon } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';
import { contacts, accounts } from '@/data/mockData';
import { Button } from '@/components/ui/buttons/Button';

export default function TransferSuccessScreen() {
  const { theme, isDark } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();

  // Animation values
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const checkmarkScale = useSharedValue(0);

  // Получаем данные из параметров навигации
  const amount = params.amount ? parseFloat(params.amount as string) : 5000;
  const description = (params.description as string) || 'За обед';
  const recipientId = params.recipientId as string;
  const accountId = params.accountId as string;

  // Находим получателя и счёт (fallback на первый элемент если не найдено)
  const recipient = recipientId ? contacts.find(c => c.id === recipientId) || contacts[0] : contacts[0];
  const fromAccount = accountId ? accounts.find(a => a.id === accountId) || accounts[0] : accounts[0];
  const transactionId = 'TX' + Date.now().toString().slice(-8);
  const date = new Date();

  useEffect(() => {
    // Анимация появления
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
    opacity.value = withTiming(1, { duration: 300 });

    // Анимация галочки с задержкой
    setTimeout(() => {
      checkmarkScale.value = withSequence(
        withSpring(1.2, { damping: 10 }),
        withSpring(1, { damping: 15 })
      );
    }, 200);
  }, []);

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const checkmarkAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkmarkScale.value }],
  }));

  const formatAmount = (value: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDateTime = (date: Date): string => {
    return date.toLocaleString('ru-RU', {
      day: 'numeric',
      month: 'long',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Перевод выполнен!\nКому: ${recipient.name}\nСумма: ${formatAmount(amount)}\nID: ${transactionId}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleRepeat = () => {
    router.replace('/transfer/input' as any);
  };

  const handleGoHome = () => {
    router.replace('/(tabs)' as any);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.successSection, containerAnimatedStyle]}>
          {/* Success Icon */}
          <Animated.View
            style={[
              styles.successIcon,
              { backgroundColor: theme.colors.success },
              checkmarkAnimatedStyle,
            ]}
          >
            <Icon name="checkmark" size={36} color={theme.colors.textOnPrimary} />
          </Animated.View>

          {/* Success Message */}
          <Text style={[theme.typography.h1, { color: theme.colors.text, textAlign: 'center', marginTop: SPACING[2] }]}>
            Перевод выполнен!
          </Text>
          <Text
            style={[
              theme.typography.bodyRegular,
              { color: theme.colors.textSecondary, textAlign: 'center', marginTop: SPACING[1] },
            ]}
          >
            {recipient.name} получит деньги в течение нескольких секунд
          </Text>
        </Animated.View>

        {/* Amount Card */}
        <View style={[styles.amountCard, { backgroundColor: theme.colors.surface }, theme.shadows.md]}>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, textAlign: 'center' }]}>
            Сумма перевода
          </Text>
          <Text
            style={[
              theme.typography.display,
              { color: theme.colors.success, fontSize: 36, textAlign: 'center', marginTop: SPACING[0.5] },
            ]}
          >
            {formatAmount(amount)}
          </Text>
        </View>

        {/* Transfer Details */}
        <View style={[styles.detailsCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
          <View style={styles.detailRow}>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
              Получатель
            </Text>
            <View style={styles.recipientInfo}>
              {recipient.avatar && (
                <Image source={{ uri: recipient.avatar }} style={styles.recipientAvatar} />
              )}
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
                {recipient.name}
              </Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
              Со счёта
            </Text>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
              {fromAccount.name}
            </Text>
          </View>

          {description && (
            <View style={styles.detailRow}>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
                Комментарий
              </Text>
              <Text
                style={[
                  theme.typography.bodyRegular,
                  { color: theme.colors.text, fontWeight: '600', textAlign: 'right', flex: 1 },
                ]}
                numberOfLines={2}
              >
                {description}
              </Text>
            </View>
          )}

          <View style={[styles.separator, { backgroundColor: theme.colors.border }]} />

          <View style={styles.detailRow}>
            <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
              Дата и время
            </Text>
            <Text style={[theme.typography.bodySmall, { color: theme.colors.text }]}>
              {formatDateTime(date)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
              ID операции
            </Text>
            <Text style={[theme.typography.bodySmall, { color: theme.colors.text, fontFamily: 'monospace' }]}>
              {transactionId}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsSection}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}
            activeOpacity={0.7}
            onPress={handleShare}
          >
            <Icon name="share" size={22} color={theme.colors.text} />
            <Text style={[theme.typography.caption, { color: theme.colors.text, marginTop: SPACING[0.5] }]}>
              Поделиться
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}
            activeOpacity={0.7}
            onPress={handleRepeat}
          >
            <Icon name="refresh" size={22} color={theme.colors.text} />
            <Text style={[theme.typography.caption, { color: theme.colors.text, marginTop: SPACING[0.5] }]}>
              Повторить
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}
            activeOpacity={0.7}
          >
            <Icon name="download" size={22} color={theme.colors.text} />
            <Text style={[theme.typography.caption, { color: theme.colors.text, marginTop: SPACING[0.5] }]}>
              Чек
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Spacer */}
        <View style={{ height: SPACING[2] }} />
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { backgroundColor: theme.colors.background, borderTopColor: theme.colors.border }]}>
        <Button
          variant="primary"
          size="large"
          onPress={handleGoHome}
          fullWidth
        >
          На главную
        </Button>
      </View>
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
    paddingTop: SPACING[8],
  },
  successSection: {
    alignItems: 'center',
    marginBottom: SPACING[3],
  },
  successIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amountCard: {
    padding: SPACING[3],
    borderRadius: 20,
    marginBottom: SPACING[2.5],
  },
  detailsCard: {
    padding: SPACING[3],
    borderRadius: 16,
    marginBottom: SPACING[2.5],
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING[1],
  },
  recipientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING[2],
  },
  recipientAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  separator: {
    height: 1,
    marginVertical: SPACING[1.5],
  },
  actionsSection: {
    flexDirection: 'row',
    gap: SPACING[2],
  },
  actionButton: {
    flex: 1,
    padding: SPACING[2.5],
    borderRadius: 16,
    alignItems: 'center',
  },
  footer: {
    padding: SPACING[3],
    borderTopWidth: 1,
  },
});
