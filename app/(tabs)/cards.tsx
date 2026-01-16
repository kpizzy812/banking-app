/**
 * Cards Screen
 *
 * Все карты пользователя:
 * - Список карт
 * - Информация о лимитах и тратах
 * - Действия: блокировка, настройки
 * - Добавление новой карты
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { Icon } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';
import { cards, accounts } from '@/data/mockData';
import { Card } from '@/types';
import { AccountCard } from '@/components/ui/cards/AccountCard';
import { Button } from '@/components/ui/buttons/Button';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function CardsScreen() {
  const { theme, isDark } = useTheme();

  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const getCardAccount = (card: Card) => {
    return accounts.find((acc) => acc.id === card.accountId);
  };

  const formatAmount = (amount: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getUsagePercentage = (card: Card): number => {
    if (!card.limit || !card.spent) return 0;
    return Math.min((card.spent / card.limit) * 100, 100);
  };

  const toggleCardExpanded = (cardId: string) => {
    setExpandedCardId(expandedCardId === cardId ? null : cardId);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
            Мои карты
          </Text>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary, marginTop: 4 }]}>
            {cards.length} {cards.length === 1 ? 'карта' : 'карты'}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: theme.colors.primary }, theme.shadows.md]}
          activeOpacity={0.8}
        >
          <Icon name="add" size={24} color={theme.colors.textOnPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {cards.length > 0 ? (
          cards.map((card) => {
            const account = getCardAccount(card);
            const isExpanded = expandedCardId === card.id;
            const usagePercentage = getUsagePercentage(card);

            return (
              <View key={card.id} style={styles.cardContainer}>
                {/* Card */}
                <TouchableOpacity
                  activeOpacity={0.95}
                  onPress={() => toggleCardExpanded(card.id)}
                >
                  <AccountCard
                    card={card}
                    account={account}
                    width={SCREEN_WIDTH - SPACING[4] * 2}
                    showDetails={isExpanded}
                  />
                </TouchableOpacity>

                {/* Card Stats */}
                {card.limit && card.spent !== undefined && (
                  <View style={[styles.statsCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
                    <View style={styles.statsRow}>
                      <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
                        Лимит
                      </Text>
                      <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
                        {formatAmount(card.limit)}
                      </Text>
                    </View>
                    <View style={styles.statsRow}>
                      <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
                        Потрачено
                      </Text>
                      <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
                        {formatAmount(card.spent)}
                      </Text>
                    </View>
                    <View style={styles.statsRow}>
                      <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>
                        Доступно
                      </Text>
                      <Text
                        style={[
                          theme.typography.bodyRegular,
                          { color: theme.colors.success, fontWeight: '600' },
                        ]}
                      >
                        {formatAmount(card.limit - card.spent)}
                      </Text>
                    </View>

                    {/* Usage Progress Bar */}
                    <View style={[styles.progressContainer, { backgroundColor: theme.colors.surfaceElevated }]}>
                      <View
                        style={[
                          styles.progressBar,
                          {
                            width: `${usagePercentage}%`,
                            backgroundColor:
                              usagePercentage > 90
                                ? theme.colors.error
                                : usagePercentage > 75
                                ? theme.colors.warning
                                : theme.colors.primary,
                          },
                        ]}
                      />
                    </View>
                    <Text style={[theme.typography.caption, { color: theme.colors.textTertiary, textAlign: 'center' }]}>
                      Использовано {usagePercentage.toFixed(1)}% от лимита
                    </Text>
                  </View>
                )}

                {/* Card Actions */}
                {isExpanded && (
                  <View style={styles.actionsContainer}>
                    <View style={styles.actionsRow}>
                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: theme.colors.surface }]}
                        activeOpacity={0.7}
                      >
                        <Icon name={card.isLocked ? 'unlock' : 'lock'} size={24} color={theme.colors.text} />
                        <Text style={[theme.typography.bodySmall, { color: theme.colors.text, marginTop: 4, fontSize: 11 }]}>
                          {card.isLocked ? 'Разблок' : 'Блок'}
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: theme.colors.surface }]}
                        activeOpacity={0.7}
                      >
                        <Icon name="settings" size={24} color={theme.colors.text} />
                        <Text style={[theme.typography.bodySmall, { color: theme.colors.text, marginTop: 4, fontSize: 11 }]}>
                          Настройки
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: theme.colors.surface }]}
                        activeOpacity={0.7}
                      >
                        <Icon name="copy" size={24} color={theme.colors.text} />
                        <Text style={[theme.typography.bodySmall, { color: theme.colors.text, marginTop: 4, fontSize: 11 }]}>
                          Реквизиты
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={[styles.actionButton, { backgroundColor: theme.colors.surface }]}
                        activeOpacity={0.7}
                      >
                        <Icon name="trash" size={24} color={theme.colors.error} />
                        <Text style={[theme.typography.bodySmall, { color: theme.colors.error, marginTop: 4, fontSize: 11 }]}>
                          Удалить
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                )}
              </View>
            );
          })
        ) : (
          <View style={[styles.emptyState, { backgroundColor: theme.colors.surface }]}>
            <Icon name="cards" size={64} color={theme.colors.textTertiary} />
            <Text style={[theme.typography.h3, { color: theme.colors.text, marginTop: SPACING[3] }]}>
              Нет карт
            </Text>
            <Text
              style={[
                theme.typography.bodyRegular,
                { color: theme.colors.textSecondary, marginTop: SPACING[1], textAlign: 'center' },
              ]}
            >
              Добавьте карту, чтобы начать
            </Text>
            <Button
              variant="primary"
              size="medium"
              onPress={() => console.log('Add card')}
              style={{ marginTop: SPACING[4] }}
            >
              Добавить карту
            </Button>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: SPACING[4],
    paddingTop: SPACING[15],
    paddingBottom: SPACING[3],
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingTop: SPACING[4],
  },
  cardContainer: {
    paddingHorizontal: SPACING[4],
    marginBottom: SPACING[6],
  },
  statsCard: {
    marginTop: SPACING[3],
    padding: SPACING[4],
    borderRadius: 16,
    gap: SPACING[2],
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressContainer: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: SPACING[2],
    marginBottom: SPACING[1],
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  actionsContainer: {
    marginTop: SPACING[3],
  },
  actionsRow: {
    flexDirection: 'row',
    gap: SPACING[2],
  },
  actionButton: {
    flex: 1,
    padding: SPACING[3],
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    margin: SPACING[4],
    padding: SPACING[8],
    borderRadius: 16,
    alignItems: 'center',
  },
});
