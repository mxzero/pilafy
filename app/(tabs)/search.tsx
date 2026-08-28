import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppScreen } from '@/components/AppScreen';
import { TerminalCard } from '@/components/TerminalCard';
import { SEARCH_FILTERS, colors } from '@/constants/theme';
import { useRoutePlan } from '@/context/RouteContext';
import { useSaved } from '@/context/SavedContext';
import { TERMINALS } from '@/data/terminals';
import { formatDistance, terminalsWithinKm } from '@/lib/geo';
import type { Terminal, TerminalType } from '@/types';

export default function SearchScreen() {
  const router = useRouter();
  const { isSaved, toggleSaved, checkins } = useSaved();
  const { from, to, fromQuery, toQuery } = useRoutePlan();
  const [query, setQuery] = useState('');
  const [type, setType] = useState<'all' | TerminalType>('all');

  const related = useMemo(() => {
    const rows = new Map<string, { terminal: Terminal; extra: string }>();
    const add = (origin: { latitude: number; longitude: number } | null, label: string) => {
      if (!origin) return;
      terminalsWithinKm(origin, TERMINALS, 3).forEach(({ terminal, km }) => {
        const current = rows.get(terminal.id);
        const extra = `${label} · ${formatDistance(km)}`;
        if (!current || extra.localeCompare(current.extra) < 0) {
          rows.set(terminal.id, { terminal, extra });
        }
      });
    };
    add(from, 'Near From');
    add(to, 'Near To');
    return [...rows.values()];
  }, [from, to]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return related.filter(({ terminal }) => {
      const typeOk = type === 'all' || terminal.type === type;
      if (!typeOk) return false;
      if (!q) return true;
      return [terminal.name, terminal.line, terminal.city, terminal.address, terminal.type].join(' ').toLowerCase().includes(q);
    });
  }, [related, query, type]);

  const routeLabel = [from?.name ?? fromQuery, to?.name ?? toQuery].filter(Boolean).join(' → ');

  return (
    <AppScreen>
      <View style={styles.header}>
        <Text style={styles.kicker}>Related to your route</Text>
        <Text style={styles.route}>{routeLabel || 'Set From and To on the Map tab'}</Text>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Filter related terminals..."
          placeholderTextColor={colors.slate}
          style={styles.input}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {SEARCH_FILTERS.map((item) => {
            const on = type === item.id;
            return (
              <Pressable key={item.id} onPress={() => setType(item.id)} style={[styles.chip, on && styles.chipOn]}>
                <Text style={[styles.chipText, on && styles.chipTextOn]}>{item.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
        <Text style={styles.count}>{results.length} related terminals</Text>
      </View>
      <FlatList
        data={results}
        keyExtractor={(item) => item.terminal.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {from || to
              ? 'No related terminals match that filter.'
              : 'Key in From and To on the Map tab to load related terminals here.'}
          </Text>
        }
        renderItem={({ item }) => (
          <TerminalCard
            terminal={item.terminal}
            checkins={checkins[item.terminal.id] ?? 0}
            saved={isSaved(item.terminal.id)}
            extra={item.extra}
            onPress={() => router.push(`/terminal/${item.terminal.id}`)}
            onToggleSave={() => toggleSaved(item.terminal.id)}
          />
        )}
      />
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  kicker: {
    color: colors.slate,
    fontWeight: '800',
    fontSize: 12,
    textTransform: 'uppercase',
  },
  route: {
    marginTop: 4,
    marginBottom: 10,
    fontWeight: '800',
    color: colors.black,
    fontSize: 16,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 14,
    height: 48,
    fontSize: 16,
    color: colors.black,
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
    paddingRight: 8,
  },
  chip: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipOn: {
    backgroundColor: colors.amber,
    borderColor: colors.amber,
  },
  chipText: {
    fontWeight: '700',
    color: colors.black,
  },
  chipTextOn: {
    color: colors.black,
  },
  count: {
    marginTop: 10,
    color: colors.slate,
    fontWeight: '600',
  },
  list: {
    padding: 16,
    paddingTop: 4,
    gap: 12,
  },
  empty: {
    color: colors.slate,
    padding: 12,
    lineHeight: 20,
  },
});
