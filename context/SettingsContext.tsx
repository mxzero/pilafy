import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const KEY = 'pilafy.settings';

type Settings = {
  nightMode: boolean;
  commuteAlerts: boolean;
};

type SettingsContextValue = Settings & {
  toggleNightMode: () => Promise<void>;
  toggleAlerts: () => Promise<void>;
};

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [nightMode, setNightMode] = useState(false);
  const [commuteAlerts, setCommuteAlerts] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => {
      if (!raw) return;
      const parsed = JSON.parse(raw) as Settings;
      setNightMode(Boolean(parsed.nightMode));
      setCommuteAlerts(parsed.commuteAlerts !== false);
    });
  }, []);

  const save = async (next: Settings) => {
    setNightMode(next.nightMode);
    setCommuteAlerts(next.commuteAlerts);
    await AsyncStorage.setItem(KEY, JSON.stringify(next));
  };

  const value = useMemo<SettingsContextValue>(
    () => ({
      nightMode,
      commuteAlerts,
      toggleNightMode: () => save({ nightMode: !nightMode, commuteAlerts }),
      toggleAlerts: () => save({ nightMode, commuteAlerts: !commuteAlerts }),
    }),
    [nightMode, commuteAlerts],
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}
