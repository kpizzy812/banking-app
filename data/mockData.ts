/**
 * Mock Data for Banking App
 *
 * Realistic test data for development and testing
 * All amounts in RUB (Russian Rubles)
 */

import {
  User,
  Account,
  Card,
  Transaction,
  Category,
  Contact,
  PaymentMethod,
  QuickAction,
  PromoBanner,
  DonutChartData,
  LineChartData,
  Notification,
  SavingsGoal,
  Budget,
} from '@/types';

// ==================== Current User ====================

export const currentUser: User = {
  id: 'user_001',
  firstName: 'Алексей',
  lastName: 'Иванов',
  email: 'alexey.ivanov@example.com',
  phone: '+7 (999) 123-45-67',
  avatar: 'https://i.pravatar.cc/150?img=12',
  createdAt: '2023-01-15T10:00:00Z',
};

// ==================== Accounts ====================

export const accounts: Account[] = [
  {
    id: 'acc_001',
    userId: 'user_001',
    type: 'debit',
    name: 'Основной счёт',
    balance: 124567.89,
    currency: 'RUB',
    accountNumber: '40817810099910004312',
    isDefault: true,
    isActive: true,
    createdAt: '2023-01-15T10:00:00Z',
  },
  {
    id: 'acc_002',
    userId: 'user_001',
    type: 'savings',
    name: 'Накопительный счёт',
    balance: 85000.0,
    currency: 'RUB',
    accountNumber: '42301810499910004313',
    isDefault: false,
    isActive: true,
    createdAt: '2023-03-20T14:30:00Z',
  },
  {
    id: 'acc_003',
    userId: 'user_001',
    type: 'credit',
    name: 'Кредитная карта',
    balance: -15234.5,
    currency: 'RUB',
    accountNumber: '45817840699910004314',
    isDefault: false,
    isActive: true,
    createdAt: '2023-06-10T09:15:00Z',
  },
];

// ==================== Cards ====================

export const cards: Card[] = [
  {
    id: 'card_001',
    accountId: 'acc_001',
    type: 'debit',
    brand: 'visa',
    lastFourDigits: '4312',
    cardholderName: 'ALEXEY IVANOV',
    expiryMonth: 12,
    expiryYear: 2027,
    isVirtual: false,
    isActive: true,
    isLocked: false,
    limit: 500000,
    spent: 67890.5,
    color: '#1F51BA',
    createdAt: '2023-01-15T10:00:00Z',
  },
  {
    id: 'card_002',
    accountId: 'acc_003',
    type: 'credit',
    brand: 'mastercard',
    lastFourDigits: '8765',
    cardholderName: 'ALEXEY IVANOV',
    expiryMonth: 9,
    expiryYear: 2026,
    isVirtual: false,
    isActive: true,
    isLocked: false,
    limit: 300000,
    spent: 15234.5,
    color: '#EB001B',
    createdAt: '2023-06-10T09:15:00Z',
  },
  {
    id: 'card_003',
    accountId: 'acc_001',
    type: 'virtual',
    brand: 'mir',
    lastFourDigits: '2468',
    cardholderName: 'ALEXEY IVANOV',
    expiryMonth: 6,
    expiryYear: 2025,
    isVirtual: true,
    isActive: true,
    isLocked: false,
    limit: 50000,
    spent: 12450.0,
    color: '#4DB45E',
    createdAt: '2024-01-05T16:45:00Z',
  },
];

// ==================== Categories ====================

export const categories: Category[] = [
  {
    id: 'cat_001',
    name: 'Продукты',
    icon: 'cart',
    color: '#4CAF50',
    type: 'expense',
    budget: 30000,
    spent: 18450.5,
  },
  {
    id: 'cat_002',
    name: 'Рестораны',
    icon: 'restaurant',
    color: '#FF9800',
    type: 'expense',
    budget: 15000,
    spent: 12300.0,
  },
  {
    id: 'cat_003',
    name: 'Транспорт',
    icon: 'car',
    color: '#2196F3',
    type: 'expense',
    budget: 10000,
    spent: 8750.0,
  },
  {
    id: 'cat_004',
    name: 'Покупки',
    icon: 'bag-handle',
    color: '#E91E63',
    type: 'expense',
    budget: 20000,
    spent: 15670.0,
  },
  {
    id: 'cat_005',
    name: 'Развлечения',
    icon: 'game-controller',
    color: '#9C27B0',
    type: 'expense',
    budget: 8000,
    spent: 6200.0,
  },
  {
    id: 'cat_006',
    name: 'Счета',
    icon: 'receipt',
    color: '#795548',
    type: 'expense',
    budget: 12000,
    spent: 11850.0,
  },
  {
    id: 'cat_007',
    name: 'Здоровье',
    icon: 'medical',
    color: '#F44336',
    type: 'expense',
    budget: 5000,
    spent: 2100.0,
  },
  {
    id: 'cat_008',
    name: 'Зарплата',
    icon: 'cash',
    color: '#4CAF50',
    type: 'income',
  },
  {
    id: 'cat_009',
    name: 'Инвестиции',
    icon: 'trending-up',
    color: '#00BCD4',
    type: 'income',
  },
];

// ==================== Transactions ====================

const today = new Date();
const getDate = (daysAgo: number): string => {
  const date = new Date(today);
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

export const transactions: Transaction[] = [
  {
    id: 'tx_001',
    accountId: 'acc_001',
    type: 'income',
    status: 'completed',
    category: 'salary',
    amount: 150000,
    currency: 'RUB',
    description: 'Зарплата за декабрь',
    merchant: 'ООО "Ромашка"',
    date: getDate(2),
    createdAt: getDate(2),
    metadata: {
      icon: 'cash',
      color: '#4CAF50',
    },
  },
  {
    id: 'tx_002',
    accountId: 'acc_001',
    type: 'expense',
    status: 'completed',
    category: 'groceries',
    amount: -2450.5,
    currency: 'RUB',
    description: 'Покупка продуктов',
    merchant: 'Перекрёсток',
    location: 'Москва, ул. Ленина, 15',
    date: getDate(0),
    createdAt: getDate(0),
    metadata: {
      icon: 'cart',
      color: '#4CAF50',
      logo: require('@/assets/perek.png'),
    },
  },
  {
    id: 'tx_003',
    accountId: 'acc_001',
    type: 'expense',
    status: 'completed',
    category: 'restaurants',
    amount: -1850.0,
    currency: 'RUB',
    description: 'Ужин',
    merchant: 'Якитория',
    location: 'Москва, ТРЦ Афимолл',
    date: getDate(1),
    createdAt: getDate(1),
    metadata: {
      icon: 'restaurant',
      color: '#FF9800',
    },
  },
  {
    id: 'tx_004',
    accountId: 'acc_001',
    type: 'expense',
    status: 'completed',
    category: 'transport',
    amount: -450.0,
    currency: 'RUB',
    description: 'Яндекс Такси',
    merchant: 'Яндекс',
    date: getDate(1),
    createdAt: getDate(1),
    metadata: {
      icon: 'car',
      color: '#2196F3',
      logo: require('@/assets/yandex.png'),
    },
  },
  {
    id: 'tx_005',
    accountId: 'acc_001',
    type: 'expense',
    status: 'pending',
    category: 'shopping',
    amount: -12999.0,
    currency: 'RUB',
    description: 'Онлайн покупка',
    merchant: 'Wildberries',
    date: getDate(0),
    createdAt: getDate(0),
    metadata: {
      icon: 'bag-handle',
      color: '#E91E63',
      logo: require('@/assets/wb.png'),
    },
  },
  {
    id: 'tx_006',
    accountId: 'acc_001',
    type: 'transfer',
    status: 'completed',
    category: 'other',
    amount: -5000.0,
    currency: 'RUB',
    description: 'Перевод другу',
    recipientId: 'user_002',
    recipientName: 'Мария Петрова',
    date: getDate(3),
    createdAt: getDate(3),
    metadata: {
      icon: 'arrow-forward',
      color: '#9C27B0',
    },
  },
  {
    id: 'tx_007',
    accountId: 'acc_001',
    type: 'expense',
    status: 'completed',
    category: 'entertainment',
    amount: -1200.0,
    currency: 'RUB',
    description: 'Билеты в кино',
    merchant: 'Каро',
    location: 'Москва, ТРЦ Европейский',
    date: getDate(4),
    createdAt: getDate(4),
    metadata: {
      icon: 'film',
      color: '#9C27B0',
    },
  },
  {
    id: 'tx_008',
    accountId: 'acc_001',
    type: 'expense',
    status: 'completed',
    category: 'bills',
    amount: -3500.0,
    currency: 'RUB',
    description: 'Коммунальные услуги',
    merchant: 'ЖКХ Москва',
    date: getDate(5),
    createdAt: getDate(5),
    metadata: {
      icon: 'receipt',
      color: '#795548',
    },
  },
  {
    id: 'tx_009',
    accountId: 'acc_001',
    type: 'expense',
    status: 'completed',
    category: 'transport',
    amount: -2500.0,
    currency: 'RUB',
    description: 'Пополнение Тройки',
    merchant: 'Московский метрополитен',
    date: getDate(6),
    createdAt: getDate(6),
    metadata: {
      icon: 'train',
      color: '#2196F3',
      logo: require('@/assets/metro.png'),
    },
  },
  {
    id: 'tx_010',
    accountId: 'acc_001',
    type: 'expense',
    status: 'completed',
    category: 'groceries',
    amount: -3200.8,
    currency: 'RUB',
    description: 'Покупка продуктов',
    merchant: 'Пятёрочка',
    location: 'Москва, ул. Тверская, 10',
    date: getDate(7),
    createdAt: getDate(7),
    metadata: {
      icon: 'cart',
      color: '#4CAF50',
    },
  },
  {
    id: 'tx_011',
    accountId: 'acc_001',
    type: 'income',
    status: 'completed',
    category: 'investment',
    amount: 2500.0,
    currency: 'RUB',
    description: 'Дивиденды по акциям',
    merchant: 'Тинькофф Инвестиции',
    date: getDate(8),
    createdAt: getDate(8),
    metadata: {
      icon: 'trending-up',
      color: '#00BCD4',
    },
  },
  {
    id: 'tx_012',
    accountId: 'acc_001',
    type: 'expense',
    status: 'completed',
    category: 'health',
    amount: -1800.0,
    currency: 'RUB',
    description: 'Аптека',
    merchant: '36.6',
    date: getDate(10),
    createdAt: getDate(10),
    metadata: {
      icon: 'medical',
      color: '#F44336',
    },
  },
  {
    id: 'tx_013',
    accountId: 'acc_003',
    type: 'expense',
    status: 'completed',
    category: 'shopping',
    amount: -8499.0,
    currency: 'RUB',
    description: 'Одежда',
    merchant: 'H&M',
    location: 'Москва, ТРЦ Метрополис',
    date: getDate(12),
    createdAt: getDate(12),
    metadata: {
      icon: 'bag-handle',
      color: '#E91E63',
    },
  },
  {
    id: 'tx_014',
    accountId: 'acc_001',
    type: 'expense',
    status: 'completed',
    category: 'restaurants',
    amount: -3450.0,
    currency: 'RUB',
    description: 'Обед с коллегами',
    merchant: 'Теремок',
    date: getDate(14),
    createdAt: getDate(14),
    metadata: {
      icon: 'restaurant',
      color: '#FF9800',
    },
  },
  {
    id: 'tx_015',
    accountId: 'acc_001',
    type: 'expense',
    status: 'failed',
    category: 'shopping',
    amount: -45000.0,
    currency: 'RUB',
    description: 'Онлайн покупка (отклонено)',
    merchant: 'DNS',
    date: getDate(15),
    createdAt: getDate(15),
    metadata: {
      icon: 'bag-handle',
      color: '#E91E63',
    },
  },
];

// ==================== Contacts ====================

export const contacts: Contact[] = [
  {
    id: 'contact_001',
    userId: 'user_001',
    name: 'Мария Петрова',
    avatar: 'https://i.pravatar.cc/150?img=5',
    phone: '+7 (999) 234-56-78',
    email: 'maria.petrova@example.com',
    accountNumber: '40817810099910005432',
    bankName: 'Сбербанк',
    isFavorite: true,
    lastTransactionDate: getDate(3),
  },
  {
    id: 'contact_002',
    userId: 'user_001',
    name: 'Дмитрий Сидоров',
    avatar: 'https://i.pravatar.cc/150?img=8',
    phone: '+7 (999) 345-67-89',
    accountNumber: '40817810099910006543',
    bankName: 'Тинькофф',
    isFavorite: true,
    lastTransactionDate: getDate(15),
  },
  {
    id: 'contact_003',
    userId: 'user_001',
    name: 'Елена Соколова',
    avatar: 'https://i.pravatar.cc/150?img=9',
    phone: '+7 (999) 456-78-90',
    email: 'elena.sokolova@example.com',
    accountNumber: '40817810099910007654',
    bankName: 'Альфа-Банк',
    isFavorite: false,
    lastTransactionDate: getDate(30),
  },
  {
    id: 'contact_004',
    userId: 'user_001',
    name: 'Андрей Кузнецов',
    phone: '+7 (999) 567-89-01',
    isFavorite: false,
  },
  {
    id: 'contact_005',
    userId: 'user_001',
    name: 'Ольга Новикова',
    avatar: 'https://i.pravatar.cc/150?img=10',
    phone: '+7 (999) 678-90-12',
    accountNumber: '40817810099910009876',
    bankName: 'ВТБ',
    isFavorite: true,
    lastTransactionDate: getDate(45),
  },
];

// ==================== Payment Methods ====================

export const paymentMethods: PaymentMethod[] = [
  {
    id: 'pm_001',
    userId: 'user_001',
    type: 'card',
    name: 'Visa •••• 4312',
    icon: 'card',
    lastFourDigits: '4312',
    isDefault: true,
    isActive: true,
  },
  {
    id: 'pm_002',
    userId: 'user_001',
    type: 'sbp',
    name: 'СБП (Система быстрых платежей)',
    icon: 'flash',
    isDefault: false,
    isActive: true,
  },
  {
    id: 'pm_003',
    userId: 'user_001',
    type: 'digital_wallet',
    name: 'Apple Pay',
    icon: 'logo-apple',
    isDefault: false,
    isActive: true,
    walletProvider: 'Apple Pay',
  },
];

// ==================== Quick Actions ====================

export const quickActions: QuickAction[] = [
  {
    id: 'qa_001',
    type: 'transfer',
    title: 'Перевод',
    icon: 'arrow-forward',
    color: '#1F51BA',
    route: '/transfer',
    isEnabled: true,
  },
  {
    id: 'qa_002',
    type: 'payment',
    title: 'Платежи',
    icon: 'card',
    color: '#4CAF50',
    route: '/payments',
    isEnabled: true,
  },
  {
    id: 'qa_003',
    type: 'topup',
    title: 'Пополнить',
    icon: 'add',
    color: '#FF9800',
    route: '/topup',
    isEnabled: true,
  },
  {
    id: 'qa_004',
    type: 'scan',
    title: 'Скан',
    icon: 'scan',
    color: '#9C27B0',
    route: '/scan',
    isEnabled: true,
  },
];

// ==================== Promo Banners ====================

export const promoBanners: PromoBanner[] = [
  {
    id: 'promo_001',
    title: 'Кэшбэк до 10%',
    description: 'На все покупки в категории "Продукты"',
    backgroundColor: '#1F51BA',
    textColor: '#FFFFFF',
    actionText: 'Подробнее',
    actionUrl: '/promos/cashback',
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    isActive: true,
  },
  {
    id: 'promo_002',
    title: 'Накопительный счёт',
    description: 'До 8% годовых на остаток',
    backgroundColor: '#4CAF50',
    textColor: '#FFFFFF',
    actionText: 'Открыть',
    actionUrl: '/accounts/savings',
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-12-31T23:59:59Z',
    isActive: true,
  },
];

// ==================== Chart Data ====================

export const balanceChartData: LineChartData = {
  labels: ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'],
  datasets: [
    {
      data: [95000, 102000, 98000, 115000, 120000, 118000, 125000, 122000, 130000, 128000, 135000, 124567.89],
      color: '#1F51BA',
      label: 'Баланс',
    },
  ],
};

export const spendingChartData: DonutChartData = {
  segments: [
    {
      id: 'seg_001',
      label: 'Продукты',
      value: 18450.5,
      percentage: 24.6,
      color: '#4CAF50',
    },
    {
      id: 'seg_002',
      label: 'Покупки',
      value: 15670.0,
      percentage: 20.9,
      color: '#E91E63',
    },
    {
      id: 'seg_003',
      label: 'Рестораны',
      value: 12300.0,
      percentage: 16.4,
      color: '#FF9800',
    },
    {
      id: 'seg_004',
      label: 'Счета',
      value: 11850.0,
      percentage: 15.8,
      color: '#795548',
    },
    {
      id: 'seg_005',
      label: 'Транспорт',
      value: 8750.0,
      percentage: 11.7,
      color: '#2196F3',
    },
    {
      id: 'seg_006',
      label: 'Развлечения',
      value: 6200.0,
      percentage: 8.3,
      color: '#9C27B0',
    },
    {
      id: 'seg_007',
      label: 'Здоровье',
      value: 2100.0,
      percentage: 2.8,
      color: '#F44336',
    },
  ],
  total: 75320.5,
  centerLabel: 'Всего',
  centerValue: '75 321 ₽',
};

// ==================== Notifications ====================

export const notifications: Notification[] = [
  {
    id: 'notif_001',
    userId: 'user_001',
    type: 'transaction',
    priority: 'medium',
    title: 'Новая транзакция',
    message: 'Списание 2 450,50 ₽ в магазине "Перекрёсток"',
    icon: 'cart',
    isRead: false,
    createdAt: getDate(0),
  },
  {
    id: 'notif_002',
    userId: 'user_001',
    type: 'security',
    priority: 'high',
    title: 'Вход в приложение',
    message: 'Новый вход с устройства iPhone 15 Pro',
    icon: 'shield-checkmark',
    isRead: false,
    createdAt: getDate(1),
  },
  {
    id: 'notif_003',
    userId: 'user_001',
    type: 'promotion',
    priority: 'low',
    title: 'Специальное предложение',
    message: 'Кэшбэк до 10% на все покупки в категории "Продукты"',
    icon: 'gift',
    actionUrl: '/promos/cashback',
    isRead: true,
    createdAt: getDate(2),
  },
];

// ==================== Savings Goals ====================

export const savingsGoals: SavingsGoal[] = [
  {
    id: 'goal_001',
    userId: 'user_001',
    name: 'Отпуск в Турции',
    targetAmount: 150000,
    currentAmount: 85000,
    currency: 'RUB',
    deadline: '2024-07-01T00:00:00Z',
    icon: 'airplane',
    color: '#2196F3',
    isCompleted: false,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'goal_002',
    userId: 'user_001',
    name: 'Новый MacBook',
    targetAmount: 200000,
    currentAmount: 120000,
    currency: 'RUB',
    deadline: '2024-09-01T00:00:00Z',
    icon: 'laptop',
    color: '#9C27B0',
    isCompleted: false,
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'goal_003',
    userId: 'user_001',
    name: 'Резервный фонд',
    targetAmount: 500000,
    currentAmount: 285000,
    currency: 'RUB',
    icon: 'shield',
    color: '#4CAF50',
    isCompleted: false,
    createdAt: '2023-06-01T00:00:00Z',
  },
];

// ==================== Budgets ====================

export const budgets: Budget[] = [
  {
    id: 'budget_001',
    userId: 'user_001',
    category: 'groceries',
    amount: 30000,
    spent: 18450.5,
    currency: 'RUB',
    period: 'monthly',
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-01-31T23:59:59Z',
    notifications: {
      at50Percent: true,
      at75Percent: true,
      at90Percent: true,
      atExceeded: true,
    },
  },
  {
    id: 'budget_002',
    userId: 'user_001',
    category: 'restaurants',
    amount: 15000,
    spent: 12300.0,
    currency: 'RUB',
    period: 'monthly',
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-01-31T23:59:59Z',
    notifications: {
      at50Percent: true,
      at75Percent: true,
      at90Percent: true,
      atExceeded: true,
    },
  },
  {
    id: 'budget_003',
    userId: 'user_001',
    category: 'shopping',
    amount: 20000,
    spent: 15670.0,
    currency: 'RUB',
    period: 'monthly',
    startDate: '2024-01-01T00:00:00Z',
    endDate: '2024-01-31T23:59:59Z',
    notifications: {
      at50Percent: true,
      at75Percent: true,
      at90Percent: true,
      atExceeded: true,
    },
  },
];

// ==================== Helper Functions ====================

/**
 * Get transactions for a specific account
 */
export const getTransactionsByAccount = (accountId: string): Transaction[] => {
  return transactions.filter((tx) => tx.accountId === accountId);
};

/**
 * Get transactions by date range
 */
export const getTransactionsByDateRange = (startDate: string, endDate: string): Transaction[] => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return transactions.filter((tx) => {
    const txDate = new Date(tx.date);
    return txDate >= start && txDate <= end;
  });
};

/**
 * Get transactions by category
 */
export const getTransactionsByCategory = (category: string): Transaction[] => {
  return transactions.filter((tx) => tx.category === category);
};

/**
 * Get total balance across all accounts
 */
export const getTotalBalance = (): number => {
  return accounts.reduce((total, account) => total + account.balance, 0);
};

/**
 * Get card by ID
 */
export const getCardById = (cardId: string): Card | undefined => {
  return cards.find((card) => card.id === cardId);
};

/**
 * Get account by ID
 */
export const getAccountById = (accountId: string): Account | undefined => {
  return accounts.find((account) => account.id === accountId);
};

/**
 * Get recent transactions (last N transactions)
 */
export const getRecentTransactions = (limit: number = 10): Transaction[] => {
  return transactions
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
};

/**
 * Get favorite contacts
 */
export const getFavoriteContacts = (): Contact[] => {
  return contacts.filter((contact) => contact.isFavorite);
};
