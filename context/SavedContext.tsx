import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { TERMINALS } from '@/data/terminals';
import { nearbyTerminals } from '@/lib/geo';
import type { Terminal } from '@/types';

const SAVED_KEY = 'pilafy.saved';
const CHECKINS_KEY = 'pilafy.checkins';
const CHECKIN_NAMES_KEY = 'pilafy.checkinNames';
const OFFLINE_KEY = 'pilafy.offline';

export type CheckInNameCount = { name: string; count: number };

type SavedContextValue = {
  savedIds: string[];
  savedTerminals: Terminal[];
  checkins: Record<string, number>;
  checkinNames: Record<string, CheckInNameCount[]>;
  offlineReady: boolean;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => Promise<void>;
  checkIn: (id: string, name: string) => Promise<void>;
};

const SavedContext = createContext<SavedContextValue | undefined>(undefined);

async function writeOfflinePack(ids: string[]) {
  const pack = ids
    .map((id) => TERMINALS.find((item) => item.id === id))
    .filter((item): item is Terminal => Boolean(item))
    .map((terminal) => ({
      terminal,
      nearby: nearbyTerminals(terminal, TERMINALS, 3).slice(0, 6).map((item) => item.terminal),
      savedAt: Date.now(),
    }));
  await AsyncStorage.setItem(OFFLINE_KEY, JSON.stringify(pack));
}

function bumpNameCount(list: CheckInNameCount[], name: string): CheckInNameCount[] {
  const idx = list.findIndex((item) => item.name === name);
  if (idx === -1) return [...list, { name, count: 1 }];
  return list.map((item, i) => (i === idx ? { ...item, count: item.count + 1 } : item));
}

export function SavedProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [checkins, setCheckins] = useState<Record<string, number>>({});
  const [checkinNames, setCheckinNames] = useState<Record<string, CheckInNameCount[]>>({});
  const [offlineReady, setOfflineReady] = useState(false);

  useEffect(() => {
    Promise.all([
      AsyncStorage.getItem(SAVED_KEY),
      AsyncStorage.getItem(CHECKINS_KEY),
      AsyncStorage.getItem(CHECKIN_NAMES_KEY),
      AsyncStorage.getItem(OFFLINE_KEY),
    ]).then(([saved, visits, names, offline]) => {
      if (saved) setSavedIds(JSON.parse(saved));
      if (visits) setCheckins(JSON.parse(visits));
      if (names) setCheckinNames(JSON.parse(names));
      setOfflineReady(Boolean(offline));
    });
  }, []);

  const value = useMemo<SavedContextValue>(
    () => ({
      savedIds,
      savedTerminals: savedIds
        .map((id) => TERMINALS.find((item) => item.id === id))
        .filter((item): item is Terminal => Boolean(item)),
      checkins,
      checkinNames,
      offlineReady,
      isSaved: (id) => savedIds.includes(id),
      toggleSaved: async (id) => {
        const next = savedIds.includes(id) ? savedIds.filter((item) => item !== id) : [...savedIds, id];
        setSavedIds(next);
        await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next));
        await writeOfflinePack(next);
        setOfflineReady(next.length > 0);
      },
      checkIn: async (id, name) => {
        const trimmed = name.trim() || 'Commuter';
        const nextCount = { ...checkins, [id]: (checkins[id] ?? 0) + 1 };
        const nextNames = {
          ...checkinNames,
          [id]: bumpNameCount(checkinNames[id] ?? [], trimmed),
        };
        setCheckins(nextCount);
        setCheckinNames(nextNames);
        await AsyncStorage.setItem(CHECKINS_KEY, JSON.stringify(nextCount));
        await AsyncStorage.setItem(CHECKIN_NAMES_KEY, JSON.stringify(nextNames));
      },
    }),
    [savedIds, checkins, checkinNames, offlineReady],
  );

  return <SavedContext.Provider value={value}>{children}</SavedContext.Provider>;
}

export function useSaved() {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error('useSaved must be used inside SavedProvider');
  return ctx;
}
