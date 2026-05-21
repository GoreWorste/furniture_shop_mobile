import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { useAuth } from '@/src/context/AuthContext';
import { useTheme } from '@/src/context/ThemeContext';
import { Screen, Title, Subtitle, Card, Loader } from '@/src/components/ui';
import { materialsApi } from '@/src/api/client';
import { formatPrice, toFloat } from '@/src/utils/format';

export default function WarehouseScreen() {
  const { user } = useAuth();
  const { colors } = useTheme();
  const [materials, setMaterials] = useState<Record<string, unknown>[]>([]);
  const [low, setLow] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([materialsApi.list(), materialsApi.lowStock()])
      .then(([m, l]) => {
        setMaterials(m.data || []);
        setLow(l.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const total = materials.reduce(
    (s, m) => s + toFloat(m.quantity) * toFloat(m.purchasePrice),
    0,
  );

  return (
    <Screen scroll>
      <Title>Склад</Title>
      <Subtitle>
        {`Позиций: ${materials.length} · Низкий остаток: ${low.length} · Стоимость: ${formatPrice(total)}`}
      </Subtitle>
      {low.map((m, i) => (
        <Card key={`l${i}`}>
          <Text style={{ color: colors.error }}>⚠ {(m.name as string) || '—'}</Text>
        </Card>
      ))}
      {materials.map((m) => (
        <Card key={String(m.id)}>
          <Text style={{ color: colors.text, fontWeight: '600' }}>{String(m.name)}</Text>
          <Text style={{ color: colors.textSecondary }}>
            {String(m.quantity)} {String(m.unit)} · {formatPrice(m.purchasePrice)}
          </Text>
        </Card>
      ))}
    </Screen>
  );
}
