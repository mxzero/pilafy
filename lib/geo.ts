import type { GeoPoint, Terminal } from '@/types';

export const MANILA_REGION = {
  latitude: 14.5794,
  longitude: 121.0359,
  latitudeDelta: 0.28,
  longitudeDelta: 0.22,
};

export function distanceKm(a: GeoPoint, b: GeoPoint) {
  const toRad = (n: number) => (n * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function formatDistance(km: number) {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
}

export function nearbyTerminals(origin: Terminal, all: Terminal[], maxKm = 2.5) {
  return terminalsWithinKm(origin, all, maxKm).filter((item) => item.terminal.id !== origin.id);
}

export function terminalsWithinKm(origin: GeoPoint, all: Terminal[], maxKm = 1) {
  return all
    .map((terminal) => ({ terminal, km: distanceKm(origin, terminal) }))
    .filter((item) => item.km <= maxKm)
    .sort((a, b) => a.km - b.km);
}

export function directionsUrl(from: GeoPoint, to: GeoPoint) {
  return `https://www.google.com/maps/dir/?api=1&origin=${from.latitude},${from.longitude}&destination=${to.latitude},${to.longitude}&travelmode=transit`;
}

export function directionsEmbedUrl(from: GeoPoint, to: GeoPoint) {
  return `https://maps.google.com/maps?saddr=${from.latitude},${from.longitude}&daddr=${to.latitude},${to.longitude}&output=embed`;
}
