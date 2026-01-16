/**
 * Transaction Detail Screen
 *
 * Детальная информация о транзакции:
 * - Статус
 * - Сумма
 * - Дата и время
 * - Детали (мерчант, категория, локация)
 * - Действия (повторить, поделиться)
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Share,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Icon, IconName } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';
import { transactions, accounts } from '@/data/mockData';
import { TransactionStatus } from '@/types';
import { TopBar } from '@/components/ui/navigation/TopBar';

export default function TransactionDetailScreen() {
  const { theme, isDark } = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const transaction = transactions.find((tx) => tx.id === id);
  const account = transaction ? accounts.find((acc) => acc.id === transaction.accountId) : null;

  if (!transaction) {
    return (
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <TopBar title="Детали операции" onBackPress={() => router.back()} />
        <View style={styles.errorState}>
          <Icon name="alert-circle" size={64} color={theme.colors.error} />
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginTop: SPACING[3] }]}>
            Транзакция не найдена
          </Text>
        </View>
      </View>
    );
  }

  const formatAmount = (amount: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Math.abs(amount));
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusConfig = (status: TransactionStatus) => {
    switch (status) {
      case 'completed':
        return {
          text: 'Выполнено',
          color: theme.colors.success,
          icon: 'checkmark-circle' as IconName,
        };
      case 'pending':
        return {
          text: 'В обработке',
          color: theme.colors.warning,
          icon: 'time' as IconName,
        };
      case 'failed':
        return {
          text: 'Отклонено',
          color: theme.colors.error,
          icon: 'close-circle' as IconName,
        };
      case 'cancelled':
        return {
          text: 'Отменено',
          color: theme.colors.textTertiary,
          icon: 'ban' as IconName,
        };
      default:
        return {
          text: status,
          color: theme.colors.text,
          icon: 'help-circle' as IconName,
        };
    }
  };

  const statusConfig = getStatusConfig(transaction.status);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Операция: ${transaction.description}\nСумма: ${formatAmount(transaction.amount)}\nДата: ${formatDate(transaction.date)}`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleRepeat = () => {
    if (transaction.type === 'transfer') {
      router.push('/transfer/input' as any);
    } else {
      console.log('Repeat payment');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <TopBar
        title="Детали операции"
        onBackPress={() => router.back()}
        rightAction={
          <TouchableOpacity onPress={handleShare}>
            <Icon name="share" size={24} color={theme.colors.text} />
          </TouchableOpacity>
        }
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Status Badge */}
        <View style={[styles.statusBadge, { backgroundColor: statusConfig.color + '20' }]}>
          <Icon name={statusConfig.icon} size={20} color={statusConfig.color} />
          <Text style={[theme.typography.bodySmall, { color: statusConfig.color, marginLeft: SPACING[1], fontWeight: '600' }]}>
            {statusConfig.text}
          </Text>
        </View>

        {/* Amount */}
        <View style={styles.amountSection}>
          <Text
            style={[
              theme.typography.display,
              {
                color: transaction.amount >= 0 ? theme.colors.success : theme.colors.text,
                fontSize: 48,
              },
            ]}
          >
            {transaction.amount >= 0 ? '+' : '−'} {formatAmount(transaction.amount)}
          </Text>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary, marginTop: SPACING[2] }]}>
            {formatDate(transaction.date)} в {formatTime(transaction.date)}
          </Text>
        </View>

        {/* Main Info Card */}
        <View style={[styles.infoCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
          {transaction.merchant && (
            <View style={styles.infoRow}>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
                Получатель
              </Text>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
                {transaction.merchant}
              </Text>
            </View>
          )}

          {transaction.description && (
            <View style={styles.infoRow}>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
                Описание
              </Text>
              <Text
                style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600', textAlign: 'right', flex: 1 }]}
                numberOfLines={2}
              >
                {transaction.description}
              </Text>
            </View>
          )}

          <View style={styles.infoRow}>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
              Категория
            </Text>
            <View style={styles.categoryBadge}>
              {transaction.metadata?.icon && (
                <Icon
                  name={transaction.metadata.icon as IconName}
                  size={16}
                  color={transaction.metadata.color || theme.colors.text}
                />
              )}
              <Text style={[theme.typography.bodySmall, { color: theme.colors.text, marginLeft: SPACING[1] }]}>
                {transaction.category}
              </Text>
            </View>
          </View>

          {transaction.location && (
            <View style={styles.infoRow}>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
                Локация
              </Text>
              <Text
                style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600', textAlign: 'right', flex: 1 }]}
                numberOfLines={2}
              >
                {transaction.location}
              </Text>
            </View>
          )}

          {transaction.recipientName && (
            <View style={styles.infoRow}>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
                Получатель
              </Text>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
                {transaction.recipientName}
              </Text>
            </View>
          )}
        </View>

        {/* Account Info Card */}
        {account && (
          <View style={[styles.infoCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
            <View style={styles.infoRow}>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
                Счёт списания
              </Text>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
                {account.name}
              </Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
                Номер счёта
              </Text>
              <Text style={[theme.typography.bodySmall, { color: theme.colors.text, fontFamily: 'monospace' }]}>
                •••• {account.accountNumber.slice(-4)}
              </Text>
            </View>
          </View>
        )}

        {/* Technical Info Card */}
        <View style={[styles.infoCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
          <View style={styles.infoRow}>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
              ID операции
            </Text>
            <Text style={[theme.typography.bodySmall, { color: theme.colors.text, fontFamily: 'monospace' }]}>
              {transaction.id}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
              Валюта
            </Text>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
              {transaction.currency}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
              Тип операции
            </Text>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
              {transaction.type === 'income' ? 'Пополнение' : transaction.type === 'expense' ? 'Списание' : 'Перевод'}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        {transaction.status === 'completed' && transaction.type !== 'income' && (
          <View style={styles.actionsSection}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.colors.primary }]}
              activeOpacity={0.8}
              onPress={handleRepeat}
            >
              <Icon name="refresh" size={24} color={theme.colors.textOnPrimary} />
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textOnPrimary, marginLeft: SPACING[2], fontWeight: '600' }]}>
                Повторить платёж
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: theme.colors.surface, borderWidth: 1, borderColor: theme.colors.border }]}
              activeOpacity={0.8}
            >
              <Icon name="help-circle" size={24} color={theme.colors.text} />
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, marginLeft: SPACING[2], fontWeight: '600' }]}>
                Сообщить о проблеме
              </Text>
            </TouchableOpacity>
          </View>
        )}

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
  scrollView: {
    flex: 1,
  },
  content: {
    padding: SPACING[4],
  },
  errorState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING[8],
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING[3],
    paddingVertical: SPACING[2],
    borderRadius: 20,
    marginBottom: SPACING[4],
  },
  amountSection: {
    alignItems: 'center',
    marginBottom: SPACING[6],
  },
  infoCard: {
    padding: SPACING[4],
    borderRadius: 16,
    marginBottom: SPACING[3],
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING[2],
  },
  categoryBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionsSection: {
    marginTop: SPACING[4],
    gap: SPACING[3],
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING[4],
    borderRadius: 16,
  },
});
