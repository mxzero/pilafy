import type { GeoPoint, Place, Terminal } from '@/types';
import { searchTerminals } from '@/data/terminals';

export function terminalToPlace(terminal: Terminal): Place {
  return {
    id: terminal.id,
    name: terminal.name,
    subtitle: `${terminal.line} · ${terminal.city}`,
    latitude: terminal.latitude,
    longitude: terminal.longitude,
  };
}

export async function searchPlaces(query: string): Promise<Place[]> {
  const q = query.trim();
  if (q.length < 2) return [];

  const terminals = searchTerminals(q).slice(0, 4).map(terminalToPlace);

  try {
    const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=6&lat=14.5794&lon=121.0359`;
    const res = await fetch(url);
    const data = (await res.json()) as {
      features?: {
        geometry: { coordinates: [number, number] };
        properties: { osm_id?: number; name?: string; street?: string; city?: string; district?: string; country?: string };
      }[];
    };

    const places: Place[] = (data.features ?? [])
      .map((feature) => {
        const [lng, lat] = feature.geometry.coordinates;
        const name = feature.properties.name || feature.properties.street || 'Map location';
        const bits = [feature.properties.district, feature.properties.city, feature.properties.country].filter(Boolean);
        return {
          id: `osm-${feature.properties.osm_id ?? `${lat},${lng}`}`,
          name,
          subtitle: bits.join(' · ') || 'Map location',
          latitude: lat,
          longitude: lng,
        };
      })
      .filter((place) => place.latitude && place.longitude);

    const seen = new Set(terminals.map((item) => item.name.toLowerCase()));
    const extra = places.filter((item) => !seen.has(item.name.toLowerCase()));
    return [...terminals, ...extra].slice(0, 8);
  } catch {
    return terminals;
  }
}

export async function fetchTravel(from: GeoPoint, to: GeoPoint) {
  const url = `https://router.project-osrm.org/route/v1/driving/${from.longitude},${from.latitude};${to.longitude},${to.latitude}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Could not get directions');
  const data = (await res.json()) as {
    code?: string;
    routes?: { distance: number; duration: number; geometry?: { coordinates: [number, number][] } }[];
  };
  const route = data.routes?.[0];
  if (!route) throw new Error('No route found');
  return {
    distanceMeters: route.distance,
    durationSeconds: route.duration,
    coordinates: (route.geometry?.coordinates ?? []).map(([lng, lat]) => ({ latitude: lat, longitude: lng })),
  };
}

export function formatDuration(seconds: number) {
  const minutes = Math.max(1, Math.round(seconds / 60));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`;
}
