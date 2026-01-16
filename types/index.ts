/**
 * TypeScript Types for Banking App
 *
 * Complete type definitions for the banking application
 * including accounts, transactions, users, and other entities
 */

// ==================== User Types ====================

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  createdAt: string;
}

// ==================== Account/Card Types ====================

export type AccountType = 'debit' | 'credit' | 'savings' | 'investment';
export type CardType = 'debit' | 'credit' | 'virtual';
export type CardBrand = 'visa' | 'mastercard' | 'mir' | 'unionpay';

export interface Account {
  id: string;
  userId: string;
  type: AccountType;
  name: string;
  balance: number;
  currency: string;
  accountNumber: string;
  isDefault?: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface Card {
  id: string;
  accountId: string;
  type: CardType;
  brand: CardBrand;
  lastFourDigits: string;
  cardholderName: string;
  expiryMonth: number;
  expiryYear: number;
  cvv?: string; // Only for display purposes, never store in production
  isVirtual: boolean;
  isActive: boolean;
  isLocked: boolean;
  limit?: number;
  spent?: number;
  color: string; // Hex color for card background
  createdAt: string;
}

// ==================== Transaction Types ====================

export type TransactionType = 'income' | 'expense' | 'transfer';
export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'cancelled';
export type TransactionCategory =
  | 'groceries'
  | 'restaurants'
  | 'transport'
  | 'shopping'
  | 'entertainment'
  | 'bills'
  | 'health'
  | 'education'
  | 'travel'
  | 'salary'
  | 'investment'
  | 'other';

export interface Transaction {
  id: string;
  accountId: string;
  type: TransactionType;
  status: TransactionStatus;
  category: TransactionCategory;
  amount: number;
  currency: string;
  description: string;
  merchant?: string;
  location?: string;
  date: string;
  createdAt: string;
  // For transfers
  recipientId?: string;
  recipientName?: string;
  // Additional metadata
  metadata?: {
    icon?: string;
    color?: string;
    logo?: any; // Logo image for merchants (require('@/assets/...'))
    tags?: string[];
  };
}

// ==================== Category Types ====================

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: 'expense' | 'income';
  budget?: number; // Monthly budget limit for this category
  spent?: number; // Amount spent in current period
}

// ==================== Payment Method Types ====================

export type PaymentMethodType = 'card' | 'bank_transfer' | 'sbp' | 'cash' | 'digital_wallet';

export interface PaymentMethod {
  id: string;
  userId: string;
  type: PaymentMethodType;
  name: string;
  icon: string;
  lastFourDigits?: string;
  isDefault: boolean;
  isActive: boolean;
  // For bank transfers
  bankName?: string;
  accountNumber?: string;
  // For digital wallets
  walletProvider?: string;
  walletId?: string;
}

// ==================== Contact/Recipient Types ====================

export interface Contact {
  id: string;
  userId: string;
  name: string;
  avatar?: string;
  phone?: string;
  email?: string;
  accountNumber?: string;
  bankName?: string;
  isFavorite: boolean;
  lastTransactionDate?: string;
}

// ==================== Transfer Types ====================

export interface TransferRequest {
  fromAccountId: string;
  toAccountId?: string;
  recipientId?: string;
  recipientPhone?: string;
  recipientCard?: string;
  amount: number;
  currency: string;
  description?: string;
  scheduledDate?: string;
}

export interface TransferConfirmation {
  id: string;
  request: TransferRequest;
  fee: number;
  totalAmount: number;
  estimatedDelivery: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

// ==================== Chart Data Types ====================

export interface ChartDataPoint {
  label: string; // Date or category label
  value: number;
  color?: string;
  percentage?: number;
}

export interface LineChartData {
  labels: string[];
  datasets: {
    data: number[];
    color: string;
    label?: string;
  }[];
}

export interface DonutChartData {
  segments: {
    id: string;
    label: string;
    value: number;
    percentage: number;
    color: string;
  }[];
  total: number;
  centerLabel?: string;
  centerValue?: string;
}

// ==================== Filter Types ====================

export interface TransactionFilter {
  type?: TransactionType[];
  status?: TransactionStatus[];
  category?: TransactionCategory[];
  dateFrom?: string;
  dateTo?: string;
  amountMin?: number;
  amountMax?: number;
  accountId?: string;
  searchQuery?: string;
}

export type SortOrder = 'asc' | 'desc';
export type SortField = 'date' | 'amount' | 'merchant' | 'category';

export interface TransactionSort {
  field: SortField;
  order: SortOrder;
}

// ==================== Notification Types ====================

export type NotificationType = 'transaction' | 'security' | 'promotion' | 'system';
export type NotificationPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  priority: NotificationPriority;
  title: string;
  message: string;
  icon?: string;
  actionUrl?: string;
  isRead: boolean;
  createdAt: string;
}

// ==================== Address Types ====================

export interface Address {
  id: string;
  userId: string;
  label: string; // "Home", "Work", etc.
  street: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

// ==================== Goal Types ====================

export interface SavingsGoal {
  id: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  currency: string;
  deadline?: string;
  icon?: string;
  color?: string;
  isCompleted: boolean;
  createdAt: string;
}

// ==================== Budget Types ====================

export interface Budget {
  id: string;
  userId: string;
  category: TransactionCategory;
  amount: number;
  spent: number;
  currency: string;
  period: 'daily' | 'weekly' | 'monthly' | 'yearly';
  startDate: string;
  endDate: string;
  notifications: {
    at50Percent: boolean;
    at75Percent: boolean;
    at90Percent: boolean;
    atExceeded: boolean;
  };
}

// ==================== Analytics Types ====================

export interface SpendingAnalytics {
  period: 'week' | 'month' | 'year';
  totalSpent: number;
  totalIncome: number;
  topCategories: {
    category: TransactionCategory;
    amount: number;
    percentage: number;
    change: number; // Percentage change from previous period
  }[];
  trend: 'up' | 'down' | 'stable';
  savingsRate: number; // Percentage
}

// ==================== Security Types ====================

export interface SecuritySettings {
  userId: string;
  twoFactorEnabled: boolean;
  biometricEnabled: boolean;
  notificationsEnabled: boolean;
  transactionLimit: number;
  dailyLimit: number;
  trustedDevices: string[];
  lastPasswordChange: string;
}

// ==================== Settings Types ====================

export interface AppSettings {
  userId: string;
  theme: 'light' | 'dark' | 'auto';
  language: string;
  currency: string;
  notifications: {
    push: boolean;
    email: boolean;
    sms: boolean;
    transactionAlerts: boolean;
    securityAlerts: boolean;
    promotions: boolean;
  };
  privacy: {
    showBalance: boolean;
    showTransactions: boolean;
    allowAnalytics: boolean;
  };
}

// ==================== Quick Action Types ====================

export interface QuickAction {
  id: string;
  type: 'transfer' | 'payment' | 'topup' | 'withdraw' | 'scan' | 'exchange';
  title: string;
  icon: string;
  color: string;
  route: string;
  isEnabled: boolean;
}

// ==================== Promo Banner Types ====================

export interface PromoBanner {
  id: string;
  title: string;
  description: string;
  image?: string;
  backgroundColor: string;
  textColor: string;
  actionText?: string;
  actionUrl?: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
}

// ==================== API Response Types ====================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
  timestamp: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// ==================== Form Types ====================

export interface TransferFormData {
  recipient: Contact | null;
  amount: string;
  description: string;
  fromAccount: Account | null;
  scheduledDate?: string;
}

export interface CardApplicationForm {
  cardType: CardType;
  accountId: string;
  deliveryAddress: Address;
  agreeToTerms: boolean;
}

// ==================== State Types ====================

export interface LoadingState {
  isLoading: boolean;
  error: string | null;
}

export interface ErrorState {
  hasError: boolean;
  message: string;
  code?: string;
}

// ==================== UI State Types ====================

export interface BottomSheetState {
  isOpen: boolean;
  content: 'account' | 'card' | 'transfer' | 'filter' | null;
  data?: any;
}

export interface ModalState {
  isOpen: boolean;
  type: 'confirm' | 'alert' | 'custom' | null;
  title?: string;
  message?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
}

export interface ToastState {
  isVisible: boolean;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}
