/**
 * Payments Screen
 *
 * Платежи и переводы:
 * - Категории платежей
 * - Избранные получатели
 * - Шаблоны
 * - История платежей
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Icon, IconName } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';
import { contacts, getFavoriteContacts, transactions } from '@/data/mockData';

interface PaymentCategory {
  id: string;
  title: string;
  icon: IconName;
  color: string;
  route: string;
}

const PAYMENT_CATEGORIES: PaymentCategory[] = [
  {
    id: 'mobile',
    title: 'Связь',
    icon: 'phone-portrait',
    color: '#2196F3',
    route: '/payments/mobile',
  },
  {
    id: 'utilities',
    title: 'ЖКХ',
    icon: 'home',
    color: '#FF9800',
    route: '/payments/utilities',
  },
  {
    id: 'internet',
    title: 'Интернет',
    icon: 'wifi',
    color: '#9C27B0',
    route: '/payments/internet',
  },
  {
    id: 'tv',
    title: 'ТВ',
    icon: 'tv',
    color: '#E91E63',
    route: '/payments/tv',
  },
  {
    id: 'taxes',
    title: 'Налоги',
    icon: 'receipt',
    color: '#795548',
    route: '/payments/taxes',
  },
  {
    id: 'fines',
    title: 'Штрафы',
    icon: 'warning',
    color: '#F44336',
    route: '/payments/fines',
  },
  {
    id: 'insurance',
    title: 'Страховка',
    icon: 'shield-checkmark',
    color: '#4CAF50',
    route: '/payments/insurance',
  },
  {
    id: 'education',
    title: 'Учеба',
    icon: 'school',
    color: '#00BCD4',
    route: '/payments/education',
  },
];

export default function PaymentsScreen() {
  const { theme, isDark } = useTheme();
  const router = useRouter();

  const favoriteContacts = getFavoriteContacts();
  const recentPayments = transactions
    .filter((tx) => tx.type === 'expense' || tx.type === 'transfer')
    .slice(0, 5);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
            Платежи
          </Text>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary, marginTop: 4 }]}>
            Переводы и оплата услуг
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.headerButton, { backgroundColor: theme.colors.surfaceVariant }]}
          activeOpacity={0.7}
          onPress={() => router.push('/transactions')}
        >
          <Icon name="time" size={24} color={theme.colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick Transfer */}
        <TouchableOpacity
          style={[styles.quickTransferCard, { backgroundColor: theme.colors.primary }, theme.shadows.md]}
          activeOpacity={0.9}
          onPress={() => router.push('/transfer/input' as any)}
        >
          <View style={styles.quickTransferContent}>
            <View>
              <Text style={[theme.typography.h3, { color: theme.colors.textOnPrimary }]}>
                Перевести деньги
              </Text>
              <Text style={[theme.typography.bodySmall, { color: theme.colors.textOnPrimary, opacity: 0.8, marginTop: 4 }]}>
                По номеру телефона или карты
              </Text>
            </View>
            <View style={[styles.quickTransferIcon, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
              <Icon name="arrow-forward" size={28} color={theme.colors.textOnPrimary} />
            </View>
          </View>
        </TouchableOpacity>

        {/* Favorite Contacts */}
        {favoriteContacts.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
                Избранные
              </Text>
              <TouchableOpacity>
                <Text style={[theme.typography.bodySmall, { color: theme.colors.primary }]}>
                  Все
                </Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.contactsScroll}
            >
              {favoriteContacts.map((contact) => (
                <TouchableOpacity
                  key={contact.id}
                  style={styles.contactCard}
                  activeOpacity={0.7}
                  onPress={() => router.push({
                    pathname: '/transfer/input' as any,
                    params: { contactId: contact.id },
                  })}
                >
                  <View style={[styles.contactAvatar, { backgroundColor: theme.colors.surfaceVariant }]}>
                    {contact.avatar ? (
                      <Image source={{ uri: contact.avatar }} style={styles.avatarImage} />
                    ) : (
                      <Icon name="profile" size={28} color={theme.colors.text} />
                    )}
                  </View>
                  <Text
                    style={[theme.typography.bodySmall, { color: theme.colors.text, marginTop: SPACING[2], textAlign: 'center' }]}
                    numberOfLines={2}
                  >
                    {contact.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        )}

        {/* Payment Categories */}
        <View style={styles.section}>
          <View style={{ paddingHorizontal: SPACING[4], marginBottom: SPACING[3] }}>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
              Категории
            </Text>
          </View>
          <View style={styles.categoriesGrid}>
            {PAYMENT_CATEGORIES.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[styles.categoryCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}
                activeOpacity={0.7}
                onPress={() => console.log('Category:', category.id)}
              >
                <View style={[styles.categoryIcon, { backgroundColor: category.color + '20' }]}>
                  <Icon name={category.icon} size={22} color={category.color} />
                </View>
                <Text
                  style={[theme.typography.caption, { color: theme.colors.text, marginTop: SPACING[1], textAlign: 'center', fontSize: 11 }]}
                  numberOfLines={2}
                >
                  {category.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Payments */}
        {recentPayments.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
                Недавние
              </Text>
              <TouchableOpacity onPress={() => router.push('/transactions')}>
                <Text style={[theme.typography.bodySmall, { color: theme.colors.primary }]}>
                  Все операции
                </Text>
              </TouchableOpacity>
            </View>
            <View style={[styles.recentCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
              {recentPayments.map((payment, index) => (
                <TouchableOpacity
                  key={payment.id}
                  style={[
                    styles.recentItem,
                    index < recentPayments.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: theme.colors.border,
                    },
                  ]}
                  activeOpacity={0.7}
                  onPress={() => router.push(`/transaction/${payment.id}` as any)}
                >
                  <View style={styles.recentItemLeft}>
                    <View
                      style={[
                        styles.recentItemIcon,
                        { backgroundColor: payment.metadata?.logo ? theme.colors.surface : (payment.metadata?.color ? payment.metadata.color + '20' : theme.colors.surfaceVariant) },
                        payment.metadata?.logo && theme.shadows.sm,
                      ]}
                    >
                      {payment.metadata?.logo ? (
                        <Image source={payment.metadata.logo} style={styles.logoImage} resizeMode="contain" />
                      ) : (
                        <Icon
                          name={(payment.metadata?.icon as IconName) || 'cash'}
                          size={24}
                          color={payment.metadata?.color || theme.colors.text}
                        />
                      )}
                    </View>
                    <View style={styles.recentItemInfo}>
                      <Text style={[theme.typography.bodyRegular, { color: theme.colors.text }]} numberOfLines={1}>
                        {payment.merchant || payment.description}
                      </Text>
                      <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginTop: 2 }]}>
                        {new Date(payment.date).toLocaleDateString('ru-RU', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </Text>
                    </View>
                  </View>
                  <Text
                    style={[
                      theme.typography.bodyRegular,
                      {
                        color: payment.amount >= 0 ? theme.colors.success : theme.colors.text,
                        fontWeight: '600',
                      },
                    ]}
                  >
                    {new Intl.NumberFormat('ru-RU', {
                      style: 'currency',
                      currency: 'RUB',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }).format(Math.abs(payment.amount))}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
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
  },
  quickTransferCard: {
    marginHorizontal: SPACING[4],
    padding: SPACING[5],
    borderRadius: 20,
    marginBottom: SPACING[6],
  },
  quickTransferContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quickTransferIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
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
  contactsScroll: {
    paddingHorizontal: SPACING[4],
    gap: SPACING[3],
  },
  contactCard: {
    alignItems: 'center',
    width: 80,
  },
  contactAvatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING[4],
    gap: SPACING[3],
  },
  categoryCard: {
    width: '22%',
    aspectRatio: 1,
    padding: SPACING[2],
    paddingTop: SPACING[3],
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentCard: {
    marginHorizontal: SPACING[4],
    borderRadius: 16,
    overflow: 'hidden',
  },
  recentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING[4],
  },
  recentItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: SPACING[2],
  },
  recentItemIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING[3],
    overflow: 'hidden',
  },
  logoImage: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  recentItemInfo: {
    flex: 1,
  },
});
