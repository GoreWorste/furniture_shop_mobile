import { useState } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { Screen, Input, Btn } from '@/src/components/ui';
import { AppHeader } from '@/src/components/AppHeader';
import { showGuestMenu } from '@/src/utils/appMenu';

export default function LoginScreen() {
  const { login } = useAuth();
  const [loginStr, setLoginStr] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!loginStr || !password) {
      Alert.alert('Ошибка', 'Заполните все поля');
      return;
    }
    setBusy(true);
    try {
      const u = await login(loginStr.trim(), password);
      const dest =
        u.role === 'CLIENT' ? '/(app)/(tabs)/my-orders' :
        u.role === 'MASTER' ? '/(app)/(tabs)/orders' :
        '/(app)/(tabs)/dashboard';
      router.replace(dest);
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message;
      Alert.alert('Ошибка', String(msg || 'Не удалось войти'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen>
      <AppHeader title="Вход" onMenuPress={showGuestMenu} />
      <Input value={loginStr} onChangeText={setLoginStr} placeholder="Email или телефон" />
      <Input value={password} onChangeText={setPassword} placeholder="Пароль" secure />
      <Btn label={busy ? '…' : 'Войти'} onPress={submit} />
      <Btn label="Регистрация" onPress={() => router.push('/register')} variant="outline" />
      <Btn label="На главную" onPress={() => router.replace('/')} variant="ghost" />
    </Screen>
  );
}
