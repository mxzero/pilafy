import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { AppIcon } from '@/components/AppIcon';
import { colors } from '@/constants/theme';
import { fontFamily } from '@/constants/fonts';
import { useAuth } from '@/context/AuthContext';

export function AppHeader() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] ?? 'commuter';

  return (
    <View style={styles.bar}>
      <View style={styles.brandRow}>
        <AppIcon size={16} style={styles.icon} />
        <Text style={styles.brand}>pilafy</Text>
      </View>
      <Text style={styles.welcome} numberOfLines={1}>
        Welcome back, {firstName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.header,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  icon: {
    borderWidth: 1,
  },
  brand: {
    color: colors.amber,
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1.4,
    fontFamily,
  },
  welcome: {
    flex: 1,
    textAlign: 'right',
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
    fontFamily,
  },
});
