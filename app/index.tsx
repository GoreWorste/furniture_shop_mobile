import { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { useTheme } from '@/src/context/ThemeContext';
import { Screen, Card, Title, Subtitle, Btn, Loader } from '@/src/components/ui';
import { AppHeader, HeaderIcon } from '@/src/components/AppHeader';
import { APP_NAME, DEFAULT_CATEGORIES, FEATURES } from '@/src/constants/config';
import { showGuestMenu } from '@/src/utils/appMenu';
import { catalogApi } from '@/src/api/client';
import { formatPrice } from '@/src/utils/format';

export default function HomeScreen() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { colors, mode, toggleTheme } = useTheme();
  const [cats, setCats] = useState(DEFAULT_CATEGORIES);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      const dest =
        user?.role === 'CLIENT' ? '/(app)/(tabs)/my-orders' :
        user?.role === 'MASTER' ? '/(app)/(tabs)/orders' :
        '/(app)/(tabs)/dashboard';
      router.replace(dest);
    }
  }, [isLoading, isAuthenticated, user]);

  useEffect(() => {
    catalogApi.categories().then((r) => {
      if (Array.isArray(r.data) && r.data.length) setCats(r.data);
    }).catch(() => {});
  }, []);

  if (isLoading) return <Loader />;

  return (
    <Screen scroll>
      <AppHeader
        title={APP_NAME}
        onMenuPress={showGuestMenu}
        right={
          <>
            <HeaderIcon
              name={mode === 'dark' ? 'sun-o' : 'moon-o'}
              onPress={toggleTheme}
              accessibilityLabel="Сменить тему"
            />
          </>
        }
      />
      <Title>Вторая жизнь вашей мебели</Title>
      <Subtitle>Ремонт и реставрация. Выезд мастера, согласованные сроки.</Subtitle>
      <View style={styles.row}>
        <View style={styles.btnWrap}>
          <Btn label="Войти" onPress={() => router.push('/login')} variant="outline" />
        </View>
        <View style={styles.btnWrap}>
          <Btn label="Регистрация" onPress={() => router.push('/register')} />
        </View>
      </View>
      <Subtitle>Услуги и цены</Subtitle>
      <View style={styles.grid}>
        {cats.map((c) => (
          <Card key={c.id} style={styles.half}>
            <Text style={[styles.catName, { color: colors.text }]}>{c.name}</Text>
            <Text style={{ color: colors.textSecondary }}>от {formatPrice(c.basePrice)}</Text>
          </Card>
        ))}
      </View>
      <Subtitle>Почему мы</Subtitle>
      {FEATURES.map(([t, d]) => (
        <Card key={t}>
          <Text style={[styles.catName, { color: colors.text }]}>{t}</Text>
          <Text style={{ color: colors.textSecondary }}>{d}</Text>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  btnWrap: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  half: { flexBasis: '47%', flexGrow: 1 },
  catName: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
});
