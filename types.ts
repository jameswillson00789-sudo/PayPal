
export type TransactionStatus = 'Completed' | 'Pending' | 'Declined';
export type TransactionType = 'Payment' | 'Transfer' | 'Refund' | 'Top-up';

export interface Transaction {
  id: string;
  name: string;
  avatar?: string;
  type: TransactionType;
  date: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
}

export interface Card {
  id: string;
  lastFour: string;
  expiry: string;
  type: 'Visa' | 'Mastercard' | 'Amex';
  brandColor: string;
  isDefault: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  balance: number;
  currency: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  avatar: string;
}
