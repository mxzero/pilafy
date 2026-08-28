import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppScreen } from '@/components/AppScreen';
import { LocationSuggest } from '@/components/LocationSuggest';
import { PuvMap } from '@/components/PuvMap';
import { Stoplight } from '@/components/Stoplight';
import { colors, typeColor, typeLabel } from '@/constants/theme';
import { fontFamily } from '@/constants/fonts';
import { useRoutePlan } from '@/context/RouteContext';
import { useSaved } from '@/context/SavedContext';
import { TERMINALS } from '@/data/terminals';
import { fetchCommuteAnalysis, commuteDurationSeconds } from '@/lib/commuteAnalysis';
import { getCrowd } from '@/lib/crowd';
import { formatDistance, terminalsWithinKm } from '@/lib/geo';
import { insightLine } from '@/lib/insights';
import { formatDuration } from '@/lib/places';
import { useLive } from '@/context/LiveContext';
import type { GeoPoint, MapMarker } from '@/types';

function uniqueNearby(points: { origin: GeoPoint; label: string }[]) {
  const seen = new Set<string>();
  const rows: { terminal: (typeof TERMINALS)[number]; km: number; near: string }[] = [];
  points.forEach(({ origin, label }) => {
    terminalsWithinKm(origin, TERMINALS, 3).forEach((item) => {
      if (seen.has(item.terminal.id)) return;
      seen.add(item.terminal.id);
      rows.push({ ...item, near: label });
    });
  });
  return rows.sort((a, b) => a.km - b.km);
}

export default function MapScreen() {
  const router = useRouter();
  const { checkins } = useSaved();
  const { deltaFor } = useLive();
  const [mapOpen, setMapOpen] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const {
    from,
    to,
    fromQuery,
    toQuery,
    changeFromQuery,
    changeToQuery,
    chooseFrom,
    chooseTo,
    userLocation,
    travel,
    travelError,
    loadingTravel,
    getDirections,
    pickOnMap,
  } = useRoutePlan();

  const nearby = useMemo(() => {
    const points = [
      from ? { origin: from, label: 'From' } : null,
      to ? { origin: to, label: 'To' } : null,
      !from && !to && userLocation ? { origin: userLocation, label: 'Nearby' } : null,
    ].filter(Boolean) as { origin: GeoPoint; label: string }[];
    return uniqueNearby(points);
  }, [from, to, userLocation]);

  const commuteSeconds = travel ? commuteDurationSeconds(travel.durationSeconds) : 0;

  useEffect(() => {
    if (!travel || !from || !to) {
      setAnalysis(null);
      return;
    }
    let cancelled = false;
    setLoadingAnalysis(true);
    const crowdHint =
      nearby.length > 0
        ? `${nearby[0].terminal.name} nearby is ${insightLine(nearby[0].terminal.type, getCrowd(nearby[0].terminal, checkins[nearby[0].terminal.id] ?? 0, deltaFor(nearby[0].terminal.id)).score).toLowerCase()}.`
        : undefined;

    fetchCommuteAnalysis({
      from,
      to,
      travel,
      commuteMinutes: Math.round(commuteSeconds / 60),
      crowdHint,
    }).then((text) => {
      if (!cancelled) {
        setAnalysis(text);
        setLoadingAnalysis(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [travel, from, to, nearby, checkins, deltaFor, commuteSeconds]);

  const markers: MapMarker[] = nearby.map((item) => ({
    id: item.terminal.id,
    title: item.terminal.name,
    description: `${typeLabel[item.terminal.type]} · ${item.terminal.line}`,
    latitude: item.terminal.latitude,
    longitude: item.terminal.longitude,
    color: typeColor[item.terminal.type],
  }));

  return (
    <AppScreen>
      <View style={styles.routeBox}>
        <LocationSuggest label="FROM" value={fromQuery} onChangeText={changeFromQuery} onSelect={chooseFrom} />
        <LocationSuggest label="TO" value={toQuery} onChangeText={changeToQuery} onSelect={chooseTo} />
        <Pressable
          style={[styles.directions, !(from && to) && styles.directionsOff]}
          onPress={getDirections}
          disabled={!(from && to) || loadingTravel}
        >
          <Ionicons name="navigate" size={16} color={colors.black} />
          <Text style={styles.directionsText}>
            {loadingTravel ? 'Getting commute info...' : 'Get directions'}
          </Text>
        </Pressable>
        {travel ? (
          <View style={styles.travel}>
            <Text style={styles.travelTitle}>Commute info</Text>
            <Text style={styles.travelCopy}>
              {formatDistance(travel.distanceMeters / 1000)} · about {formatDuration(commuteSeconds)} by commute
            </Text>
            {loadingAnalysis ? (
              <Text style={styles.analysis}>Analyzing your route...</Text>
            ) : analysis ? (
              <Text style={styles.analysis}>{analysis}</Text>
            ) : null}
          </View>
        ) : null}
        {travelError ? <Text style={styles.error}>{travelError}</Text> : null}
        <Text style={styles.defaultNote}>Search any address or open the map below. Route stays in the app.</Text>
      </View>

      <View style={styles.nearby}>
        <Text style={styles.nearbyTitle}>Nearby terminals</Text>
        <Text style={styles.nearbyMeta}>
          {from || to || userLocation
            ? `${nearby.length} stops near your From / To`
            : 'Set From or allow location to list nearby terminals.'}
        </Text>
        <ScrollView style={styles.nearbyList} contentContainerStyle={styles.nearbyContent}>
          {nearby.map(({ terminal, km, near }) => {
            const crowd = getCrowd(terminal, checkins[terminal.id] ?? 0, deltaFor(terminal.id));
            return (
              <Pressable key={terminal.id} style={styles.nearbyRow} onPress={() => router.push(`/terminal/${terminal.id}`)}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.nearbyName}>{terminal.name}</Text>
                  <Text style={styles.nearbySub}>
                    {typeLabel[terminal.type]} · {formatDistance(km)} · {near} · {insightLine(terminal.type, crowd.score)}
                  </Text>
                </View>
                <Stoplight crowd={crowd} compact />
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View style={styles.mapSection}>
        {!mapOpen ? (
          <Pressable style={styles.viewMapBtn} onPress={() => setMapOpen(true)}>
            <Ionicons name="arrow-forward" size={18} color={colors.black} />
            <Text style={styles.viewMapText}>View Map</Text>
          </Pressable>
        ) : (
          <>
            <Pressable style={styles.hideMapBtn} onPress={() => setMapOpen(false)}>
              <Text style={styles.hideMapText}>Hide Map</Text>
            </Pressable>
            <View style={styles.mapWrap}>
              <PuvMap
                markers={markers}
                selectedId={null}
                onMarkerPress={(id) => router.push(`/terminal/${id}`)}
                onMapPress={pickOnMap}
                userLocation={userLocation}
                routeFrom={from}
                routeTo={to}
                routeCoordinates={travel?.coordinates}
              />
            </View>
          </>
        )}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  routeBox: {
    backgroundColor: colors.header,
    paddingHorizontal: 12,
    paddingBottom: 12,
    gap: 8,
  },
  directions: {
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.amber,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  directionsOff: {
    opacity: 0.55,
  },
  directionsText: {
    color: colors.black,
    fontWeight: '800',
    fontFamily,
  },
  travel: {
    backgroundColor: '#3A3A3A',
    borderRadius: 10,
    padding: 10,
  },
  travelTitle: {
    color: colors.amber,
    fontWeight: '800',
    fontSize: 12,
    fontFamily,
  },
  travelCopy: {
    color: colors.white,
    marginTop: 4,
    fontWeight: '700',
    fontFamily,
  },
  analysis: {
    color: '#E8E8E8',
    marginTop: 8,
    lineHeight: 20,
    fontSize: 13,
    fontFamily,
  },
  error: {
    color: '#F87171',
    fontSize: 12,
    fontFamily,
  },
  defaultNote: {
    color: '#D0D0D0',
    fontSize: 11,
    fontFamily,
  },
  nearby: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 10,
  },
  nearbyTitle: {
    paddingHorizontal: 14,
    fontWeight: '800',
    color: colors.black,
    fontFamily,
  },
  nearbyMeta: {
    paddingHorizontal: 14,
    color: colors.slate,
    fontSize: 12,
    marginBottom: 6,
    fontFamily,
  },
  nearbyList: {
    flex: 1,
  },
  nearbyContent: {
    paddingHorizontal: 14,
    paddingBottom: 12,
    gap: 8,
  },
  nearbyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  nearbyName: {
    fontWeight: '800',
    color: colors.black,
    fontFamily,
  },
  nearbySub: {
    color: colors.slate,
    fontSize: 12,
    marginTop: 2,
    fontFamily,
  },
  mapSection: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.white,
  },
  viewMapBtn: {
    height: 48,
    margin: 12,
    borderRadius: 10,
    backgroundColor: colors.amber,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  viewMapText: {
    color: colors.black,
    fontWeight: '800',
    fontFamily,
  },
  hideMapBtn: {
    paddingHorizontal: 14,
    paddingTop: 10,
    alignSelf: 'flex-end',
  },
  hideMapText: {
    color: colors.slate,
    fontWeight: '700',
    fontFamily,
  },
  mapWrap: {
    height: 260,
    marginHorizontal: 12,
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
  },
});
