/**
 * Transfer Confirm Screen
 *
 * Второй этап перевода - подтверждение:
 * - Проверка всех данных
 * - Сумма и комиссия
 * - Итого к списанию
 * - Подтверждение с биометрией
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
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Icon } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';
import { contacts, accounts } from '@/data/mockData';
import { Button } from '@/components/ui/buttons/Button';

export default function TransferConfirmScreen() {
  const { theme, isDark } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();

  const [isProcessing, setIsProcessing] = useState(false);

  // Получаем данные из параметров навигации
  const amount = params.amount ? parseFloat(params.amount as string) : 0;
  const description = (params.description as string) || '';
  const recipientId = params.recipientId as string;
  const accountId = params.accountId as string;
  const phoneNumber = params.phoneNumber as string;
  const cardNumber = params.cardNumber as string;
  const bankName = params.bankName as string;

  // Находим получателя и счёт
  const recipient = recipientId ? contacts.find(c => c.id === recipientId) : null;
  const fromAccount = accounts.find(a => a.id === accountId) || accounts[0];

  const fee = 0; // Комиссия 0 для внутрибанковских переводов
  const totalAmount = amount + fee;

  const formatAmount = (value: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatPhoneNumber = (phone: string): string => {
    // Убираем все нецифровые символы
    const cleaned = phone.replace(/\D/g, '');

    // Форматируем в +7 (XXX) XXX-XX-XX
    if (cleaned.length === 11 && cleaned.startsWith('7')) {
      return `+7 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7, 9)}-${cleaned.slice(9, 11)}`;
    }
    if (cleaned.length === 10) {
      return `+7 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6, 8)}-${cleaned.slice(8, 10)}`;
    }

    return phone;
  };

  const formatCardNumber = (card: string): string => {
    // Убираем все нецифровые символы
    const cleaned = card.replace(/\D/g, '');

    // Форматируем в XXXX XXXX XXXX XXXX
    if (cleaned.length === 16) {
      return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 8)} ${cleaned.slice(8, 12)} ${cleaned.slice(12, 16)}`;
    }

    // Если меньше 16 цифр, форматируем по 4 цифры
    return cleaned.match(/.{1,4}/g)?.join(' ') || card;
  };

  const handleConfirm = async () => {
    setIsProcessing(true);

    // Имитация обработки платежа
    setTimeout(() => {
      setIsProcessing(false);
      router.replace({
        pathname: '/transfer/success' as any,
        params: {
          amount: amount.toString(),
          description,
          recipientId,
          accountId,
          phoneNumber,
          cardNumber,
          bankName,
        },
      });
    }, 2000);
  };

  const handleEdit = () => {
    router.back();
  };

  const handleBiometric = () => {
    Alert.alert(
      'Подтверждение',
      'Подтвердите операцию с помощью Face ID',
      [
        { text: 'Отмена', style: 'cancel' },
        { text: 'Подтвердить', onPress: handleConfirm },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Icon name="chevron-back" size={28} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[theme.typography.h2, { color: theme.colors.text }]}>
          Подтверждение
        </Text>
        <View style={styles.headerAction} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Transfer Flow Visual */}
        <View style={styles.flowSection}>
          {/* From Account */}
          <View style={styles.accountCard}>
            <View style={[styles.accountIcon, { backgroundColor: theme.colors.primary + '20' }]}>
              <Icon name="wallet" size={32} color={theme.colors.primary} />
            </View>
            <View style={styles.accountInfo}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                Со счёта
              </Text>
              <Text style={[theme.typography.bodyLarge, { color: theme.colors.text, fontWeight: '600', marginTop: 4 }]}>
                {fromAccount.name}
              </Text>
              <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginTop: 2 }]}>
                •••• {fromAccount.accountNumber.slice(-4)}
              </Text>
            </View>
          </View>

          {/* Arrow */}
          <View style={styles.arrowContainer}>
            <View style={[styles.arrow, { backgroundColor: theme.colors.primary }]}>
              <Icon name="arrow-down" size={24} color={theme.colors.textOnPrimary} />
            </View>
          </View>

          {/* To Recipient */}
          <View style={styles.accountCard}>
            <View style={[styles.accountIcon, { backgroundColor: theme.colors.success + '20' }]}>
              {recipient?.avatar ? (
                <Image source={{ uri: recipient.avatar }} style={styles.avatarImage} />
              ) : (
                <Icon name="profile" size={32} color={theme.colors.success} />
              )}
            </View>
            <View style={styles.accountInfo}>
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
                Получатель
              </Text>
              <Text style={[theme.typography.bodyLarge, { color: theme.colors.text, fontWeight: '600', marginTop: 4 }]}>
                {recipient?.name || (phoneNumber && formatPhoneNumber(phoneNumber)) || (cardNumber && formatCardNumber(cardNumber)) || 'Получатель'}
              </Text>
              {recipient?.phone && (
                <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginTop: 2 }]}>
                  {formatPhoneNumber(recipient.phone)}
                </Text>
              )}
              {recipient?.bankName && (
                <Text style={[theme.typography.caption, { color: theme.colors.textTertiary, marginTop: 2 }]}>
                  {recipient.bankName}
                </Text>
              )}
              {!recipient && phoneNumber && (
                <>
                  <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginTop: 2 }]}>
                    {formatPhoneNumber(phoneNumber)}
                  </Text>
                  {bankName && (
                    <Text style={[theme.typography.caption, { color: theme.colors.textTertiary, marginTop: 2 }]}>
                      {bankName}
                    </Text>
                  )}
                </>
              )}
              {!recipient && cardNumber && (
                <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginTop: 2 }]}>
                  {formatCardNumber(cardNumber)}
                </Text>
              )}
            </View>
          </View>
        </View>

        {/* Amount Card */}
        <View style={[styles.amountCard, { backgroundColor: theme.colors.surface }, theme.shadows.md]}>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary, textAlign: 'center' }]}>
            Сумма перевода
          </Text>
          <Text
            style={[
              theme.typography.display,
              { color: theme.colors.text, fontSize: 48, textAlign: 'center', marginTop: SPACING[2] },
            ]}
          >
            {formatAmount(amount)}
          </Text>
          {description && (
            <View style={styles.descriptionBadge}>
              <Icon name="chatbubble" size={16} color={theme.colors.textSecondary} />
              <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginLeft: SPACING[1] }]}>
                {description}
              </Text>
            </View>
          )}
        </View>

        {/* Details Card */}
        <View style={[styles.detailsCard, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}>
          <View style={styles.detailRow}>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
              Сумма перевода
            </Text>
            <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
              {formatAmount(amount)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
                Комиссия
              </Text>
              {fee === 0 && (
                <Icon name="checkmark-circle" size={16} color={theme.colors.success} style={{ marginLeft: 4 }} />
              )}
            </View>
            <Text
              style={[
                theme.typography.bodyRegular,
                { color: fee === 0 ? theme.colors.success : theme.colors.text, fontWeight: '600' },
              ]}
            >
              {fee === 0 ? 'Бесплатно' : formatAmount(fee)}
            </Text>
          </View>

          <View style={[styles.separator, { backgroundColor: theme.colors.border }]} />

          <View style={styles.detailRow}>
            <Text style={[theme.typography.h4, { color: theme.colors.text }]}>
              Итого к списанию
            </Text>
            <Text style={[theme.typography.h3, { color: theme.colors.text }]}>
              {formatAmount(totalAmount)}
            </Text>
          </View>
        </View>

        {/* Info Box */}
        <View style={[styles.infoBox, { backgroundColor: theme.colors.info + '10', borderColor: theme.colors.info }]}>
          <Icon name="information-circle" size={24} color={theme.colors.info} />
          <Text style={[theme.typography.bodySmall, { color: theme.colors.text, marginLeft: SPACING[2], flex: 1 }]}>
            Перевод будет выполнен мгновенно. Получатель увидит деньги в течение нескольких секунд.
          </Text>
        </View>

        {/* Bottom Spacer */}
        <View style={{ height: SPACING[8] }} />
      </ScrollView>

      {/* Footer Actions */}
      <View style={[styles.footer, { backgroundColor: theme.colors.background, borderTopColor: theme.colors.border }]}>
        <Button
          variant="secondary"
          size="large"
          onPress={handleEdit}
          style={{ flex: 1 }}
          disabled={isProcessing}
        >
          Изменить
        </Button>
        <Button
          variant="primary"
          size="large"
          onPress={handleBiometric}
          style={{ flex: 1 }}
          loading={isProcessing}
          icon="finger-print"
        >
          Подтвердить
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING[4],
    paddingTop: Platform.OS === 'ios' ? SPACING[15] : SPACING[4],
    paddingBottom: SPACING[4],
    borderBottomWidth: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: -8,
  },
  headerAction: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: SPACING[4],
  },
  flowSection: {
    marginBottom: SPACING[6],
  },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accountIcon: {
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
  accountInfo: {
    marginLeft: SPACING[3],
    flex: 1,
  },
  arrowContainer: {
    alignItems: 'center',
    marginVertical: SPACING[3],
  },
  arrow: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  amountCard: {
    padding: SPACING[6],
    borderRadius: 20,
    marginBottom: SPACING[4],
  },
  descriptionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: SPACING[3],
  },
  detailsCard: {
    padding: SPACING[4],
    borderRadius: 16,
    marginBottom: SPACING[4],
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING[2],
  },
  detailLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  separator: {
    height: 1,
    marginVertical: SPACING[2],
  },
  infoBox: {
    flexDirection: 'row',
    padding: SPACING[4],
    borderRadius: 12,
    borderWidth: 1,
  },
  footer: {
    flexDirection: 'row',
    padding: SPACING[4],
    gap: SPACING[3],
    borderTopWidth: 1,
  },
});
