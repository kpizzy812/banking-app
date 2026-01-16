/**
 * Input Demo Screen - демонстрация всех input компонентов
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { TextInput } from '@/components/ui/inputs/TextInput';
import { PasswordInput } from '@/components/ui/inputs/PasswordInput';
import { SearchInput } from '@/components/ui/inputs/SearchInput';
import { NumberInput } from '@/components/ui/inputs/NumberInput';
import { AmountInput } from '@/components/ui/inputs/AmountInput';
import { Dropdown, DropdownOption } from '@/components/ui/inputs/Dropdown';
import { DatePicker } from '@/components/ui/inputs/DatePicker';
import { Checkbox } from '@/components/ui/inputs/Checkbox';
import { Radio, RadioOption } from '@/components/ui/inputs/Radio';
import { Switch } from '@/components/ui/inputs/Switch';
import { Button } from '@/components/ui/buttons/Button';
import { useTheme } from '@/hooks/useTheme';
import { SPACING } from '@/constants/Theme';

export default function DemoInputsScreen() {
  const { theme, isDark, toggleTheme } = useTheme();

  // States для controlled inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [search, setSearch] = useState('');
  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [transferAmount, setTransferAmount] = useState('0');

  // States для новых компонентов
  const [selectedBank, setSelectedBank] = useState('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [newsletter, setNewsletter] = useState(false);
  const [smallCheckbox, setSmallCheckbox] = useState(false);
  const [largeCheckbox, setLargeCheckbox] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [touchIdEnabled, setTouchIdEnabled] = useState(false);
  const [smallSwitch, setSmallSwitch] = useState(true);
  const [largeSwitch, setLargeSwitch] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Validation states
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Dropdown options
  const bankOptions: DropdownOption[] = [
    { label: 'Сбербанк', value: 'sber', icon: 'wallet' },
    { label: 'Тинькофф', value: 'tinkoff', icon: 'card' },
    { label: 'ВТБ', value: 'vtb', icon: 'business' },
    { label: 'Альфа-Банк', value: 'alpha', icon: 'cash' },
    { label: 'Райффайзен', value: 'raiffeisen', icon: 'wallet' },
  ];

  // Radio options
  const paymentOptions: RadioOption[] = [
    {
      label: 'Банковская карта',
      value: 'card',
      description: 'Visa, Mastercard, Мир',
    },
    {
      label: 'СБП',
      value: 'sbp',
      description: 'Система быстрых платежей',
    },
    {
      label: 'Электронный кошелек',
      value: 'wallet',
      description: 'ЮMoney, QIWI',
    },
  ];

  const handleEmailChange = (text: string) => {
    setEmail(text);
    // Простая валидация email
    if (text && !text.includes('@')) {
      setEmailError('Введите корректный email');
    } else {
      setEmailError('');
    }
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    // Простая валидация пароля
    if (text && text.length < 6) {
      setPasswordError('Минимум 6 символов');
    } else {
      setPasswordError('');
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[theme.typography.h1, { color: theme.colors.text }]}>
            Input Components
          </Text>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary }]}>
            Все варианты полей ввода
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

        {/* TextInput Examples */}
        <Section title="Text Input" theme={theme}>
          <TextInput
            label="Имя"
            placeholder="Введите ваше имя"
            value={name}
            onChangeText={setName}
            helperText="Как вас зовут?"
          />

          <TextInput
            label="Email"
            placeholder="example@mail.com"
            value={email}
            onChangeText={handleEmailChange}
            errorText={emailError}
            iconLeft="mail"
            keyboardType="email-address"
            autoCapitalize="none"
            required
          />

          <TextInput
            label="Телефон"
            placeholder="+7 (___) ___-__-__"
            iconLeft="call"
            keyboardType="phone-pad"
            helperText="Используется для связи"
          />

          <TextInput
            label="Комментарий"
            placeholder="Оставьте комментарий"
            iconRight="edit"
            multiline
            numberOfLines={3}
          />

          <TextInput
            label="Disabled Field"
            placeholder="Недоступно для редактирования"
            value="Заблокированное значение"
            editable={false}
            iconLeft="lock"
          />
        </Section>

        {/* PasswordInput Examples */}
        <Section title="Password Input" theme={theme}>
          <PasswordInput
            label="Пароль"
            placeholder="Введите пароль"
            value={password}
            onChangeText={handlePasswordChange}
            errorText={passwordError}
            required
          />

          <PasswordInput
            label="Подтверждение пароля"
            placeholder="Повторите пароль"
            helperText="Должен совпадать с паролем выше"
          />

          <PasswordInput
            label="Старый пароль"
            placeholder="Введите старый пароль"
            editable={false}
          />
        </Section>

        {/* SearchInput Examples */}
        <Section title="Search Input" theme={theme}>
          <SearchInput
            placeholder="Поиск транзакций..."
            value={search}
            onChangeText={setSearch}
            onClear={() => setSearch('')}
          />

          <SearchInput
            placeholder="Поиск контактов..."
            autoFocus
          />

          <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
            {search ? `Результаты для: "${search}"` : 'Начните вводить для поиска'}
          </Text>
        </Section>

        {/* NumberInput Examples */}
        <Section title="Number Input" theme={theme}>
          <NumberInput
            label="Телефон"
            placeholder="9123456789"
            value={phone}
            onChangeText={setPhone}
            iconLeft="call"
            helperText="Только цифры"
          />

          <NumberInput
            label="Сумма"
            placeholder="0"
            value={amount}
            onChangeText={setAmount}
            iconLeft="wallet"
            formatThousands
            allowDecimals
            helperText="Автоматическое форматирование"
          />

          <NumberInput
            label="Возраст"
            placeholder="18"
            iconLeft="person"
            min={18}
            max={100}
            helperText="От 18 до 100 лет"
          />

          <NumberInput
            label="PIN-код"
            placeholder="____"
            maxLength={4}
            secureTextEntry
            iconLeft="lock"
            helperText="4 цифры"
          />
        </Section>

        {/* AmountInput Example */}
        <Section title="Amount Input" theme={theme}>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.textSecondary, marginBottom: SPACING[4] }]}>
            Используется для отображения сумм перевода
          </Text>

          <View style={[styles.amountCard, { backgroundColor: theme.colors.surface }]}>
            <AmountInput
              value={transferAmount}
              currency="₽"
              placeholder="0"
            />

            <View style={styles.numpadPreview}>
              <Text style={[theme.typography.caption, { color: theme.colors.textTertiary, textAlign: 'center' }]}>
                Здесь будет Numpad для ввода суммы
              </Text>
              <View style={styles.quickAmounts}>
                <Button
                  title="+ 100"
                  variant="tertiary"
                  size="small"
                  onPress={() => setTransferAmount((prev) => (parseInt(prev) + 100).toString())}
                  style={{ flex: 1, marginRight: SPACING[2] }}
                />
                <Button
                  title="+ 500"
                  variant="tertiary"
                  size="small"
                  onPress={() => setTransferAmount((prev) => (parseInt(prev) + 500).toString())}
                  style={{ flex: 1, marginRight: SPACING[2] }}
                />
                <Button
                  title="+ 1000"
                  variant="tertiary"
                  size="small"
                  onPress={() => setTransferAmount((prev) => (parseInt(prev) + 1000).toString())}
                  style={{ flex: 1 }}
                />
              </View>
              <Button
                title="Очистить"
                variant="tertiary"
                size="small"
                onPress={() => setTransferAmount('0')}
                fullWidth
              />
            </View>
          </View>
        </Section>

        {/* Dropdown Examples */}
        <Section title="Dropdown" theme={theme}>
          <Dropdown
            label="Выберите банк"
            placeholder="Банк не выбран"
            options={bankOptions}
            value={selectedBank}
            onSelect={setSelectedBank}
            iconLeft="wallet"
            searchable
            helperText="Начните вводить название для поиска"
          />

          <Dropdown
            label="Валюта"
            options={[
              { label: 'Российский рубль (₽)', value: 'RUB', icon: 'cash' },
              { label: 'Доллар США ($)', value: 'USD', icon: 'logo-usd' },
              { label: 'Евро (€)', value: 'EUR', icon: 'cash' },
            ]}
            iconLeft="cash"
            required
          />

          <Dropdown
            label="Disabled Dropdown"
            placeholder="Недоступно"
            options={bankOptions}
            disabled
          />
        </Section>

        {/* DatePicker Examples */}
        <Section title="Date Picker" theme={theme}>
          <DatePicker
            label="Дата рождения"
            placeholder="Выберите дату"
            value={selectedDate}
            onSelect={setSelectedDate}
            maxDate={new Date()}
            helperText="Должно быть не позднее сегодняшнего дня"
          />

          <DatePicker
            label="Дата платежа"
            dateFormat="long"
            minDate={new Date()}
            required
          />

          <Text style={[theme.typography.caption, { color: theme.colors.textSecondary }]}>
            {selectedDate
              ? `Выбрана дата: ${selectedDate.toLocaleDateString('ru-RU')}`
              : 'Дата не выбрана'}
          </Text>
        </Section>

        {/* Checkbox Examples */}
        <Section title="Checkbox" theme={theme}>
          <Checkbox
            label="Я принимаю условия пользовательского соглашения"
            checked={termsAccepted}
            onChange={setTermsAccepted}
          />

          <Checkbox
            label="Подписаться на рассылку новостей и акций"
            checked={newsletter}
            onChange={setNewsletter}
            size="medium"
          />

          <Checkbox
            label="Small Checkbox"
            checked={smallCheckbox}
            onChange={setSmallCheckbox}
            size="small"
          />

          <Checkbox
            label="Large Checkbox"
            checked={largeCheckbox}
            onChange={setLargeCheckbox}
            size="large"
          />

          <Checkbox
            label="Disabled Checkbox (ON)"
            checked={true}
            disabled
          />

          <Checkbox
            label="Disabled Checkbox (OFF)"
            checked={false}
            disabled
          />
        </Section>

        {/* Radio Examples */}
        <Section title="Radio Button" theme={theme}>
          <Text style={[theme.typography.bodyRegular, { color: theme.colors.text }]}>
            Выберите способ оплаты:
          </Text>

          <Radio
            options={paymentOptions}
            value={paymentMethod}
            onChange={setPaymentMethod}
          />

          <Radio
            options={[
              { label: 'Вариант 1', value: '1' },
              { label: 'Вариант 2', value: '2' },
            ]}
            disabled
          />
        </Section>

        {/* Switch Examples */}
        <Section title="Switch" theme={theme}>
          <Switch
            label="Включить уведомления"
            value={notificationsEnabled}
            onChange={setNotificationsEnabled}
          />

          <Switch
            label="Touch ID / Face ID"
            value={touchIdEnabled}
            onChange={setTouchIdEnabled}
            size="medium"
          />

          <Switch
            label="Small Switch"
            value={smallSwitch}
            onChange={setSmallSwitch}
            size="small"
          />

          <Switch
            label="Large Switch"
            value={largeSwitch}
            onChange={setLargeSwitch}
            size="large"
          />

          <Switch
            label="Disabled Switch (ON)"
            value={true}
            disabled
          />

          <Switch
            label="Disabled Switch (OFF)"
            value={false}
            disabled
          />
        </Section>

        {/* Form Example */}
        <Section title="Пример формы" theme={theme}>
          <TextInput
            label="Получатель"
            placeholder="Выберите получателя"
            iconLeft="person"
            iconRight="chevron-down"
            editable={false}
            value="Иван Иванов"
          />

          <NumberInput
            label="Сумма перевода"
            placeholder="0"
            iconLeft="wallet"
            formatThousands
            allowDecimals
            required
          />

          <TextInput
            label="Назначение платежа"
            placeholder="За что перевод"
            iconLeft="document"
            helperText="Необязательно"
          />

          <Button
            title="Продолжить"
            variant="primary"
            size="large"
            iconRight="arrow-forward"
            fullWidth
          />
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
          Попробуйте заполнить поля и проверьте валидацию
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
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
    gap: SPACING[4],
  },
  amountCard: {
    borderRadius: 16,
    padding: SPACING[4],
  },
  numpadPreview: {
    gap: SPACING[3],
  },
  quickAmounts: {
    flexDirection: 'row',
  },
});
