import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  ActivityIndicator,
  TextInput,
  type ViewStyle,
  type StyleProp,
  type ScrollViewProps,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/src/context/ThemeContext';

export function Screen({
  children,
  scroll,
  refreshControl,
}: {
  children: React.ReactNode;
  scroll?: boolean;
  refreshControl?: ScrollViewProps['refreshControl'];
}) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const pad = {
    paddingTop: insets.top + 12,
    paddingBottom: insets.bottom + 16,
    paddingHorizontal: 16,
  };
  if (scroll) {
    return (
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.bg }}
        contentContainerStyle={[styles.scroll, pad]}
        refreshControl={refreshControl}
      >
        {children}
      </ScrollView>
    );
  }
  return (
    <View style={[styles.screenInner, { flex: 1, backgroundColor: colors.bg }, pad]}>
      {children}
    </View>
  );
}

export function Card({
  children,
  onPress,
  style,
}: {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  const inner = (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }, style]}>
      {children}
    </View>
  );
  if (onPress) return <Pressable onPress={onPress}>{inner}</Pressable>;
  return inner;
}

export function Title({ children }: { children: string }) {
  const { colors } = useTheme();
  return <Text style={[styles.title, { color: colors.text }]}>{children}</Text>;
}

export function Subtitle({ children }: { children: string }) {
  const { colors } = useTheme();
  return <Text style={[styles.sub, { color: colors.textSecondary }]}>{children}</Text>;
}

export function Btn({
  label,
  onPress,
  variant = 'primary',
  small,
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  small?: boolean;
}) {
  const { colors } = useTheme();
  const bg =
    variant === 'primary' ? colors.accent : variant === 'outline' ? 'transparent' : 'transparent';
  const fg = variant === 'primary' ? colors.card : colors.text;
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.btn,
        small && styles.btnSm,
        { backgroundColor: bg, borderColor: colors.border },
        variant === 'outline' && styles.btnOutline,
      ]}
    >
      <Text style={[styles.btnText, { color: fg }, small && styles.btnTextSm]}>{label}</Text>
    </Pressable>
  );
}

export function Input({
  value,
  onChangeText,
  placeholder,
  secure,
}: {
  value: string;
  onChangeText: (t: string) => void;
  placeholder: string;
  secure?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={colors.textSecondary}
      secureTextEntry={secure}
      style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.card }]}
    />
  );
}

export function StatRow({
  items,
  onPressKey,
  activeKey,
}: {
  items: { label: string; value: string; key?: string }[];
  onPressKey?: (key: string) => void;
  activeKey?: string | null;
}) {
  const { colors } = useTheme();
  return (
    <View style={styles.statRow}>
      {items.map((it) => (
        <Card
          key={it.key ?? it.label}
          onPress={it.key && onPressKey ? () => onPressKey(it.key!) : undefined}
          style={[
            styles.statCell,
            it.key === activeKey && { backgroundColor: colors.border },
          ]}
        >
          <Text style={[styles.statVal, { color: colors.text }]}>{it.value}</Text>
          <Text style={[styles.statLbl, { color: colors.textSecondary }]}>{it.label}</Text>
        </Card>
      ))}
    </View>
  );
}

export function Loader() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.loader, { backgroundColor: colors.bg, paddingTop: insets.top }]}>
      <ActivityIndicator color={colors.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  screenInner: { flex: 1 },
  scroll: { flexGrow: 1 },
  card: { borderRadius: 12, padding: 14, borderWidth: 1, marginBottom: 10 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  sub: { fontSize: 14, marginBottom: 12 },
  btn: { paddingVertical: 14, paddingHorizontal: 16, borderRadius: 10, alignItems: 'center', marginVertical: 4 },
  btnSm: { paddingVertical: 8 },
  btnOutline: { borderWidth: 1 },
  btnText: { fontSize: 16, fontWeight: '600' },
  btnTextSm: { fontSize: 13 },
  input: { borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 10, fontSize: 16 },
  statRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  statCell: { flex: 1, alignItems: 'center', marginBottom: 0 },
  statVal: { fontSize: 20, fontWeight: '700' },
  statLbl: { fontSize: 11, textAlign: 'center' },
  loader: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 },
});
