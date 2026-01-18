
import { Transaction, Card, Contact, UserProfile } from './types';

export const COLORS = {
  primary: '#003087',
  secondary: '#0070ba',
  accent: '#142c8e',
  success: '#28a745',
  error: '#dc3545',
  bg: '#f5f7fa'
};

export const MOCK_USER: UserProfile = {
  name: 'Alex Thompson',
  email: 'alex.t@example.com',
  avatar: 'https://picsum.photos/seed/alex/200/200',
  balance: 4280.50,
  currency: 'USD'
};

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: '1',
    name: 'Netflix Subscription',
    type: 'Payment',
    date: '2024-05-20',
    amount: -15.99,
    currency: 'USD',
    status: 'Completed'
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    type: 'Transfer',
    date: '2024-05-18',
    amount: 250.00,
    currency: 'USD',
    status: 'Completed'
  },
  {
    id: '3',
    name: 'Apple Store',
    type: 'Payment',
    date: '2024-05-15',
    amount: -899.00,
    currency: 'USD',
    status: 'Completed'
  },
  {
    id: '4',
    name: 'Starbucks Coffee',
    type: 'Payment',
    date: '2024-05-14',
    amount: -6.50,
    currency: 'USD',
    status: 'Completed'
  },
  {
    id: '5',
    name: 'Bank Transfer',
    type: 'Top-up',
    date: '2024-05-10',
    amount: 1500.00,
    currency: 'USD',
    status: 'Completed'
  }
];

export const MOCK_CARDS: Card[] = [
  {
    id: 'c1',
    lastFour: '4242',
    expiry: '12/26',
    type: 'Visa',
    brandColor: 'bg-blue-600',
    isDefault: true
  },
  {
    id: 'c2',
    lastFour: '8890',
    expiry: '05/25',
    type: 'Mastercard',
    brandColor: 'bg-orange-500',
    isDefault: false
  }
];

export const MOCK_CONTACTS: Contact[] = [
  { id: 'u1', name: 'Sarah Jenkins', email: 'sarah@example.com', avatar: 'https://picsum.photos/seed/sarah/100/100' },
  { id: 'u2', name: 'Michael Chen', email: 'mchen@example.com', avatar: 'https://picsum.photos/seed/mchen/100/100' },
  { id: 'u3', name: 'Emma Wilson', email: 'emma.w@example.com', avatar: 'https://picsum.photos/seed/emma/100/100' },
  { id: 'u4', name: 'David Smith', email: 'dave@example.com', avatar: 'https://picsum.photos/seed/dave/100/100' },
];
