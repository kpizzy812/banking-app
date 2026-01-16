/**
 * Система иконок Banking App
 *
 * Использует @expo/vector-icons (Ionicons)
 * Минимум 30 иконок для банковского приложения
 */

import React from 'react';
import { Ionicons } from '@expo/vector-icons';

// Типизированные имена иконок
export type IconName =
  // Navigation (5)
  | 'home'
  | 'transactions'
  | 'cards'
  | 'payments'
  | 'profile'

  // Actions (21)
  | 'send'
  | 'receive'
  | 'scan'
  | 'add'
  | 'remove'
  | 'edit'
  | 'delete'
  | 'close'
  | 'back'
  | 'forward'
  | 'search'
  | 'filter'
  | 'arrow-forward'
  | 'arrow-up'
  | 'arrow-down'
  | 'chevron-down'
  | 'trash'
  | 'grid'
  | 'chevron-back'
  | 'chevron-forward'
  | 'close-circle'

  // Financial (10)
  | 'wallet'
  | 'card'
  | 'bank'
  | 'money'
  | 'chart-line'
  | 'chart-donut'
  | 'transfer'
  | 'bill'
  | 'receipt'
  | 'cashback'

  // Status (5)
  | 'success'
  | 'error'
  | 'warning'
  | 'info'
  | 'pending'

  // UI Elements (13)
  | 'menu'
  | 'more'
  | 'settings'
  | 'notification'
  | 'eye'
  | 'eye-off'
  | 'lock'
  | 'unlock'
  | 'refresh'
  | 'download'
  | 'share'
  | 'copy'
  | 'help'

  // Additional (32)
  | 'business'
  | 'cash'
  | 'mail'
  | 'call'
  | 'person'
  | 'document'
  | 'text'
  | 'logo-usd'
  | 'cart'
  | 'restaurant'
  | 'reload'
  | 'backspace'
  | 'checkmark'
  | 'calendar'
  | 'chevron-up'
  | 'ellipse'
  | 'phone-portrait'
  | 'wifi'
  | 'tv'
  | 'shield-checkmark'
  | 'school'
  | 'time'
  | 'notifications'
  | 'globe'
  | 'finger-print'
  | 'lock-closed'
  | 'help-circle'
  | 'information-circle'
  | 'document-text'
  | 'log-out'
  | 'qr-code'
  | 'moon';

// Маппинг наших иконок на Ionicons
const ICON_MAP: Record<IconName, keyof typeof Ionicons.glyphMap> = {
  // Navigation
  home: 'home-outline',
  transactions: 'list-outline',
  cards: 'card-outline',
  payments: 'wallet-outline',
  profile: 'person-outline',

  // Actions
  send: 'arrow-up-outline',
  receive: 'arrow-down-outline',
  scan: 'scan-outline',
  add: 'add-outline',
  remove: 'remove-outline',
  edit: 'create-outline',
  delete: 'trash-outline',
  close: 'close-outline',
  back: 'chevron-back-outline',
  forward: 'chevron-forward-outline',
  search: 'search-outline',
  filter: 'funnel-outline',
  'arrow-forward': 'arrow-forward-outline',
  'arrow-up': 'arrow-up-outline',
  'arrow-down': 'arrow-down-outline',
  'chevron-down': 'chevron-down-outline',
  trash: 'trash-outline',
  grid: 'grid-outline',
  'chevron-back': 'chevron-back-outline',
  'chevron-forward': 'chevron-forward-outline',
  'close-circle': 'close-circle-outline',

  // Financial
  wallet: 'wallet-outline',
  card: 'card-outline',
  bank: 'business-outline',
  money: 'cash-outline',
  'chart-line': 'trending-up-outline',
  'chart-donut': 'pie-chart-outline',
  transfer: 'swap-horizontal-outline',
  bill: 'document-text-outline',
  receipt: 'receipt-outline',
  cashback: 'gift-outline',

  // Status
  success: 'checkmark-circle-outline',
  error: 'close-circle-outline',
  warning: 'warning-outline',
  info: 'information-circle-outline',
  pending: 'time-outline',

  // UI Elements
  menu: 'menu-outline',
  more: 'ellipsis-horizontal-outline',
  settings: 'settings-outline',
  notification: 'notifications-outline',
  eye: 'eye-outline',
  'eye-off': 'eye-off-outline',
  lock: 'lock-closed-outline',
  unlock: 'lock-open-outline',
  refresh: 'refresh-outline',
  download: 'download-outline',
  share: 'share-outline',
  copy: 'copy-outline',
  help: 'help-circle-outline',

  // Additional
  business: 'business-outline',
  cash: 'cash-outline',
  mail: 'mail-outline',
  call: 'call-outline',
  person: 'person-outline',
  document: 'document-outline',
  text: 'text-outline',
  'logo-usd': 'logo-usd',
  cart: 'cart-outline',
  restaurant: 'restaurant-outline',
  reload: 'reload-outline',
  backspace: 'backspace-outline',
  checkmark: 'checkmark-outline',
  calendar: 'calendar-outline',
  'chevron-up': 'chevron-up-outline',
  ellipse: 'ellipse-outline',
  'phone-portrait': 'phone-portrait-outline',
  wifi: 'wifi-outline',
  tv: 'tv-outline',
  'shield-checkmark': 'shield-checkmark-outline',
  school: 'school-outline',
  time: 'time-outline',
  notifications: 'notifications-outline',
  globe: 'globe-outline',
  'finger-print': 'finger-print-outline',
  'lock-closed': 'lock-closed-outline',
  'help-circle': 'help-circle-outline',
  'information-circle': 'information-circle-outline',
  'document-text': 'document-text-outline',
  'log-out': 'log-out-outline',
  'qr-code': 'qr-code-outline',
  moon: 'moon-outline',
};

// Filled версии иконок (для активных состояний)
const ICON_MAP_FILLED: Partial<Record<IconName, keyof typeof Ionicons.glyphMap>> = {
  home: 'home',
  transactions: 'list',
  cards: 'card',
  payments: 'wallet',
  profile: 'person',
  success: 'checkmark-circle',
  error: 'close-circle',
  warning: 'warning',
  info: 'information-circle',
  notification: 'notifications',
};

interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  filled?: boolean;  // Использовать filled версию
  style?: any;  // Кастомные стили
}

/**
 * Универсальный компонент иконки
 *
 * @example
 * <Icon name="home" size={24} color="#000" />
 * <Icon name="home" size={24} color="#000" filled />
 */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 24,
  color,
  filled = false,
  style,
}) => {
  const iconName = filled && ICON_MAP_FILLED[name]
    ? ICON_MAP_FILLED[name]!
    : ICON_MAP[name];

  return <Ionicons name={iconName} size={size} color={color} style={style} />;
};

// Утилита для быстрого создания иконки с настройками по умолчанию
export const createIcon = (name: IconName, defaultSize?: number) => {
  return (props: Omit<IconProps, 'name'>) => (
    <Icon name={name} size={defaultSize} {...props} />
  );
};

// Экспорт готовых иконок для частого использования
export const HomeIcon = createIcon('home', 24);
export const TransactionsIcon = createIcon('transactions', 24);
export const CardsIcon = createIcon('cards', 24);
export const PaymentsIcon = createIcon('payments', 24);
export const ProfileIcon = createIcon('profile', 24);
export const SendIcon = createIcon('send', 24);
export const ReceiveIcon = createIcon('receive', 24);
export const SuccessIcon = createIcon('success', 24);
export const ErrorIcon = createIcon('error', 24);
export const WarningIcon = createIcon('warning', 24);
export const InfoIcon = createIcon('info', 24);
