import { useCallback, useEffect, useState } from 'react';
import { View, Text, Alert, RefreshControl } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { useTheme } from '@/src/context/ThemeContext';
import { Screen, Title, Subtitle, Card, Btn, StatRow, Loader } from '@/src/components/ui';
import { ordersApi } from '@/src/api/client';
import { formatDate, formatPrice, toFloat } from '@/src/utils/format';
import { getAllowedNextStatusCodes } from '@/src/utils/orderStatus';

type Order = {
  id: number;
  furnitureType?: string;
  totalCost?: number;
  createdAt?: string;
  masterId?: number | null;
  status?: { code?: string; name?: string; id?: number };
  client?: { firstName?: string; lastName?: string; phone?: string };
};

export default function OrdersScreen() {
  const { user } = useAuth();
  const { colors } = useTheme();
  const params = useLocalSearchParams<{ tab?: string }>();
  const role = user?.role;
  const uid = user?.id;

  const [orderTab, setOrderTab] = useState<'active' | 'history'>(
    params.tab === 'history' ? 'history' : 'active',
  );
  const [statFilter, setStatFilter] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [filtered, setFiltered] = useState<Order[]>([]);
  const [statuses, setStatuses] = useState<{ id: number; code: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    const p: Record<string, unknown> = {};
    if (role === 'MASTER') {
      p.scope = 'all';
      if (orderTab === 'history') p.history = true;
    } else if (role === 'ADMIN') {
      if (orderTab === 'active') p.active = true;
      else p.history = true;
    }
    const [oRes, sRes] = await Promise.all([ordersApi.list(p), ordersApi.statuses()]);
    setOrders(oRes.data || []);
    setStatuses(sRes.data || []);
  }, [role, orderTab]);

  useEffect(() => {
    setLoading(true);
    load().finally(() => setLoading(false));
  }, [load]);

  useEffect(() => {
    if (params.tab === 'history') setOrderTab('history');
  }, [params.tab]);

  useEffect(() => {
    let list = [...orders];
    if (role === 'MASTER' && orderTab === 'active' && statFilter === 'free') {
      list = list.filter((o) => o.status?.code === 'NEW' && !o.masterId);
    } else if (role === 'MASTER' && orderTab === 'active' && statFilter === 'mine') {
      list = list.filter((o) => o.masterId === uid);
    }
    setFiltered(list);
  }, [orders, statFilter, role, orderTab, uid]);

  const stats = () => {
    if (role === 'MASTER' && orderTab === 'history') {
      const done = orders.filter((o) => o.status?.code === 'COMPLETED').length;
      const mine = orders.filter((o) => o.masterId === uid).length;
      return [
        { label: 'В истории', value: String(orders.length), key: 'all' },
        { label: 'Выполнено', value: String(done), key: 'done' },
        { label: 'Мои', value: String(mine), key: 'mine' },
      ];
    }
    const free = orders.filter((o) => o.status?.code === 'NEW' && !o.masterId).length;
    const mine = orders.filter((o) => o.masterId === uid).length;
    return [
      { label: 'Всего', value: String(orders.length), key: 'all' },
      { label: 'Свободных', value: String(free), key: 'free' },
      { label: 'Мои', value: String(mine), key: 'mine' },
    ];
  };

  const onStat = (key: string) => {
    if (orderTab !== 'active' || role !== 'MASTER') return;
    setStatFilter((f) => (f === key ? null : key));
  };

  const accept = async (id: number) => {
    try {
      await ordersApi.accept(id);
      await load();
    } catch (e: unknown) {
      Alert.alert('Ошибка', String((e as { response?: { data?: { message?: string } } })?.response?.data?.message || e));
    }
  };

  const setStatus = async (order: Order, code: string) => {
    const st = statuses.find((s) => s.code === code);
    if (!st) return;
    try {
      await ordersApi.setStatus(order.id, st.id);
      await load();
    } catch (e: unknown) {
      Alert.alert('Ошибка', String((e as { response?: { data?: { message?: string } } })?.response?.data?.message || e));
    }
  };

  const showDetail = (o: Order) => {
    const client = o.client;
    Alert.alert(
      `Заказ #${o.id}`,
      `Клиент: ${client?.lastName ?? ''} ${client?.firstName ?? ''}\n` +
        `Тел: ${client?.phone ?? '—'}\n` +
        `Статус: ${o.status?.name}\n` +
        `Сумма: ${formatPrice(o.totalCost)}\n` +
        `Дата: ${formatDate(o.createdAt)}`,
    );
  };

  if (loading) return <Loader />;

  return (
    <Screen
      scroll
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={async () => { setRefreshing(true); await load(); setRefreshing(false); }} />
      }
    >
      <Title>Заказы</Title>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 8 }}>
        <Btn label="Активные" onPress={() => setOrderTab('active')} variant={orderTab === 'active' ? 'primary' : 'outline'} small />
        <Btn label="История" onPress={() => setOrderTab('history')} variant={orderTab === 'history' ? 'primary' : 'outline'} small />
      </View>
      <StatRow
        items={stats()}
        onPressKey={role === 'MASTER' && orderTab === 'active' ? onStat : undefined}
        activeKey={statFilter}
      />
      {filtered.length === 0 ? (
        <Subtitle>{orderTab === 'history' ? 'История пуста' : 'Нет заказов'}</Subtitle>
      ) : (
        filtered.map((o) => {
          const code = o.status?.code || '';
          return (
            <Card key={o.id}>
              <Text style={{ color: colors.text, fontWeight: '700' }}>#{o.id} · {o.furnitureType}</Text>
              <Text style={{ color: colors.textSecondary }}>
                {o.status?.name} · {formatPrice(o.totalCost)} · {formatDate(o.createdAt)}
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                <Btn label="Детали" onPress={() => showDetail(o)} variant="outline" small />
                {role === 'MASTER' && orderTab === 'active' && code === 'NEW' && !o.masterId && (
                  <Btn label="Принять" onPress={() => accept(o.id)} small />
                )}
                {role === 'MASTER' && o.masterId === uid && code === 'PENDING' && (
                  <Btn label="Начать" onPress={() => setStatus(o, 'IN_PROGRESS')} small />
                )}
                {role === 'MASTER' && o.masterId === uid && code === 'IN_PROGRESS' && (
                  <Btn label="Готово" onPress={() => setStatus(o, 'COMPLETED')} small />
                )}
                {role === 'ADMIN' &&
                  getAllowedNextStatusCodes(code).slice(0, 2).map((c) => (
                    <Btn key={c} label={c.slice(0, 6)} onPress={() => setStatus(o, c)} variant="outline" small />
                  ))}
              </View>
            </Card>
          );
        })
      )}
    </Screen>
  );
}
