import { Redirect, Stack } from 'expo-router';
import { useAuth } from '@/src/context/AuthContext';
import { Loader } from '@/src/components/ui';

export default function AppLayout() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return <Loader />;
  if (!isAuthenticated) return <Redirect href="/login" />;
  return <Stack screenOptions={{ headerShown: false }}><Stack.Screen name="(tabs)" /></Stack>;
}
