import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';

import { AppScreen } from '@/components/AppScreen';
import { PuvMap } from '@/components/PuvMap';
import { Stoplight } from '@/components/Stoplight';
import { TerminalCard } from '@/components/TerminalCard';
import { colors, nightColors, typeLabel } from '@/constants/theme';
import { fontFamily } from '@/constants/fonts';
import { useAuth } from '@/context/AuthContext';
import { useLive } from '@/context/LiveContext';
import { useRoutePlan } from '@/context/RouteContext';
import { useSaved } from '@/context/SavedContext';
import { useSettings } from '@/context/SettingsContext';
import { getTerminal, TERMINALS } from '@/data/terminals';
import { getCrowd } from '@/lib/crowd';
import { formatDistance, nearbyTerminals } from '@/lib/geo';
import { fareInfo, safetyInfo, waitInfo } from '@/lib/insights';
import { smartSwitch } from '@/lib/smartSwitch';
import type { CrowdReportKind } from '@/types';

const REPORTS: { kind: CrowdReportKind; label: string }[] = [
  { kind: 'moving_fast', label: 'Line moving fast' },
  { kind: 'no_vehicles', label: 'No vehicles' },
  { kind: 'heavy_queue', label: 'Heavy queue' },
];

export default function TerminalDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { nightMode } = useSettings();
  const palette = nightMode ? nightColors : colors;
  const { isSaved, toggleSaved, checkIn, checkins, checkinNames } = useSaved();
  const { deltaFor, extras, report, vote, stateFor, lastAction } = useLive();
  const { userLocation } = useRoutePlan();
  const [selectedNearbyId, setSelectedNearbyId] = useState<string | null>(null);
  const [showDirections, setShowDirections] = useState(false);
  const terminal = getTerminal(id);

  if (!terminal) {
    return (
      <AppScreen>
        <View style={styles.missing}>
          <Text style={{ color: palette.text, fontFamily }}>Terminal not found.</Text>
        </View>
      </AppScreen>
    );
  }

  const crowd = getCrowd(terminal, checkins[terminal.id] ?? 0, deltaFor(terminal.id));
  const wait = waitInfo(terminal.type, crowd.score);
  const fare = fareInfo(terminal.type);
  const safety = safetyInfo(terminal, crowd.score);
  const live = stateFor(terminal.id);
  const nearby = nearbyTerminals(terminal, TERMINALS, 2.5).slice(0, 5);
  const recs = smartSwitch([terminal], TERMINALS, checkins, extras);
  const showSwitch = crowd.score >= 70 || wait.minutes >= 12;
  const totalCheckins = checkins[terminal.id] ?? 0;
  const namedCheckins = checkinNames[terminal.id] ?? [];
  const selectedNearby = nearby.find((item) => item.terminal.id === selectedNearbyId)?.terminal;

  const shareTrip = async () => {
    await Share.share({
      message: `I'm commuting via ${terminal.name} (${typeLabel[terminal.type]}). Wait ~${wait.minutes} min, fare ${fare.label}. Track me on pilafy: https://maps.google.com/?q=${terminal.latitude},${terminal.longitude}`,
    });
  };

  return (
    <AppScreen>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>Back</Text>
        </Pressable>
        <Text style={styles.kicker}>{typeLabel[terminal.type]} · {terminal.line}</Text>
        <Text style={[styles.title, { color: palette.text }]}>{terminal.name}</Text>
        <Text style={[styles.meta, { color: palette.muted }]}>{terminal.address}, {terminal.city}</Text>

        <View style={[styles.stats, { backgroundColor: palette.card, borderColor: palette.line }]}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>~{wait.minutes} min</Text>
            <Text style={[styles.statLabel, { color: palette.muted }]}>est. wait</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{wait.vehicles}</Text>
            <Text style={[styles.statLabel, { color: palette.muted }]}>{wait.vehicleLabel}</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{fare.label}</Text>
            <Text style={[styles.statLabel, { color: palette.muted }]}>approx fare</Text>
          </View>
        </View>

        <View style={[styles.crowdBox, { backgroundColor: palette.card, borderColor: palette.line }]}>
          <Stoplight crowd={crowd} />
          <Text style={[styles.crowdDetail, { color: palette.muted }]}>{crowd.detail}</Text>
        </View>

        <View style={[styles.crowdBox, { backgroundColor: palette.card, borderColor: palette.line }]}>
          <Text style={[styles.blockTitle, { color: palette.text }]}>
            {safety.night ? 'Night safety' : 'Safety'} · {'★'.repeat(safety.rating)}{'☆'.repeat(5 - safety.rating)}
          </Text>
          <Text style={[styles.crowdDetail, { color: palette.muted }]}>
            {safety.label}
            {safety.night ? ` · Night heatmap: ${safety.heatmap}` : ''}
          </Text>
        </View>

        {showSwitch && recs.length > 0 ? (
          <View style={styles.switchBox}>
            <Text style={styles.switchTitle}>Smart switch</Text>
            <Text style={styles.switchCopy}>{recs[0].reason}. Fare {recs[0].toFare} vs {recs[0].fromFare}.</Text>
            <TerminalCard
              terminal={recs[0].to}
              checkins={checkins[recs[0].to.id] ?? 0}
              saved={isSaved(recs[0].to.id)}
              extra={`${formatDistance(recs[0].km)} away`}
              onPress={() => router.push(`/terminal/${recs[0].to.id}`)}
              onToggleSave={() => toggleSaved(recs[0].to.id)}
            />
          </View>
        ) : null}

        <View style={[styles.crowdBox, { backgroundColor: palette.card, borderColor: palette.line }]}>
          <Text style={[styles.blockTitle, { color: palette.text }]}>Live check-in</Text>
          <Text style={[styles.crowdDetail, { color: palette.muted }]}>Help others with a quick report or vote.</Text>
          {lastAction ? <Text style={styles.feedback}>{lastAction}</Text> : null}
          <View style={styles.chips}>
            {REPORTS.map((item) => (
              <Pressable key={item.kind} style={styles.chip} onPress={() => report(terminal.id, item.kind)}>
                <Text style={styles.chipText}>{item.label}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.voteRow}>
            <Pressable style={styles.vote} onPress={() => vote(terminal.id, 'up')}>
              <Text style={styles.voteText}>Crowd looks lower ({live.upVotes})</Text>
            </Pressable>
            <Pressable style={styles.vote} onPress={() => vote(terminal.id, 'down')}>
              <Text style={styles.voteText}>Crowd looks higher ({live.downVotes})</Text>
            </Pressable>
          </View>
          {totalCheckins > 10 ? (
            <View style={styles.checkinList}>
              <Text style={[styles.blockTitle, { color: palette.text, fontSize: 14 }]}>Recent check-ins</Text>
              {namedCheckins.map((entry) => (
                <Text key={entry.name} style={[styles.checkinRow, { color: palette.muted }]}>
                  {entry.name} · {entry.count} check-in{entry.count === 1 ? '' : 's'}
                </Text>
              ))}
            </View>
          ) : null}
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.primary} onPress={() => toggleSaved(terminal.id)}>
            <Text style={styles.primaryText}>{isSaved(terminal.id) ? 'Remove from My Commute' : 'Save to My Commute'}</Text>
          </Pressable>
          <Pressable
            style={[styles.ghost, { backgroundColor: palette.primarySoft }]}
            onPress={() => checkIn(terminal.id, user?.name ?? 'Commuter')}
          >
            <Text style={styles.ghostText}>I'm here ({totalCheckins})</Text>
          </Pressable>
          <Pressable style={[styles.ghost, { backgroundColor: palette.primarySoft }]} onPress={shareTrip}>
            <Text style={styles.ghostText}>Share my trip</Text>
          </Pressable>
        </View>

        <View style={styles.block}>
          <Text style={[styles.blockTitle, { color: palette.text }]}>Nearby terminals</Text>
          {nearby.map(({ terminal: item, km }) => {
            const selected = selectedNearbyId === item.id;
            return (
              <View key={item.id}>
                <Pressable
                  style={[styles.nearbyRow, selected && styles.nearbyRowSelected, { borderColor: palette.line }]}
                  onPress={() => {
                    setSelectedNearbyId(item.id);
                    setShowDirections(false);
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.nearbyName, { color: palette.text }]}>{item.name}</Text>
                    <Text style={[styles.nearbyMeta, { color: palette.muted }]}>
                      {typeLabel[item.type]} · {formatDistance(km)}
                    </Text>
                  </View>
                </Pressable>
                {selected ? (
                  <Pressable style={styles.directionBtn} onPress={() => setShowDirections(true)}>
                    <Text style={styles.directionBtnText}>Get direction</Text>
                  </Pressable>
                ) : null}
              </View>
            );
          })}
        </View>

        {showDirections && selectedNearby && userLocation ? (
          <View style={styles.mapBlock}>
            <Text style={[styles.blockTitle, { color: palette.text }]}>Your location → {selectedNearby.name}</Text>
            <View style={styles.mapWrap}>
              <PuvMap
                markers={[
                  {
                    id: selectedNearby.id,
                    title: selectedNearby.name,
                    description: typeLabel[selectedNearby.type],
                    latitude: selectedNearby.latitude,
                    longitude: selectedNearby.longitude,
                    color: colors.amber,
                  },
                ]}
                selectedId={selectedNearby.id}
                onMarkerPress={() => {}}
                userLocation={userLocation}
                routeFrom={userLocation}
                routeTo={selectedNearby}
              />
            </View>
          </View>
        ) : showDirections && selectedNearby && !userLocation ? (
          <Text style={styles.mapHint}>Allow location access to show directions from where you are.</Text>
        ) : null}
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    gap: 12,
  },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  back: {
    color: colors.slate,
    fontWeight: '800',
    marginBottom: 4,
    fontFamily,
  },
  kicker: {
    color: colors.amber,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontFamily,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: colors.text,
    fontFamily,
  },
  meta: {
    color: colors.muted,
    fontFamily,
  },
  stats: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 12,
  },
  stat: {
    flex: 1,
  },
  statValue: {
    fontWeight: '900',
    fontSize: 16,
    color: colors.amber,
    fontFamily,
  },
  statLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: '700',
    fontFamily,
  },
  crowdBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.line,
    gap: 10,
  },
  crowdDetail: {
    color: colors.muted,
    lineHeight: 20,
    fontFamily,
  },
  feedback: {
    color: colors.amber,
    fontWeight: '700',
    fontSize: 12,
    fontFamily,
  },
  switchBox: {
    backgroundColor: colors.primarySoft,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  switchTitle: {
    fontWeight: '900',
    color: colors.black,
    fontFamily,
  },
  switchCopy: {
    color: colors.black,
    lineHeight: 20,
    fontFamily,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: colors.amber,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  chipText: {
    fontWeight: '800',
    fontSize: 12,
    color: colors.black,
    fontFamily,
  },
  voteRow: {
    gap: 8,
  },
  vote: {
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 10,
    padding: 10,
  },
  voteText: {
    fontWeight: '700',
    fontSize: 12,
    color: colors.slate,
    fontFamily,
  },
  checkinList: {
    marginTop: 4,
    gap: 4,
  },
  checkinRow: {
    fontSize: 12,
    fontFamily,
  },
  actions: {
    gap: 10,
  },
  primary: {
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    color: colors.black,
    fontWeight: '800',
    fontFamily,
  },
  ghost: {
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostText: {
    color: colors.black,
    fontWeight: '800',
    fontFamily,
  },
  block: {
    gap: 10,
    marginTop: 8,
  },
  blockTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.text,
    fontFamily,
  },
  nearbyRow: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: colors.white,
  },
  nearbyRowSelected: {
    borderColor: colors.amber,
    borderWidth: 2,
  },
  nearbyName: {
    fontWeight: '800',
    fontFamily,
  },
  nearbyMeta: {
    marginTop: 3,
    fontSize: 12,
    fontFamily,
  },
  directionBtn: {
    marginTop: 8,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  directionBtnText: {
    color: colors.black,
    fontWeight: '800',
    fontFamily,
  },
  mapBlock: {
    gap: 8,
  },
  mapWrap: {
    height: 240,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapHint: {
    color: colors.slate,
    fontSize: 13,
    fontFamily,
  },
});
