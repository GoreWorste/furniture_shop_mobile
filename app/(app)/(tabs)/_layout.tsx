import { Tabs } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '@/src/context/AuthContext';
import { useTheme } from '@/src/context/ThemeContext';
import { showAuthMenu } from '@/src/utils/appMenu';

function TabIcon({ name, color }: { name: React.ComponentProps<typeof FontAwesome>['name']; color: string }) {
  return <FontAwesome size={22} name={name} color={color} />;
}

export default function TabsLayout() {
  const { user, logout } = useAuth();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const role = user?.role;

  const menu = () => (
    <Pressable
      onPress={() => showAuthMenu(role, logout)}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel="Меню"
      style={{ marginLeft: 8, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}
    >
      <FontAwesome name="bars" size={24} color={colors.text} />
    </Pressable>
  );

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          paddingBottom: Math.max(insets.bottom, 10),
          paddingTop: 6,
          minHeight: 58 + insets.bottom,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600', marginBottom: 2 },
        headerStyle: { backgroundColor: colors.card },
        headerTintColor: colors.text,
        headerLeft: menu,
      }}
    >
      <Tabs.Screen name="dashboard" options={{ title: 'Дашборд', href: role === 'ADMIN' ? undefined : null, tabBarIcon: ({ color }) => <TabIcon name="dashboard" color={color} /> }} />
      <Tabs.Screen name="orders" options={{ title: 'Заказы', href: role === 'ADMIN' || role === 'MASTER' ? undefined : null, tabBarIcon: ({ color }) => <TabIcon name="list" color={color} /> }} />
      <Tabs.Screen name="clients" options={{ title: 'Люди', href: role === 'ADMIN' ? undefined : null, tabBarIcon: ({ color }) => <TabIcon name="users" color={color} /> }} />
      <Tabs.Screen name="warehouse" options={{ title: 'Склад', href: role === 'ADMIN' || role === 'MASTER' ? undefined : null, tabBarIcon: ({ color }) => <TabIcon name="archive" color={color} /> }} />
      <Tabs.Screen name="my-orders" options={{ title: 'Заказы', href: role === 'CLIENT' ? undefined : null, tabBarIcon: ({ color }) => <TabIcon name="shopping-cart" color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Профиль', href: role === 'CLIENT' ? undefined : null, tabBarIcon: ({ color }) => <TabIcon name="user" color={color} /> }} />
    </Tabs>
  );
}
