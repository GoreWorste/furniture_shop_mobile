import { useState } from 'react';
import { Text, Alert } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { useTheme } from '@/src/context/ThemeContext';
import { Screen, Title, Input, Btn, Card } from '@/src/components/ui';
import { usersApi } from '@/src/api/client';
import { roleLabel } from '@/src/utils/format';

export default function ProfileScreen() {
  const { user, logout, updateUser } = useAuth();
  const { colors } = useTheme();
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [address, setAddress] = useState(user?.address || '');

  const save = async () => {
    if (!user) return;
    try {
      await usersApi.update(user.id, { firstName, lastName, address });
      await updateUser({ firstName, lastName, address });
      Alert.alert('Профиль', 'Сохранено');
    } catch (e: unknown) {
      Alert.alert('Ошибка', String(e));
    }
  };

  return (
    <Screen scroll>
      <Title>Личный кабинет</Title>
      <Card>
        <Text style={{ color: colors.text }}>{user?.lastName} {user?.firstName}</Text>
        <Text style={{ color: colors.textSecondary }}>{roleLabel(user?.role)}</Text>
        <Text style={{ color: colors.textSecondary }}>{user?.email}</Text>
      </Card>
      <Input value={lastName} onChangeText={setLastName} placeholder="Фамилия" />
      <Input value={firstName} onChangeText={setFirstName} placeholder="Имя" />
      <Input value={address} onChangeText={setAddress} placeholder="Адрес" />
      <Btn label="Сохранить" onPress={save} />
      <Btn
        label="Выйти"
        onPress={async () => {
          await logout();
          router.replace('/');
        }}
        variant="outline"
      />
    </Screen>
  );
}
