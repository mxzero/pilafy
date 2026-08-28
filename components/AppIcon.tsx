import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { colors } from '@/constants/theme';

export function AppIcon({ size = 42, style }: { size?: number; style?: ViewStyle }) {
  const box = size * 1.7;
  return (
    <View style={[styles.mark, { width: box, height: box, borderRadius: box * 0.28 }, style]}>
      <Ionicons name="arrow-forward" size={size} color={colors.amber} />
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    backgroundColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.amber,
  },
});
