export enum CardNetwork {
  VISA = 'Visa',
  MASTERCARD = 'Mastercard',
  AMEX = 'American Express',
  APPLE_PAY = 'Apple Pay'
}

export enum CardType {
  DEBIT = 'Débito',
  CREDIT = 'Crédito',
  CRYPTO = 'Cripto',
  VIRTUAL = 'Virtual'
}

export interface Transaction {
  id: string;
  merchant: string;
  merchantIcon?: string; // URL or emoji
  date: string;
  amount: number;
  category: string;
}

export interface PaymentCardModel {
  id: string;
  type: CardType;
  network: CardNetwork;
  last4: string;
  holderName: string;
  balance: number;
  expiryDate: string;
  cvv: string;
  colorClass: string; // Tailwind gradient classes
  textColor: string;
  transactions: Transaction[];
  isLocked: boolean;
}

export type AppView = 'STACK' | 'DETAIL' | 'ADD_CARD' | 'DASHBOARD';