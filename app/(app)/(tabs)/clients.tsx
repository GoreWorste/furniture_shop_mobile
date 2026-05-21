import { useEffect, useState } from 'react';
import { Text, Alert } from 'react-native';
import { useTheme } from '@/src/context/ThemeContext';
import { Screen, Title, Subtitle, Card, Btn, Loader } from '@/src/components/ui';
import { usersApi } from '@/src/api/client';

export default function ClientsScreen() {
  const { colors } = useTheme();
  const [clients, setClients] = useState<Record<string, unknown>[]>([]);
  const [masters, setMasters] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () =>
    Promise.all([usersApi.clients(), usersApi.masters()]).then(([c, m]) => {
      setClients(c.data || []);
      setMasters(m.data || []);
    });

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  const toggleLock = async (u: Record<string, unknown>, lock: boolean) => {
    try {
      if (lock) await usersApi.lock(u.id as number);
      else await usersApi.unlock(u.id as number);
      await load();
    } catch (e: unknown) {
      Alert.alert('Ошибка', String(e));
    }
  };

  if (loading) return <Loader />;

  const UserCard = ({ u }: { u: Record<string, unknown> }) => (
    <Card>
      <Text style={{ color: colors.text, fontWeight: '600' }}>
        {u.lastName as string} {u.firstName as string}
      </Text>
      <Text style={{ color: colors.textSecondary }}>{u.email as string}</Text>
      <Btn
        label={u.isLocked ? 'Разблокировать' : 'Заблокировать'}
        onPress={() => toggleLock(u, !u.isLocked)}
        variant="outline"
        small
      />
    </Card>
  );

  return (
    <Screen scroll>
      <Title>Пользователи</Title>
      <Subtitle>Клиенты</Subtitle>
      {clients.map((u) => (
        <UserCard key={String(u.id)} u={u} />
      ))}
      <Subtitle>Мастера</Subtitle>
      {masters.map((u) => (
        <UserCard key={String(u.id)} u={u} />
      ))}
    </Screen>
  );
}
