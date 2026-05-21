import { Alert } from 'react-native';
import { router, type Href } from 'expo-router';

type MenuItem = { text: string; onPress: () => void; style?: 'cancel' | 'destructive' };

export function showAppMenu(title: string, items: MenuItem[]) {
  Alert.alert(
    title,
    undefined,
    [
      ...items.map((i) => ({ text: i.text, onPress: i.onPress, style: i.style })),
      { text: 'Отмена', style: 'cancel' },
    ],
  );
}

export function showGuestMenu() {
  showAppMenu('Меню', [
    { text: 'Войти', onPress: () => router.push('/login') },
    { text: 'Регистрация', onPress: () => router.push('/register') },
    { text: 'На главную', onPress: () => router.replace('/') },
  ]);
}

export function showAuthMenu(role: string | undefined, logout: () => Promise<void>) {
  const items: MenuItem[] = [
    { text: 'Главная', onPress: () => router.replace('/') },
  ];
  if (role === 'ADMIN' || role === 'MASTER') {
    items.push({
      text: 'История заказов',
      onPress: () =>
        router.push({ pathname: '/(app)/(tabs)/orders', params: { tab: 'history' } } as Href),
    });
  }
  items.push({
    text: 'Выйти',
    style: 'destructive',
    onPress: async () => {
      await logout();
      router.replace('/');
    },
  });
  showAppMenu('Меню', items);
}
