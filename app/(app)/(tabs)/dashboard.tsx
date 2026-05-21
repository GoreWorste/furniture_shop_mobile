import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { useTheme } from '@/src/context/ThemeContext';
import { Screen, Title, Subtitle, Card, Loader } from '@/src/components/ui';
import { reportsApi, ordersApi, materialsApi } from '@/src/api/client';
import { formatPrice } from '@/src/utils/format';

export default function DashboardScreen() {
  const { colors } = useTheme();
  const [stats, setStats] = useState<Record<string, number>>({});
  const [orders, setOrders] = useState<unknown[]>([]);
  const [low, setLow] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      reportsApi.dashboard(),
      ordersApi.list({ active: true }),
      materialsApi.lowStock(),
    ])
      .then(([s, o, l]) => {
        setStats(s.data || {});
        setOrders((o.data || []).slice(0, 6));
        setLow(l.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <Screen scroll>
      <Title>Дашборд</Title>
      <Subtitle>Сводка по системе</Subtitle>
      <Card>
        <Text style={{ color: colors.text }}>Новые: {stats.newOrders ?? 0}</Text>
        <Text style={{ color: colors.text }}>В работе: {stats.inProgress ?? 0}</Text>
        <Text style={{ color: colors.text }}>Выручка: {formatPrice(stats.revenue)}</Text>
        <Text style={{ color: colors.text }}>Всего заказов: {stats.totalOrders ?? 0}</Text>
      </Card>
      {low.length > 0 && (
        <Card>
          <Text style={{ color: colors.text, fontWeight: '600' }}>Низкий остаток</Text>
          {(low as { name?: string; quantity?: number }[]).map((m, i) => (
            <Text key={i} style={{ color: colors.textSecondary }}>{m.name}: {m.quantity}</Text>
          ))}
        </Card>
      )}
      <Subtitle>Последние заказы</Subtitle>
      {(orders as { id?: number; furnitureType?: string; status?: { name?: string } }[]).map((o) => (
        <Card key={o.id}>
          <Text style={{ color: colors.text }}>#{o.id} {o.furnitureType} — {o.status?.name}</Text>
        </Card>
      ))}
    </Screen>
  );
}
