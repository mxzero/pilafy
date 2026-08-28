import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Stoplight } from '@/components/Stoplight';
import { colors, nightColors, typeColor, typeLabel } from '@/constants/theme';
import { useLive } from '@/context/LiveContext';
import { useSettings } from '@/context/SettingsContext';
import { getCrowd } from '@/lib/crowd';
import { insightLine } from '@/lib/insights';
import type { Terminal } from '@/types';

export function TerminalCard({
  terminal,
  checkins = 0,
  saved = false,
  onPress,
  onToggleSave,
  extra,
}: {
  terminal: Terminal;
  checkins?: number;
  saved?: boolean;
  onPress?: () => void;
  onToggleSave?: () => void;
  extra?: string;
}) {
  const { nightMode } = useSettings();
  const { deltaFor } = useLive();
  const palette = nightMode ? nightColors : colors;
  const crowd = getCrowd(terminal, checkins, deltaFor(terminal.id));
  const tint = typeColor[terminal.type];

  return (
    <Pressable onPress={onPress} style={[styles.card, { backgroundColor: palette.card, borderColor: palette.line }]}>
      <View style={[styles.rail, { backgroundColor: tint }]} />
      <View style={styles.body}>
        <View style={styles.top}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: palette.text }]}>{terminal.name}</Text>
            <Text style={[styles.meta, { color: palette.muted }]}>
              {typeLabel[terminal.type]} · {terminal.line} · {terminal.city}
            </Text>
            <Text style={[styles.extra, { color: palette.muted }]}>{insightLine(terminal.type, crowd.score)}</Text>
            {extra ? <Text style={[styles.extra, { color: palette.muted }]}>{extra}</Text> : null}
          </View>
          <Stoplight crowd={crowd} />
        </View>
        {onToggleSave ? (
          <Pressable onPress={onToggleSave} style={[styles.save, { backgroundColor: palette.primarySoft }]}>
            <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={16} color={colors.primary} />
            <Text style={styles.saveText}>{saved ? 'Saved to My Commute' : 'Save to My Commute'}</Text>
          </Pressable>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: 'hidden',
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.line,
  },
  rail: {
    width: 6,
  },
  body: {
    flex: 1,
    padding: 14,
  },
  top: {
    flexDirection: 'row',
    gap: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.text,
  },
  meta: {
    marginTop: 3,
    color: colors.muted,
    fontSize: 12,
  },
  extra: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '700',
  },
  save: {
    marginTop: 10,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  saveText: {
    color: colors.black,
    fontWeight: '700',
    fontSize: 12,
  },
});
