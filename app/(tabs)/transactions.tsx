/**
 * Transactions Screen
 *
 * Все операции пользователя:
 * - Поиск транзакций
 * - Фильтры по категориям, датам, типам
 * - Группировка по датам
 * - Детали при клике
 */

import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  RefreshControl,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Icon } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';
import { transactions } from '@/data/mockData';
import { Transaction, TransactionType } from '@/types';
import { SearchInput } from '@/components/ui/inputs/SearchInput';
import { TransactionCard } from '@/components/ui/cards/TransactionCard';
import { Tabs } from '@/components/ui/navigation/Tabs';
import { BottomSheet } from '@/components/ui/containers/BottomSheet';
import { Button } from '@/components/ui/buttons/Button';
import { DatePicker } from '@/components/ui/inputs/DatePicker';

type FilterType = 'all' | 'income' | 'expense' | 'transfer';

const FILTER_TABS = [
  { value: 'all', label: 'Все' },
  { value: 'income', label: 'Доходы' },
  { value: 'expense', label: 'Расходы' },
  { value: 'transfer', label: 'Переводы' },
];

const CATEGORIES = [
  'Продукты',
  'Транспорт',
  'Развлечения',
  'Здоровье',
  'Образование',
  'Рестораны',
  'Покупки',
  'Путешествия',
  'Счета',
  'Зарплата',
  'Инвестиции',
  'Другое',
];

// Mapping Russian category labels to English category values used in transaction data
const CATEGORY_MAP: { [key: string]: string } = {
  'Продукты': 'groceries',
  'Транспорт': 'transport',
  'Развлечения': 'entertainment',
  'Здоровье': 'health',
  'Образование': 'education',
  'Рестораны': 'restaurants',
  'Покупки': 'shopping',
  'Путешествия': 'travel',
  'Счета': 'bills',
  'Зарплата': 'salary',
  'Инвестиции': 'investment',
  'Другое': 'other',
};

export default function TransactionsScreen() {
  const { theme, isDark } = useTheme();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [showFiltersSheet, setShowFiltersSheet] = useState(false);
  const [showDateSheet, setShowDateSheet] = useState(false);

  // Фильтры
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [dateFrom, setDateFrom] = useState<Date | null>(null);
  const [dateTo, setDateTo] = useState<Date | null>(null);
  const [minAmount, setMinAmount] = useState<string>('');
  const [maxAmount, setMaxAmount] = useState<string>('');

  // Filter and search transactions
  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];

    // Apply type filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter((tx) => tx.type === activeFilter);
    }

    // Apply search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (tx) =>
          tx.description.toLowerCase().includes(query) ||
          tx.merchant?.toLowerCase().includes(query) ||
          tx.category.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (selectedCategories.length > 0) {
      const englishCategories = selectedCategories
        .map((cat) => CATEGORY_MAP[cat])
        .filter(Boolean);
      filtered = filtered.filter((tx) =>
        englishCategories.includes(tx.category)
      );
    }

    // Apply date range filter
    if (dateFrom) {
      filtered = filtered.filter((tx) => new Date(tx.date) >= dateFrom);
    }
    if (dateTo) {
      filtered = filtered.filter((tx) => new Date(tx.date) <= dateTo);
    }

    // Apply amount range filter
    if (minAmount) {
      const min = parseFloat(minAmount);
      filtered = filtered.filter((tx) => Math.abs(tx.amount) >= min);
    }
    if (maxAmount) {
      const max = parseFloat(maxAmount);
      filtered = filtered.filter((tx) => Math.abs(tx.amount) <= max);
    }

    // Sort by date (newest first)
    return filtered.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }, [searchQuery, activeFilter, selectedCategories, dateFrom, dateTo, minAmount, maxAmount]);

  // Group transactions by date
  const groupedTransactions = useMemo(() => {
    const groups: { [key: string]: Transaction[] } = {};

    filteredTransactions.forEach((tx) => {
      const date = new Date(tx.date);
      const dateKey = date.toISOString().split('T')[0];

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(tx);
    });

    return groups;
  }, [filteredTransactions]);

  const formatDateHeader = (dateString: string): string => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const isToday = date.toDateString() === today.toDateString();
    const isYesterday = date.toDateString() === yesterday.toDateString();

    if (isToday) return 'Сегодня';
    if (isYesterday) return 'Вчера';

    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
    });
  };

  const getTotalForDate = (txs: Transaction[]): number => {
    return txs.reduce((sum, tx) => sum + tx.amount, 0);
  };

  const formatAmount = (amount: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const handleResetFilters = () => {
    setSelectedCategories([]);
    setMinAmount('');
    setMaxAmount('');
    setShowFiltersSheet(false);
  };

  const handleResetDates = () => {
    setDateFrom(null);
    setDateTo(null);
    setShowDateSheet(false);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const hasActiveFilters = selectedCategories.length > 0 || !!minAmount || !!maxAmount;
  const hasActiveDates = !!dateFrom || !!dateTo;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
          Операции
        </Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={[
              styles.headerButton,
              {
                backgroundColor: hasActiveFilters
                  ? theme.colors.secondarySubtle
                  : theme.colors.surfaceVariant,
                borderWidth: hasActiveFilters ? 1.5 : 0,
                borderColor: hasActiveFilters ? theme.colors.secondary : 'transparent',
              },
            ]}
            activeOpacity={0.7}
            onPress={() => setShowFiltersSheet(true)}
          >
            <Icon
              name="filter"
              size={24}
              color={hasActiveFilters ? theme.colors.secondary : theme.colors.text}
            />
            {hasActiveFilters && (
              <View
                style={[
                  styles.badge,
                  { backgroundColor: theme.colors.secondary },
                ]}
              />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.headerButton,
              {
                backgroundColor: hasActiveDates
                  ? theme.colors.secondarySubtle
                  : theme.colors.surfaceVariant,
                borderWidth: hasActiveDates ? 1.5 : 0,
                borderColor: hasActiveDates ? theme.colors.secondary : 'transparent',
              },
            ]}
            activeOpacity={0.7}
            onPress={() => setShowDateSheet(true)}
          >
            <Icon
              name="calendar"
              size={24}
              color={hasActiveDates ? theme.colors.secondary : theme.colors.text}
            />
            {hasActiveDates && (
              <View
                style={[
                  styles.badge,
                  { backgroundColor: theme.colors.secondary },
                ]}
              />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchSection}>
        <SearchInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Поиск операций..."
        />
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterSection}>
        <Tabs
          tabs={FILTER_TABS}
          activeTab={activeFilter}
          onTabChange={(id) => setActiveFilter(id as FilterType)}
        />
      </View>

      {/* Transactions List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
          />
        }
      >
        {Object.keys(groupedTransactions).length > 0 ? (
          Object.entries(groupedTransactions).map(([dateKey, txs]) => {
            const totalForDate = getTotalForDate(txs);

            return (
              <View key={dateKey} style={styles.dateGroup}>
                {/* Date Header */}
                <View style={styles.dateHeader}>
                  <Text style={[theme.typography.h4, { color: theme.colors.text }]}>
                    {formatDateHeader(dateKey)}
                  </Text>
                  <Text
                    style={[
                      theme.typography.bodyRegular,
                      {
                        color: totalForDate >= 0 ? theme.colors.success : theme.colors.error,
                        fontWeight: '600',
                      },
                    ]}
                  >
                    {formatAmount(totalForDate)}
                  </Text>
                </View>

                {/* Transactions for this date */}
                <View style={styles.transactionsList}>
                  {txs.map((tx) => (
                    <TransactionCard
                      key={tx.id}
                      transaction={tx}
                      onPress={() => router.push(`/transaction/${tx.id}` as any)}
                    />
                  ))}
                </View>
              </View>
            );
          })
        ) : (
          <View style={[styles.emptyState, { backgroundColor: theme.colors.surface }]}>
            <Icon name="search" size={64} color={theme.colors.textTertiary} />
            <Text style={[theme.typography.h3, { color: theme.colors.text, marginTop: SPACING[3] }]}>
              Ничего не найдено
            </Text>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary, marginTop: SPACING[1], textAlign: 'center' }]}>
              Попробуйте изменить{'\n'}фильтры или поисковый запрос
            </Text>
          </View>
        )}

        {/* Bottom Spacer */}
        <View style={{ height: SPACING[8] }} />
      </ScrollView>

      {/* Filters Bottom Sheet */}
      <BottomSheet
        visible={showFiltersSheet}
        onClose={() => setShowFiltersSheet(false)}
        showCloseButton={false}
        heightMode="partial"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Categories */}
            <View style={styles.filterSection}>
            <Text style={[theme.typography.h4, { color: theme.colors.text, marginBottom: SPACING[3] }]}>
              Категории
            </Text>
            <View style={styles.categoriesGrid}>
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategories.includes(category);
                return (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.categoryChip,
                      {
                        backgroundColor: isSelected
                          ? theme.colors.primary
                          : theme.colors.surfaceVariant,
                      },
                    ]}
                    onPress={() => toggleCategory(category)}
                    activeOpacity={0.7}
                  >
                    <Text
                      style={[
                        theme.typography.bodySmall,
                        {
                          color: isSelected
                            ? theme.colors.textOnPrimary
                            : theme.colors.text,
                        },
                      ]}
                    >
                      {category}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Amount Range */}
          <View style={styles.filterSection}>
            <Text style={[theme.typography.h4, { color: theme.colors.text, marginBottom: SPACING[3] }]}>
              Сумма
            </Text>
            <View style={styles.amountRow}>
              <View style={{ flex: 1, marginRight: SPACING[2] }}>
                <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: SPACING[1] }]}>
                  От
                </Text>
                <TextInput
                  value={minAmount}
                  onChangeText={setMinAmount}
                  placeholder="0"
                  keyboardType="numeric"
                  style={[
                    styles.amountInput,
                    {
                      backgroundColor: theme.colors.surfaceVariant,
                      color: theme.colors.text,
                    },
                    theme.typography.bodyRegular,
                  ]}
                />
              </View>
              <View style={{ flex: 1, marginLeft: SPACING[2] }}>
                <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginBottom: SPACING[1] }]}>
                  До
                </Text>
                <TextInput
                  value={maxAmount}
                  onChangeText={setMaxAmount}
                  placeholder="∞"
                  keyboardType="numeric"
                  style={[
                    styles.amountInput,
                    {
                      backgroundColor: theme.colors.surfaceVariant,
                      color: theme.colors.text,
                    },
                    theme.typography.bodyRegular,
                  ]}
                />
              </View>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.sheetActions}>
            <Button
              variant="tertiary"
              onPress={handleResetFilters}
              style={{ flex: 1, marginRight: SPACING[2] }}
            >
              Сбросить
            </Button>
            <Button
              variant="primary"
              onPress={() => setShowFiltersSheet(false)}
              style={{ flex: 1, marginLeft: SPACING[2] }}
            >
              Применить
            </Button>
          </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </BottomSheet>

      {/* Date Picker Bottom Sheet */}
      <BottomSheet
        visible={showDateSheet}
        onClose={() => setShowDateSheet(false)}
        showCloseButton={false}
        heightMode="partial"
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView showsVerticalScrollIndicator={false}>
          {/* Quick Date Filters */}
          <View style={styles.filterSection}>
            <Text style={[theme.typography.h4, { color: theme.colors.text, marginBottom: SPACING[3] }]}>
              Быстрый выбор
            </Text>
            <View style={styles.quickDates}>
              <TouchableOpacity
                style={[styles.quickDateButton, { backgroundColor: theme.colors.secondarySubtle, borderWidth: 1.5, borderColor: theme.colors.secondary }]}
                onPress={() => {
                  const today = new Date();
                  setDateFrom(new Date(today.setHours(0, 0, 0, 0)));
                  setDateTo(new Date());
                }}
                activeOpacity={0.7}
              >
                <Text style={[theme.typography.bodySmall, { color: theme.colors.text, fontWeight: '600' }]}>
                  Сегодня
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.quickDateButton, { backgroundColor: theme.colors.secondarySubtle, borderWidth: 1.5, borderColor: theme.colors.secondary }]}
                onPress={() => {
                  const today = new Date();
                  const weekAgo = new Date(today);
                  weekAgo.setDate(today.getDate() - 7);
                  weekAgo.setHours(0, 0, 0, 0);
                  setDateFrom(weekAgo);
                  setDateTo(new Date());
                }}
                activeOpacity={0.7}
              >
                <Text style={[theme.typography.bodySmall, { color: theme.colors.text, fontWeight: '600' }]}>
                  Неделя
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.quickDateButton, { backgroundColor: theme.colors.secondarySubtle, borderWidth: 1.5, borderColor: theme.colors.secondary }]}
                onPress={() => {
                  const today = new Date();
                  const monthAgo = new Date(today);
                  monthAgo.setMonth(today.getMonth() - 1);
                  monthAgo.setHours(0, 0, 0, 0);
                  setDateFrom(monthAgo);
                  setDateTo(new Date());
                }}
                activeOpacity={0.7}
              >
                <Text style={[theme.typography.bodySmall, { color: theme.colors.text, fontWeight: '600' }]}>
                  Месяц
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Date Pickers */}
          <View style={styles.filterSection}>
            <Text style={[theme.typography.h4, { color: theme.colors.text, marginBottom: SPACING[3] }]}>
              Точный период
            </Text>
            <DatePicker
              label="С даты"
              value={dateFrom || undefined}
              onSelect={(date) => setDateFrom(date)}
              placeholder="Выберите дату начала"
              dateFormat="long"
              maxDate={dateTo || new Date()}
              style={{ marginBottom: SPACING[3] }}
            />
            <DatePicker
              label="По дату"
              value={dateTo || undefined}
              onSelect={(date) => setDateTo(date)}
              placeholder="Выберите дату окончания"
              dateFormat="long"
              minDate={dateFrom || undefined}
              maxDate={new Date()}
            />
          </View>

          {/* Actions */}
          <View style={styles.sheetActions}>
            <Button
              variant="tertiary"
              onPress={handleResetDates}
              style={{ flex: 1, marginRight: SPACING[2] }}
            >
              Сбросить
            </Button>
            <Button
              variant="secondary"
              onPress={() => setShowDateSheet(false)}
              style={{ flex: 1, marginLeft: SPACING[2] }}
            >
              Применить
            </Button>
          </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </BottomSheet>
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
  searchSection: {
    paddingHorizontal: SPACING[4],
    marginBottom: SPACING[4],
  },
  filterSection: {
    paddingHorizontal: SPACING[4],
    marginBottom: SPACING[4],
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: SPACING[4],
  },
  dateGroup: {
    marginBottom: SPACING[5],
  },
  dateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING[3],
  },
  transactionsList: {
    gap: SPACING[2],
  },
  emptyState: {
    padding: SPACING[8],
    borderRadius: 16,
    alignItems: 'center',
    marginTop: SPACING[8],
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING[2],
  },
  categoryChip: {
    paddingHorizontal: SPACING[3],
    paddingVertical: SPACING[2],
    borderRadius: 20,
  },
  amountRow: {
    flexDirection: 'row',
  },
  amountInput: {
    height: 48,
    borderRadius: 12,
    paddingHorizontal: SPACING[3],
  },
  sheetActions: {
    flexDirection: 'row',
    marginTop: SPACING[4],
  },
  quickDates: {
    flexDirection: 'row',
    gap: SPACING[2],
    marginBottom: SPACING[4],
  },
  quickDateButton: {
    flex: 1,
    paddingVertical: SPACING[3],
    borderRadius: 12,
    alignItems: 'center',
  },
});
