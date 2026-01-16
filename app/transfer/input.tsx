/**
 * Transfer Input Screen
 *
 * Первый этап перевода:
 * - Выбор получателя (по номеру карты, телефону, из контактов)
 * - Ввод суммы с NumberPad
 * - Выбор счёта списания
 * - Комментарий (опционально)
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image,
  KeyboardAvoidingView,
  Platform,
  TextInput as RNTextInput,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Icon, IconName } from '@/constants/Icons';
import { SPACING } from '@/constants/Theme';
import { contacts, accounts, getFavoriteContacts } from '@/data/mockData';
import { Contact, Account } from '@/types';
import { TextInput } from '@/components/ui/inputs/TextInput';
import { Dropdown } from '@/components/ui/inputs/Dropdown';
import { Button } from '@/components/ui/buttons/Button';
import { BottomSheet } from '@/components/ui/containers/BottomSheet';
import { Tabs } from '@/components/ui/navigation/Tabs';

type RecipientMethod = 'phone' | 'card' | 'contacts';

const RECIPIENT_TABS = [
  { value: 'phone', label: 'По телефону' },
  { value: 'card', label: 'По карте' },
  { value: 'contacts', label: 'Контакты' },
];

const BANKS = [
  { id: 'sber', name: 'Сбербанк', icon: 'business' as const, color: '#21A038' },
  { id: 'tinkoff', name: 'Тинькофф', icon: 'card' as const, color: '#FFDD2D' },
  { id: 'alpha', name: 'Альфа-Банк', icon: 'business' as const, color: '#EF3124' },
  { id: 'vtb', name: 'ВТБ', icon: 'business' as const, color: '#0A2896' },
  { id: 'raiffeisen', name: 'Райффайзен', icon: 'business' as const, color: '#FFED00' },
  { id: 'gazprom', name: 'Газпромбанк', icon: 'business' as const, color: '#003D7A' },
];

export default function TransferInputScreen() {
  const { theme, isDark } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();
  const amountInputRef = useRef<RNTextInput>(null);

  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [selectedAccount, setSelectedAccount] = useState<Account>(accounts[0]);
  const [showRecipientSheet, setShowRecipientSheet] = useState(false);
  const [recipientMethod, setRecipientMethod] = useState<RecipientMethod>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [selectedBank, setSelectedBank] = useState<string>('');
  const [showBankSelection, setShowBankSelection] = useState(false);

  const favoriteContacts = getFavoriteContacts();

  // Автоматический выбор контакта из параметров
  useEffect(() => {
    const contactId = params.contactId as string;
    if (contactId) {
      const contact = contacts.find(c => c.id === contactId);
      if (contact) {
        setSelectedContact(contact);
        setPhoneNumber('');
        setCardNumber('');
      }
    }
  }, [params.contactId]);

  const isValidAmount = amount && parseFloat(amount) > 0;
  const hasRecipient = selectedContact || phoneNumber.length >= 10 || cardNumber.length >= 16;
  const canContinue = hasRecipient && isValidAmount && selectedAccount;

  const formatAccountName = (account: Account): string => {
    return `${account.name} • ${account.accountNumber.slice(-4)}`;
  };

  const handleContinue = () => {
    if (canContinue) {
      // Подготавливаем параметры для передачи
      const params: any = {
        amount: amount,
        accountId: selectedAccount.id,
        description: description,
      };

      // Добавляем информацию о получателе
      if (selectedContact) {
        params.recipientId = selectedContact.id;
      } else if (phoneNumber) {
        params.phoneNumber = phoneNumber;
        if (selectedBank) {
          params.bankName = BANKS.find(b => b.id === selectedBank)?.name;
        }
      } else if (cardNumber) {
        params.cardNumber = cardNumber;
      }

      router.push({
        pathname: '/transfer/confirm' as any,
        params,
      });
    }
  };

  const handleSelectContact = (contact: Contact) => {
    setSelectedContact(contact);
    setPhoneNumber('');
    setCardNumber('');
    setSelectedBank('');
    setShowBankSelection(false);
    setShowRecipientSheet(false);
  };

  const formatAmount = (value: string): string => {
    if (!value) return '0';
    const cleaned = value.replace(/[^\d]/g, '');
    if (!cleaned) return '0';
    return new Intl.NumberFormat('ru-RU').format(parseInt(cleaned));
  };

  const handleAmountChange = (value: string) => {
    const cleaned = value.replace(/[^\d]/g, '');
    setAmount(cleaned);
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

  // Форматирование ввода телефона в реальном времени
  const formatPhoneInput = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '');

    if (cleaned.length === 0) return '';

    // Форматируем по мере ввода
    let formatted = '+7';

    if (cleaned.length > 1 || (cleaned.length === 1 && cleaned !== '7')) {
      const startIndex = cleaned.startsWith('7') ? 1 : 0;
      const digits = cleaned.slice(startIndex);

      if (digits.length > 0) {
        formatted += ` (${digits.slice(0, 3)}`;
        if (digits.length >= 3) {
          formatted += `) ${digits.slice(3, 6)}`;
          if (digits.length >= 6) {
            formatted += `-${digits.slice(6, 8)}`;
            if (digits.length >= 8) {
              formatted += `-${digits.slice(8, 10)}`;
            }
          }
        }
      }
    }

    return formatted;
  };

  // Форматирование ввода карты в реальном времени
  const formatCardInput = (card: string): string => {
    const cleaned = card.replace(/\D/g, '');

    if (cleaned.length === 0) return '';

    // Форматируем по 4 цифры
    const parts = cleaned.match(/.{1,4}/g) || [];
    return parts.join(' ');
  };

  // Обработчик изменения номера телефона
  const handlePhoneChange = (text: string) => {
    // Извлекаем только цифры
    const cleaned = text.replace(/\D/g, '');

    // Ограничиваем до 11 цифр (или 10 без 7)
    const maxLength = cleaned.startsWith('7') ? 11 : 10;
    const truncated = cleaned.slice(0, maxLength);

    setPhoneNumber(truncated);
  };

  // Обработчик изменения номера карты
  const handleCardChange = (text: string) => {
    // Извлекаем только цифры
    const cleaned = text.replace(/\D/g, '');

    // Ограничиваем до 16 цифр
    const truncated = cleaned.slice(0, 16);

    setCardNumber(truncated);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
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
          Перевод
        </Text>
        <TouchableOpacity
          style={styles.headerAction}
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
        keyboardShouldPersistTaps="handled"
      >
        {/* Recipient Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: SPACING[3] }]}>
            Кому
          </Text>

          {selectedContact ? (
            <TouchableOpacity
              style={[styles.selectedContact, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}
              activeOpacity={0.8}
              onPress={() => setShowRecipientSheet(true)}
            >
              <View style={styles.contactInfo}>
                <View style={[styles.contactAvatar, { backgroundColor: theme.colors.primary + '20' }]}>
                  {selectedContact.avatar ? (
                    <Image source={{ uri: selectedContact.avatar }} style={styles.avatarImage} />
                  ) : (
                    <Icon name="profile" size={28} color={theme.colors.primary} />
                  )}
                </View>
                <View style={styles.contactDetails}>
                  <Text style={[theme.typography.bodyLarge, { color: theme.colors.text, fontWeight: '600' }]}>
                    {selectedContact.name}
                  </Text>
                  {selectedContact.phone && (
                    <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginTop: 2 }]}>
                      {formatPhoneNumber(selectedContact.phone)}
                    </Text>
                  )}
                  {selectedContact.bankName && (
                    <Text style={[theme.typography.caption, { color: theme.colors.textTertiary, marginTop: 2 }]}>
                      {selectedContact.bankName}
                    </Text>
                  )}
                </View>
              </View>
              <Icon name="chevron-forward" size={24} color={theme.colors.textTertiary} />
            </TouchableOpacity>
          ) : (phoneNumber.length >= 10 || cardNumber.length >= 16) ? (
            <TouchableOpacity
              style={[styles.selectedContact, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}
              activeOpacity={0.8}
              onPress={() => {
                if (phoneNumber) {
                  setRecipientMethod('phone');
                  setShowBankSelection(true);
                } else if (cardNumber) {
                  setRecipientMethod('card');
                }
                setShowRecipientSheet(true);
              }}
            >
              <View style={styles.contactInfo}>
                <View style={[styles.contactAvatar, { backgroundColor: theme.colors.success + '20' }]}>
                  <Icon name={phoneNumber ? 'call' : 'card'} size={28} color={theme.colors.success} />
                </View>
                <View style={styles.contactDetails}>
                  <Text style={[theme.typography.bodyLarge, { color: theme.colors.text, fontWeight: '600' }]}>
                    {phoneNumber ? formatPhoneNumber(phoneNumber) : formatCardNumber(cardNumber)}
                  </Text>
                  <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginTop: 2 }]}>
                    {phoneNumber ? (selectedBank ? BANKS.find(b => b.id === selectedBank)?.name : 'По номеру телефона') : 'По номеру карты'}
                  </Text>
                </View>
              </View>
              <Icon name="chevron-forward" size={24} color={theme.colors.textTertiary} />
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity
                style={[styles.selectContact, { backgroundColor: theme.colors.surface, borderColor: theme.colors.secondary }, theme.shadows.sm]}
                activeOpacity={0.8}
                onPress={() => setShowRecipientSheet(true)}
              >
                <View style={styles.selectContactContent}>
                  <View style={[styles.selectIcon, { backgroundColor: theme.colors.secondarySubtle }]}>
                    <Icon name="add-circle" size={32} color={theme.colors.secondary} />
                  </View>
                  <View style={styles.selectTextContainer}>
                    <Text style={[theme.typography.bodyLarge, { color: theme.colors.text, fontWeight: '600' }]}>
                      Выбрать получателя
                    </Text>
                    <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginTop: 4 }]}>
                      По телефону • По карте • Из контактов
                    </Text>
                  </View>
                  <Icon name="chevron-forward" size={24} color={theme.colors.textTertiary} />
                </View>
              </TouchableOpacity>
            </>
          )}

          {/* Favorite Contacts */}
          {!selectedContact && favoriteContacts.length > 0 && (
            <View style={styles.favoritesSection}>
              <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginBottom: SPACING[2] }]}>
                Избранные
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.favoritesScroll}
              >
                {favoriteContacts.slice(0, 5).map((contact) => (
                  <TouchableOpacity
                    key={contact.id}
                    style={styles.favoriteContact}
                    activeOpacity={0.7}
                    onPress={() => handleSelectContact(contact)}
                  >
                    <View style={[styles.favoriteAvatar, { backgroundColor: theme.colors.surfaceVariant }]}>
                      {contact.avatar ? (
                        <Image source={{ uri: contact.avatar }} style={styles.avatarImage} />
                      ) : (
                        <Icon name="profile" size={24} color={theme.colors.text} />
                      )}
                    </View>
                    <Text
                      style={[theme.typography.caption, { color: theme.colors.text, marginTop: SPACING[1], textAlign: 'center' }]}
                      numberOfLines={2}
                    >
                      {contact.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          )}
        </View>

        {/* Amount Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: SPACING[3] }]}>
            Сумма
          </Text>
          <TouchableOpacity
            style={[styles.amountContainer, { backgroundColor: theme.colors.surface }, theme.shadows.sm]}
            activeOpacity={1}
            onPress={() => amountInputRef.current?.focus()}
          >
            <View style={styles.amountDisplay}>
              <View style={styles.amountTextWrapper}>
                <Text style={[theme.typography.display, { color: amount ? theme.colors.text : theme.colors.textTertiary, fontSize: 48 }]}>
                  {formatAmount(amount)}
                </Text>
                <RNTextInput
                  ref={amountInputRef}
                  value={amount}
                  onChangeText={handleAmountChange}
                  keyboardType="number-pad"
                  style={styles.hiddenInput}
                  selectTextOnFocus
                  cursorColor={theme.colors.primary}
                />
              </View>
              <Text style={[theme.typography.h1, { color: amount ? theme.colors.text : theme.colors.textTertiary, marginLeft: SPACING[2] }]}>
                ₽
              </Text>
            </View>
          </TouchableOpacity>
          {selectedAccount && (
            <View style={styles.balanceHint}>
              <Icon name="information-circle" size={16} color={theme.colors.textSecondary} />
              <Text style={[theme.typography.caption, { color: theme.colors.textSecondary, marginLeft: SPACING[1] }]}>
                Доступно: {new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', minimumFractionDigits: 0 }).format(selectedAccount.balance)}
              </Text>
            </View>
          )}
        </View>

        {/* From Account Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: SPACING[3] }]}>
            Со счёта
          </Text>
          <Dropdown
            value={selectedAccount.id}
            options={accounts.map(account => ({
              label: formatAccountName(account),
              value: account.id,
            }))}
            onSelect={(accountId) => {
              const account = accounts.find(acc => acc.id === accountId);
              if (account) setSelectedAccount(account);
            }}
            placeholder="Выберите счёт"
          />
        </View>

        {/* Description Section */}
        <View style={styles.section}>
          <Text style={[theme.typography.h3, { color: theme.colors.text, marginBottom: SPACING[3] }]}>
            Комментарий (необязательно)
          </Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Например: За обед"
            maxLength={100}
            multiline
            numberOfLines={3}
          />
        </View>

        {/* Bottom Spacer */}
        <View style={{ height: SPACING[20] }} />
      </ScrollView>

      {/* Continue Button */}
      <View style={[styles.footer, { backgroundColor: theme.colors.background, borderTopColor: theme.colors.border }]}>
        <Button
          title="Продолжить"
          variant="primary"
          size="large"
          onPress={handleContinue}
          disabled={!canContinue}
          fullWidth
          icon="arrow-forward"
          iconPosition="right"
        />
      </View>

      {/* Recipient Selection Bottom Sheet */}
      <BottomSheet
        visible={showRecipientSheet}
        onClose={() => setShowRecipientSheet(false)}
        title="Выбор получателя"
        heightMode="full"
      >
        <View style={styles.sheetContent}>
          {/* Tabs */}
          <Tabs
            tabs={RECIPIENT_TABS}
            activeTab={recipientMethod}
            onTabChange={(value) => {
              setRecipientMethod(value as RecipientMethod);
              setShowBankSelection(false);
            }}
          />

          <ScrollView
            style={styles.sheetScroll}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.sheetScrollContent}
          >
            {recipientMethod === 'phone' && !showBankSelection && (
              <View style={styles.inputSection}>
                <TextInput
                  label="Номер телефона"
                  value={formatPhoneInput(phoneNumber)}
                  onChangeText={handlePhoneChange}
                  placeholder="+7 (___) ___-__-__"
                  keyboardType="phone-pad"
                  leftIcon="call"
                />
                <Button
                  title="Продолжить"
                  variant="secondary"
                  onPress={() => {
                    if (phoneNumber.length >= 10) {
                      setShowBankSelection(true);
                    }
                  }}
                  disabled={phoneNumber.length < 10}
                  style={{ marginTop: SPACING[4] }}
                />
              </View>
            )}

            {recipientMethod === 'phone' && showBankSelection && (
              <View style={styles.inputSection}>
                <View style={[styles.phonePreview, { backgroundColor: theme.colors.surfaceVariant, marginBottom: SPACING[4] }]}>
                  <Icon name="call" size={20} color={theme.colors.text} />
                  <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, marginLeft: SPACING[2] }]}>
                    {formatPhoneNumber(phoneNumber)}
                  </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setShowBankSelection(false);
                      setSelectedBank('');
                    }}
                    style={{ marginLeft: 'auto' }}
                  >
                    <Icon name="close" size={20} color={theme.colors.text} />
                  </TouchableOpacity>
                </View>

                <Text style={[theme.typography.h4, { color: theme.colors.text, marginBottom: SPACING[3] }]}>
                  Выберите банк получателя
                </Text>

                <View style={styles.banksList}>
                  {BANKS.map((bank) => (
                    <TouchableOpacity
                      key={bank.id}
                      style={[
                        styles.bankItem,
                        {
                          backgroundColor: theme.colors.surface,
                          borderWidth: selectedBank === bank.id ? 2 : 1,
                          borderColor: selectedBank === bank.id ? theme.colors.secondary : theme.colors.border,
                        },
                        theme.shadows.sm,
                      ]}
                      activeOpacity={0.7}
                      onPress={() => setSelectedBank(bank.id)}
                    >
                      <View style={[styles.bankIcon, { backgroundColor: bank.color + '20' }]}>
                        <Icon name={bank.icon} size={24} color={bank.color} />
                      </View>
                      <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
                        {bank.name}
                      </Text>
                      {selectedBank === bank.id && (
                        <Icon name="checkmark-circle" size={24} color={theme.colors.secondary} style={{ marginLeft: 'auto' }} />
                      )}
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {recipientMethod === 'card' && (
              <View style={styles.inputSection}>
                <TextInput
                  label="Номер карты"
                  value={formatCardInput(cardNumber)}
                  onChangeText={handleCardChange}
                  placeholder="____ ____ ____ ____"
                  keyboardType="number-pad"
                  leftIcon="card"
                  maxLength={19}
                />
                <Button
                  title="Продолжить"
                  variant="secondary"
                  onPress={() => {
                    if (cardNumber.length === 16) {
                      setSelectedContact(null);
                      setShowRecipientSheet(false);
                    }
                  }}
                  disabled={cardNumber.length < 16}
                  style={{ marginTop: SPACING[4] }}
                />
              </View>
            )}

            {recipientMethod === 'contacts' && (
              <View style={styles.contactsList}>
                {contacts.map((contact) => (
                  <TouchableOpacity
                    key={contact.id}
                    style={[
                      styles.contactItem,
                      { borderBottomColor: theme.colors.border },
                    ]}
                    activeOpacity={0.7}
                    onPress={() => handleSelectContact(contact)}
                  >
                    <View style={[styles.contactAvatar, { backgroundColor: theme.colors.surfaceVariant }]}>
                      {contact.avatar ? (
                        <Image source={{ uri: contact.avatar }} style={styles.avatarImage} />
                      ) : (
                        <Icon name="profile" size={28} color={theme.colors.text} />
                      )}
                    </View>
                    <View style={styles.contactDetails}>
                      <Text style={[theme.typography.bodyRegular, { color: theme.colors.text, fontWeight: '600' }]}>
                        {contact.name}
                      </Text>
                      {contact.phone && (
                        <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary, marginTop: 2 }]}>
                          {contact.phone}
                        </Text>
                      )}
                    </View>
                    {contact.isFavorite && (
                      <Icon name="star" size={20} color={theme.colors.warning} />
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </ScrollView>

          {/* Sticky Footer для выбора банка */}
          {recipientMethod === 'phone' && showBankSelection && (
            <View style={[styles.sheetFooter, { backgroundColor: theme.colors.background, borderTopColor: theme.colors.border }]}>
              <Button
                title="Подтвердить"
                variant="secondary"
                size="large"
                onPress={() => {
                  if (selectedBank) {
                    setSelectedContact(null);
                    setShowRecipientSheet(false);
                    setShowBankSelection(false);
                  }
                }}
                disabled={!selectedBank}
                fullWidth
              />
            </View>
          )}
        </View>
      </BottomSheet>
    </KeyboardAvoidingView>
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
  section: {
    marginBottom: SPACING[6],
  },
  selectedContact: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: SPACING[4],
    borderRadius: 16,
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  contactAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  contactDetails: {
    marginLeft: SPACING[3],
    flex: 1,
  },
  selectContact: {
    padding: SPACING[4],
    borderRadius: 16,
    borderWidth: 2,
  },
  selectContactContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectTextContainer: {
    flex: 1,
    marginLeft: SPACING[3],
  },
  favoritesSection: {
    marginTop: SPACING[4],
  },
  favoritesScroll: {
    gap: SPACING[3],
  },
  favoriteContact: {
    alignItems: 'center',
    width: 72,
  },
  favoriteAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  amountContainer: {
    padding: SPACING[6],
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  amountDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  amountTextWrapper: {
    position: 'relative',
  },
  hiddenInput: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    fontSize: 48,
    fontWeight: '700',
    textAlign: 'right',
    color: 'transparent', // Текст невидимый, но курсор виден
    backgroundColor: 'transparent',
  },
  balanceHint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SPACING[2],
  },
  footer: {
    padding: SPACING[4],
    borderTopWidth: 1,
  },
  sheetContent: {
    flex: 1,
  },
  sheetScroll: {
    flex: 1,
    marginTop: SPACING[4],
  },
  sheetScrollContent: {
    paddingBottom: SPACING[8],
  },
  inputSection: {
    paddingHorizontal: SPACING[4],
  },
  contactsList: {
    paddingHorizontal: SPACING[4],
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING[3],
    borderBottomWidth: 1,
  },
  phonePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING[3],
    borderRadius: 12,
  },
  banksList: {
    gap: SPACING[2],
  },
  bankItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING[4],
    borderRadius: 12,
  },
  bankIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: SPACING[3],
  },
  sheetFooter: {
    padding: SPACING[4],
    borderTopWidth: 1,
    paddingBottom: Platform.OS === 'ios' ? SPACING[6] : SPACING[4],
  },
});
