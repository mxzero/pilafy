import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import * as Location from 'expo-location';

import { useSaved } from '@/context/SavedContext';
import { fetchTravel, terminalToPlace } from '@/lib/places';
import type { GeoPoint, Place, TravelInfo } from '@/types';

type RouteContextValue = {
  from: Place | null;
  to: Place | null;
  fromQuery: string;
  toQuery: string;
  changeFromQuery: (value: string) => void;
  changeToQuery: (value: string) => void;
  chooseFrom: (place: Place | null) => void;
  chooseTo: (place: Place | null) => void;
  userLocation: GeoPoint | null;
  travel: TravelInfo | null;
  travelError: string | null;
  loadingTravel: boolean;
  getDirections: () => Promise<void>;
  pickOnMap: (point: GeoPoint) => void;
};

const RouteContext = createContext<RouteContextValue | undefined>(undefined);
const ROUTE_KEY = 'pilafy.lastRoute';

export function RouteProvider({ children }: { children: ReactNode }) {
  const { savedTerminals } = useSaved();
  const [from, setFrom] = useState<Place | null>(null);
  const [to, setTo] = useState<Place | null>(null);
  const [fromQuery, setFromQuery] = useState('');
  const [toQuery, setToQuery] = useState('');
  const [userLocation, setUserLocation] = useState<GeoPoint | null>(null);
  const [travel, setTravel] = useState<TravelInfo | null>(null);
  const [travelError, setTravelError] = useState<string | null>(null);
  const [loadingTravel, setLoadingTravel] = useState(false);
  const [didDefault, setDidDefault] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') return;
        const pos = await Location.getCurrentPositionAsync({});
        setUserLocation({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      } catch {
        // Location is optional.
      }
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.getItem(ROUTE_KEY).then((raw) => {
      if (!raw) return;
      const parsed = JSON.parse(raw) as { from: Place; to: Place; travel: TravelInfo };
      if (parsed.from && parsed.to && parsed.travel) {
        setFrom(parsed.from);
        setFromQuery(parsed.from.name);
        setTo(parsed.to);
        setToQuery(parsed.to.name);
        setTravel(parsed.travel);
        setDidDefault(true);
      }
    });
  }, []);

  useEffect(() => {
    if (didDefault || from || to || savedTerminals.length === 0) return;
    const start = terminalToPlace(savedTerminals[0]);
    const end = terminalToPlace(savedTerminals[savedTerminals.length - 1]);
    setFrom(start);
    setFromQuery(start.name);
    setTo(end);
    setToQuery(end.name);
    setDidDefault(true);
  }, [savedTerminals, from, to, didDefault]);

  const value = useMemo<RouteContextValue>(
    () => ({
      from,
      to,
      fromQuery,
      toQuery,
      changeFromQuery: (text) => {
        setFromQuery(text);
        setFrom(null);
        setTravel(null);
      },
      changeToQuery: (text) => {
        setToQuery(text);
        setTo(null);
        setTravel(null);
      },
      chooseFrom: (place) => {
        setFrom(place);
        if (place) setFromQuery(place.name);
        setTravel(null);
      },
      chooseTo: (place) => {
        setTo(place);
        if (place) setToQuery(place.name);
        setTravel(null);
      },
      userLocation,
      travel,
      travelError,
      loadingTravel,
      getDirections: async () => {
        if (!from || !to) return;
        setLoadingTravel(true);
        setTravelError(null);
        try {
          const next = await fetchTravel(from, to);
          setTravel(next);
          await AsyncStorage.setItem(ROUTE_KEY, JSON.stringify({ from, to, travel: next }));
        } catch {
          const cached = await AsyncStorage.getItem(ROUTE_KEY);
          if (cached) {
            const parsed = JSON.parse(cached) as { from: Place; to: Place; travel: TravelInfo };
            if (parsed.from.id === from.id && parsed.to.id === to.id) {
              setTravel(parsed.travel);
              setTravelError('Showing last saved directions. Network looks offline.');
              return;
            }
          }
          setTravel(null);
          setTravelError('Could not get travel info for that route.');
        } finally {
          setLoadingTravel(false);
        }
      },
      pickOnMap: (point) => {
        const place: Place = {
          id: `map-${point.latitude},${point.longitude}`,
          name: `${point.latitude.toFixed(5)}, ${point.longitude.toFixed(5)}`,
          subtitle: 'Dropped pin',
          ...point,
        };
        if (!from) {
          setFrom(place);
          setFromQuery(place.name);
        } else {
          setTo(place);
          setToQuery(place.name);
        }
        setTravel(null);
      },
    }),
    [from, to, fromQuery, toQuery, userLocation, travel, travelError, loadingTravel],
  );

  return <RouteContext.Provider value={value}>{children}</RouteContext.Provider>;
}

export function useRoutePlan() {
  const ctx = useContext(RouteContext);
  if (!ctx) throw new Error('useRoutePlan must be used inside RouteProvider');
  return ctx;
}
