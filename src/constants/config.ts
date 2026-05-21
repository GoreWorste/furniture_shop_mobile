import Constants from 'expo-constants';

export const API_BASE_URL =
  (Constants.expoConfig?.extra?.apiUrl as string) ||
  process.env.EXPO_PUBLIC_API_URL ||
  'http://127.0.0.1:3001/api';

export const APP_NAME = 'МебельСервис';
export const PHONE = '8 (800) 000-00-00';
export const EMAIL = 'info@furniture.ru';

export const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Диван', basePrice: 5000, description: 'Ремонт и перетяжка диванов.' },
  { id: 2, name: 'Кресло', basePrice: 3000, description: 'Ремонт кресел и стульев.' },
  { id: 3, name: 'Шкаф', basePrice: 4000, description: 'Ремонт шкафов и комодов.' },
  { id: 4, name: 'Стол', basePrice: 2500, description: 'Реставрация столов.' },
  { id: 5, name: 'Кровать', basePrice: 6000, description: 'Ремонт кроватей.' },
  { id: 6, name: 'Другое', basePrice: 3500, description: 'Другая мебель.' },
];

export const FEATURES = [
  ['Мастера', 'Опыт с любой мебелью'],
  ['Гарантия', 'До 12 месяцев'],
  ['Сроки', 'От 1 до 3 дней'],
  ['Цены', 'Без скрытых платежей'],
] as const;
