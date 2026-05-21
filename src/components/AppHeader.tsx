import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useTheme } from '@/src/context/ThemeContext';

type IconName = React.ComponentProps<typeof FontAwesome>['name'];

export function HeaderIcon({
  name,
  onPress,
  accessibilityLabel,
}: {
  name: IconName;
  onPress: () => void;
  accessibilityLabel: string;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={styles.iconBtn}
    >
      <FontAwesome name={name} size={22} color={colors.text} />
    </Pressable>
  );
}

export function AppHeader({
  title,
  onMenuPress,
  right,
}: {
  title: string;
  onMenuPress?: () => void;
  right?: React.ReactNode;
}) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      {onMenuPress ? (
        <HeaderIcon name="bars" onPress={onMenuPress} accessibilityLabel="Меню" />
      ) : (
        <View style={styles.iconPlaceholder} />
      )}
      <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
        {title}
      </Text>
      <View style={styles.right}>{right ?? <View style={styles.iconPlaceholder} />}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minWidth: 44,
    justifyContent: 'flex-end',
  },
  iconBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  iconPlaceholder: {
    width: 44,
    height: 44,
  },
});
