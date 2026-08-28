import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppScreen } from '@/components/AppScreen';
import { Stoplight } from '@/components/Stoplight';
import { TerminalCard } from '@/components/TerminalCard';
import { colors, nightColors, typeLabel } from '@/constants/theme';
import { fontFamily } from '@/constants/fonts';
import { useLive } from '@/context/LiveContext';
import { useSaved } from '@/context/SavedContext';
import { useSettings } from '@/context/SettingsContext';
import { TERMINALS } from '@/data/terminals';
import { getCrowd } from '@/lib/crowd';
import { formatDistance } from '@/lib/geo';
import { incidentsFor } from '@/lib/incidents';
import { smartSwitch } from '@/lib/smartSwitch';

export default function SavedScreen() {
  const router = useRouter();
  const { nightMode, commuteAlerts } = useSettings();
  const palette = nightMode ? nightColors : colors;
  const { savedTerminals, isSaved, toggleSaved, checkins, offlineReady } = useSaved();
  const { extras, deltaFor } = useLive();
  const recs = smartSwitch(savedTerminals, TERMINALS, checkins, extras);
  const incidents = commuteAlerts ? incidentsFor(savedTerminals) : [];

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.kicker}>My Commute</Text>
        <Text style={[styles.title, { color: palette.text }]}>Saved stations</Text>
        <Text style={[styles.copy, { color: palette.muted }]}>
          All saved terminals with live traffic status. Green is light, amber is moderate, red is heavy.
        </Text>

        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: palette.primarySoft }]}>
            <Text style={styles.badgeText}>{offlineReady ? 'Offline pack ready' : 'Save a stop for offline'}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: palette.primarySoft }]}>
            <Text style={styles.badgeText}>{savedTerminals.length} saved</Text>
          </View>
        </View>

        {incidents.length > 0 ? (
          <View style={styles.alertBox}>
            <Text style={styles.alertTitle}>Live alerts</Text>
            {incidents.map((item) => (
              <Pressable key={item.id} onPress={() => router.push(`/terminal/${item.terminalId}`)}>
                <Text style={styles.alertItem}>
                  {item.title} · {item.terminalName}. {item.detail}
                </Text>
              </Pressable>
            ))}
          </View>
        ) : null}

        {savedTerminals.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: palette.card, borderColor: palette.line }]}>
            <Text style={[styles.emptyTitle, { color: palette.text }]}>No terminals saved yet</Text>
            <Text style={[styles.emptyCopy, { color: palette.muted }]}>Search or open Map, then save stops to My Commute.</Text>
          </View>
        ) : (
          <View style={styles.stack}>
            {savedTerminals.map((item) => {
              const crowd = getCrowd(item, checkins[item.id] ?? 0, deltaFor(item.id));
              return (
                <Pressable
                  key={item.id}
                  style={[styles.stationRow, { backgroundColor: palette.card, borderColor: palette.line }]}
                  onPress={() => router.push(`/terminal/${item.id}`)}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.stationName, { color: palette.text }]}>{item.name}</Text>
                    <Text style={[styles.stationMeta, { color: palette.muted }]}>
                      {typeLabel[item.type]} · {item.line} · {item.city}
                    </Text>
                    <Text style={[styles.trafficLabel, { color: palette.muted }]}>
                      Traffic: {crowd.label} — {crowd.detail}
                    </Text>
                  </View>
                  <View style={styles.stationActions}>
                    <Stoplight crowd={crowd} />
                    <Pressable
                      style={[styles.saveBtn, { backgroundColor: palette.primarySoft }]}
                      onPress={(e) => {
                        e.stopPropagation?.();
                        toggleSaved(item.id);
                      }}
                    >
                      <Ionicons name="bookmark" size={16} color={colors.primary} />
                    </Pressable>
                  </View>
                </Pressable>
              );
            })}
          </View>
        )}

        {recs.length > 0 ? (
          <View style={styles.recs}>
            <Text style={[styles.recTitle, { color: palette.text }]}>Smart switch</Text>
            <Text style={[styles.recCopy, { color: palette.muted }]}>
              A saved stop is busy. These nearby PUV options look faster or cheaper.
            </Text>
            {recs.map((item) => (
              <View key={`${item.from.id}-${item.to.id}`} style={styles.recCard}>
                <Text style={styles.recFrom}>{item.reason}</Text>
                <TerminalCard
                  terminal={item.to}
                  checkins={checkins[item.to.id] ?? 0}
                  saved={isSaved(item.to.id)}
                  extra={`${formatDistance(item.km)} · ${item.toFare} vs ${item.fromFare}`}
                  onPress={() => router.push(`/terminal/${item.to.id}`)}
                  onToggleSave={() => toggleSaved(item.to.id)}
                />
              </View>
            ))}
          </View>
        ) : null}

        <Pressable style={styles.search} onPress={() => router.push('/(tabs)/search')}>
          <Text style={styles.searchText}>Find more terminals</Text>
        </Pressable>
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  kicker: {
    color: colors.primary,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontSize: 12,
    fontFamily,
  },
  title: {
    marginTop: 4,
    fontSize: 28,
    fontWeight: '900',
    color: colors.text,
    fontFamily,
  },
  copy: {
    marginTop: 8,
    color: colors.muted,
    lineHeight: 20,
    marginBottom: 12,
    fontFamily,
  },
  badges: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
    flexWrap: 'wrap',
  },
  badge: {
    backgroundColor: colors.primarySoft,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  badgeText: {
    fontWeight: '800',
    fontSize: 12,
    color: colors.black,
    fontFamily,
  },
  alertBox: {
    backgroundColor: '#3A1010',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    gap: 8,
  },
  alertTitle: {
    color: colors.amber,
    fontWeight: '900',
    fontFamily,
  },
  alertItem: {
    color: '#FECACA',
    lineHeight: 20,
    fontFamily,
  },
  empty: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.line,
  },
  emptyTitle: {
    fontWeight: '800',
    fontSize: 16,
    color: colors.text,
    fontFamily,
  },
  emptyCopy: {
    marginTop: 6,
    color: colors.muted,
    fontFamily,
  },
  stack: {
    gap: 12,
  },
  stationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
  },
  stationName: {
    fontWeight: '800',
    fontSize: 17,
    fontFamily,
  },
  stationMeta: {
    marginTop: 3,
    fontSize: 12,
    fontFamily,
  },
  trafficLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '700',
    fontFamily,
  },
  stationActions: {
    alignItems: 'center',
    gap: 10,
  },
  saveBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recs: {
    marginTop: 28,
    gap: 12,
  },
  recTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    fontFamily,
  },
  recCopy: {
    color: colors.muted,
    marginBottom: 4,
    fontFamily,
  },
  recCard: {
    gap: 8,
  },
  recFrom: {
    color: colors.accentDark,
    fontWeight: '700',
    fontFamily,
  },
  search: {
    marginTop: 24,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchText: {
    color: colors.black,
    fontWeight: '800',
    fontFamily,
  },
});
