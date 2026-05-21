import { useEffect, useState } from 'react';
import { Text, Alert } from 'react-native';
import { useAuth } from '@/src/context/AuthContext';
import { useTheme } from '@/src/context/ThemeContext';
import { Screen, Title, Card, Btn, Loader } from '@/src/components/ui';
import { ordersApi } from '@/src/api/client';
import { formatDate, formatPrice } from '@/src/utils/format';

export default function MyOrdersScreen() {
  const { user } = useAuth();
  const { colors } = useTheme();
  const [orders, setOrders] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);

  const load = () =>
    ordersApi.list({ clientId: user?.id }).then((r) => setOrders(r.data || []));

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, [user?.id]);

  const pay = async (id: number) => {
    try {
      await ordersApi.pay(id);
      await load();
      Alert.alert('Оплата', 'Успешно (демо)');
    } catch (e: unknown) {
      Alert.alert('Ошибка', String(e));
    }
  };

  if (loading) return <Loader />;

  return (
    <Screen scroll>
      <Title>Мои заказы</Title>
      {orders.length === 0 ? (
        <Text style={{ color: colors.textSecondary }}>Нет заказов</Text>
      ) : (
        orders.map((o) => {
          const st = o.status as { name?: string; code?: string };
          return (
            <Card key={String(o.id)}>
              <Text style={{ color: colors.text, fontWeight: '700' }}>
                #{String(o.id)} · {String(o.furnitureType)}
              </Text>
              <Text style={{ color: colors.textSecondary }}>
                {st?.name} · {formatPrice(o.totalCost)} · {formatDate(o.createdAt as string)}
              </Text>
              {st?.code === 'COMPLETED' && !o.isPaid && (
                <Btn label="Оплатить" onPress={() => pay(o.id as number)} small />
              )}
            </Card>
          );
        })
      )}
    </Screen>
  );
}
