import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import type { CrowdInfo } from '@/types';

function lampColor(crowd: CrowdInfo) {
  if (crowd.level === 'heavy') return colors.heavy;
  if (crowd.level === 'moderate') return colors.amber;
  return colors.light;
}

export function Stoplight({ crowd, compact = false }: { crowd: CrowdInfo; compact?: boolean }) {
  return (
    <View style={[styles.row, compact && styles.compact]}>
      <View style={[styles.lamp, { backgroundColor: lampColor(crowd) }]} />
      {!compact && (
        <View>
          <Text style={styles.label}>{crowd.label}</Text>
          <Text style={styles.score}>{crowd.score} volume</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  compact: {
    gap: 0,
  },
  lamp: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: colors.black,
  },
  label: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.text,
  },
  score: {
    fontSize: 12,
    color: colors.muted,
  },
});
