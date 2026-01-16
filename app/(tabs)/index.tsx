/**
 * Dashboard Screen (Home)
 *
 * Главный экран приложения:
 * - Баланс
 * - Карты (горизонтальный скролл)
 * - Быстрые действия
 * - График баланса
 * - Последние транзакции
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Icon } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';
import {
  accounts,
  cards,
  quickActions,
  spendingChartData,
  getRecentTransactions,
  getTotalBalance,
} from '@/data/mockData';
import { AccountCard } from '@/components/ui/cards/AccountCard';
import { QuickActionCard } from '@/components/ui/cards/QuickActionCard';
import { TransactionCard } from '@/components/ui/cards/TransactionCard';
import { DonutChart } from '@/components/ui/charts/DonutChart';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.85;

export default function DashboardScreen() {
  const { theme, isDark } = useTheme();
  const router = useRouter();
  const [balanceVisible, setBalanceVisible] = React.useState(true);

  const totalBalance = getTotalBalance();
  const recentTransactions = getRecentTransactions(6);
  const primaryAccount = accounts.find((acc) => acc.isDefault);

  // Вычисляем сумму зачислений за текущий месяц
  const currentMonthIncome = React.useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return recentTransactions
      .filter((tx) => {
        const txDate = new Date(tx.date);
        return (
          tx.type === 'income' &&
          txDate.getMonth() === currentMonth &&
          txDate.getFullYear() === currentYear
        );
      })
      .reduce((sum, tx) => sum + tx.amount, 0);
  }, [recentTransactions]);

  // Вычисляем точные позиции для snap карт
  const cardSnapOffsets = cards.map((_, index) =>
    index * (CARD_WIDTH + SPACING[4])
  );

  // Подготавливаем данные для DonutChart
  const donutChartData = spendingChartData.segments.map((seg) => ({
    label: seg.label,
    value: seg.value,
    color: seg.color,
  }));

  const formatBalance = (balance: number): string => {
    if (!balanceVisible) {
      return '***** ₽';
    }
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(balance);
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
          <View>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
              Добро пожаловать,
            </Text>
            <Text style={[theme.typography.h2, { color: theme.colors.text, marginTop: 4 }]}>
              Алексей
            </Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={[styles.headerButton, { backgroundColor: theme.colors.surfaceVariant }]}
              activeOpacity={0.7}
            >
              <Icon name="notifications" size={24} color={theme.colors.text} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.headerButton, { backgroundColor: theme.colors.surfaceVariant }]}
              activeOpacity={0.7}
              onPress={() => router.push('/(tabs)/profile')}
            >
              <Icon name="settings" size={24} color={theme.colors.text} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Total Balance */}
        <View style={[styles.balanceCard, { backgroundColor: theme.colors.primary }, theme.shadows.md]}>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.textOnPrimary, opacity: 0.8 }]}>
            Общий баланс
          </Text>
          <Text style={[theme.typography.display, { color: theme.colors.textOnPrimary, marginTop: SPACING[1] }]}>
            {formatBalance(totalBalance)}
          </Text>
          <View style={styles.balanceFooter}>
            <View style={styles.balanceChange}>
              <Icon name="arrow-down" size={16} color={theme.colors.textOnPrimary} />
              <Text style={[theme.typography.caption, { color: theme.colors.textOnPrimary, marginLeft: 4 }]}>
                {balanceVisible
                  ? `Зачислений ${new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', minimumFractionDigits: 0 }).format(currentMonthIncome)}`
                  : 'Зачислений в этом месяце'}
              </Text>
            </View>
            <TouchableOpacity onPress={() => setBalanceVisible(!balanceVisible)} activeOpacity={0.7}>
              <Icon name={balanceVisible ? 'eye' : 'eye-off'} size={20} color={theme.colors.textOnPrimary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Cards Carousel */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
              Мои карты
            </Text>
            <TouchableOpacity onPress={() => router.push('/cards')}>
              <Text style={[theme.typography.bodySmall, { color: theme.colors.primary }]}>
                Все карты
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.cardsScroll}
            snapToOffsets={cardSnapOffsets}
            snapToAlignment="start"
            decelerationRate="fast"
          >
            {cards.map((card, index) => {
              const account = accounts.find((acc) => acc.id === card.accountId);
              return (
                <View key={card.id} style={{ marginRight: index < cards.length - 1 ? SPACING[4] : 0 }}>
                  <AccountCard
                    card={card}
                    account={account}
                    width={CARD_WIDTH}
                    balanceVisible={balanceVisible}
                    onPress={() => console.log('Card pressed', card.id)}
                  />
                </View>
              );
            })}
          </ScrollView>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <View style={{ paddingHorizontal: SPACING[4], marginBottom: SPACING[3] }}>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
              Быстрые действия
            </Text>
          </View>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <QuickActionCard
                key={action.id}
                action={action}
                onPress={() => {
                  if (action.route === '/transfer') {
                    router.push('/transfer/input' as any);
                  } else {
                    console.log('Quick action:', action.type);
                  }
                }}
              />
            ))}
          </View>
        </View>

        {/* Spending Statistics */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
              Расходы по категориям
            </Text>
            <TouchableOpacity onPress={() => console.log('View all stats')}>
              <Text style={[theme.typography.bodySmall, { color: theme.colors.primary }]}>
                Подробнее
              </Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.statsCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
            <DonutChart
              data={donutChartData}
              size={180}
              strokeWidth={32}
              showLegend={true}
              showCenterValue={false}
              animated={true}
            />
          </View>
        </View>

        {/* Recent Transactions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
              Последние операции
            </Text>
            <TouchableOpacity onPress={() => router.push('/transactions')}>
              <Text style={[theme.typography.bodySmall, { color: theme.colors.primary }]}>
                Все операции
              </Text>
            </TouchableOpacity>
          </View>
          {recentTransactions.length > 0 ? (
            <View style={styles.transactionsList}>
              {recentTransactions.map((transaction) => (
                <TransactionCard
                  key={transaction.id}
                  transaction={transaction}
                  onPress={() => router.push(`/transaction/${transaction.id}` as any)}
                />
              ))}
            </View>
          ) : (
            <View style={[styles.emptyState, { backgroundColor: theme.colors.surface }]}>
              <Icon name="receipt" size={48} color={theme.colors.textTertiary} />
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary, marginTop: SPACING[2] }]}>
                Нет транзакций
              </Text>
            </View>
          )}
        </View>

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
    paddingTop: SPACING[15],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING[4],
    marginBottom: SPACING[6],
  },
  headerActions: {
    flexDirection: 'row',
    gap: SPACING[2],
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceCard: {
    marginHorizontal: SPACING[4],
    padding: SPACING[5],
    borderRadius: 20,
    marginBottom: SPACING[6],
  },
  balanceFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING[4],
  },
  balanceChange: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  section: {
    marginBottom: SPACING[6],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING[4],
    marginBottom: SPACING[3],
  },
  cardsScroll: {
    paddingLeft: SPACING[4],
    paddingRight: SPACING[4],
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING[4],
    gap: SPACING[3],
  },
  statsCard: {
    marginHorizontal: SPACING[4],
    padding: SPACING[5],
    borderRadius: 16,
    alignItems: 'center',
  },
  transactionsList: {
    paddingHorizontal: SPACING[4],
    gap: SPACING[2],
  },
  emptyState: {
    marginHorizontal: SPACING[4],
    padding: SPACING[8],
    borderRadius: 16,
    alignItems: 'center',
  },
});
