import type { GeoPoint, MapMarker } from '@/types';

export type PuvMapProps = {
  markers: MapMarker[];
  selectedId?: string | null;
  onMarkerPress: (id: string) => void;
  onMapPress?: (point: GeoPoint) => void;
  userLocation?: GeoPoint | null;
  routeFrom?: GeoPoint | null;
  routeTo?: GeoPoint | null;
  routeCoordinates?: GeoPoint[];
};

export const DEFAULT_REGION = {
  latitude: 14.5794,
  longitude: 121.0359,
  latitudeDelta: 0.28,
  longitudeDelta: 0.22,
};
