import { CardNetwork, CardType, PaymentCardModel } from './types';

export const MOCK_CARDS: PaymentCardModel[] = [
  {
    id: 'c1',
    type: CardType.DEBIT,
    network: CardNetwork.VISA,
    last4: '1243',
    holderName: 'CARLOS ZAMBRANO',
    balance: 5134.00,
    expiryDate: '12/26',
    cvv: '453',
    colorClass: 'bg-gradient-to-br from-yellow-200 via-orange-300 to-yellow-500',
    textColor: 'text-black',
    isLocked: false,
    transactions: [
      { id: 't1', merchant: 'Supermercado Éxito', date: 'Hoy', amount: -124.50, category: 'Comestibles' },
      { id: 't2', merchant: 'Suscripción Netflix', date: 'Ayer', amount: -15.99, category: 'Entretenimiento' },
      { id: 't3', merchant: 'Depósito Nómina', date: '15 Nov', amount: 3200.00, category: 'Ingresos' },
    ]
  }
];