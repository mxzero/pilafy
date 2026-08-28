import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import type { CrowdReportKind, TerminalLiveState } from '@/types';

const KEY = 'pilafy.live';

const EMPTY: TerminalLiveState = {
  movingFast: 0,
  noVehicles: 0,
  heavyQueue: 0,
  upVotes: 0,
  downVotes: 0,
};

type LiveContextValue = {
  stateFor: (id: string) => TerminalLiveState;
  deltaFor: (id: string) => number;
  extras: Record<string, number>;
  report: (id: string, kind: CrowdReportKind) => Promise<void>;
  vote: (id: string, direction: 'up' | 'down') => Promise<void>;
  lastAction: string | null;
};

const LiveContext = createContext<LiveContextValue | undefined>(undefined);

function delta(state: TerminalLiveState) {
  return state.movingFast * -18 + state.noVehicles * 28 + state.heavyQueue * 22 + (state.downVotes - state.upVotes) * 8;
}

export function LiveProvider({ children }: { children: ReactNode }) {
  const [byId, setById] = useState<Record<string, TerminalLiveState>>({});
  const [lastAction, setLastAction] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => {
      if (raw) setById(JSON.parse(raw));
    });
  }, []);

  const persist = async (next: Record<string, TerminalLiveState>) => {
    setById(next);
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  };

  const value = useMemo<LiveContextValue>(
    () => ({
      stateFor: (id) => byId[id] ?? EMPTY,
      deltaFor: (id) => delta(byId[id] ?? EMPTY),
      extras: Object.fromEntries(Object.entries(byId).map(([id, state]) => [id, delta(state)])),
      lastAction,
      report: async (id, kind) => {
        setById((prev) => {
          const current = { ...(prev[id] ?? EMPTY) };
          if (kind === 'moving_fast') current.movingFast += 1;
          if (kind === 'no_vehicles') current.noVehicles += 1;
          if (kind === 'heavy_queue') current.heavyQueue += 1;
          const next = { ...prev, [id]: current };
          void AsyncStorage.setItem(KEY, JSON.stringify(next));
          return next;
        });
        setLastAction(`Report saved for ${kind.replace('_', ' ')}`);
      },
      vote: async (id, direction) => {
        setById((prev) => {
          const current = { ...(prev[id] ?? EMPTY) };
          if (direction === 'up') current.upVotes += 1;
          else current.downVotes += 1;
          const next = { ...prev, [id]: current };
          void AsyncStorage.setItem(KEY, JSON.stringify(next));
          return next;
        });
        setLastAction(direction === 'up' ? 'Vote saved: crowd looks lower' : 'Vote saved: crowd looks higher');
      },
    }),
    [byId, lastAction],
  );

  return <LiveContext.Provider value={value}>{children}</LiveContext.Provider>;
}

export function useLive() {
  const ctx = useContext(LiveContext);
  if (!ctx) throw new Error('useLive must be used inside LiveProvider');
  return ctx;
}
