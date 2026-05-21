import { useState } from 'react';
import { Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { Screen, Input, Btn } from '@/src/components/ui';
import { AppHeader } from '@/src/components/AppHeader';
import { showGuestMenu } from '@/src/utils/appMenu';

export default function RegisterScreen() {
  const { register } = useAuth();
  const [form, setForm] = useState({
    email: '', phone: '', firstName: '', lastName: '', password: '', address: '',
  });
  const [busy, setBusy] = useState(false);
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    setBusy(true);
    try {
      await register({ ...form, phone: form.phone.startsWith('+') ? form.phone : `+7${form.phone.replace(/\D/g, '').slice(-10)}` });
      router.replace('/(app)/(tabs)/my-orders');
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message;
      Alert.alert('Ошибка', String(msg || 'Регистрация не удалась'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen scroll>
      <AppHeader title="Регистрация" onMenuPress={showGuestMenu} />
      <Input value={form.email} onChangeText={(v) => set('email', v)} placeholder="Email" />
      <Input value={form.phone} onChangeText={(v) => set('phone', v)} placeholder="Телефон" />
      <Input value={form.lastName} onChangeText={(v) => set('lastName', v)} placeholder="Фамилия" />
      <Input value={form.firstName} onChangeText={(v) => set('firstName', v)} placeholder="Имя" />
      <Input value={form.address} onChangeText={(v) => set('address', v)} placeholder="Адрес" />
      <Input value={form.password} onChangeText={(v) => set('password', v)} placeholder="Пароль" secure />
      <Btn label={busy ? '…' : 'Зарегистрироваться'} onPress={submit} />
      <Btn label="Войти" onPress={() => router.push('/login')} variant="outline" />
    </Screen>
  );
}
