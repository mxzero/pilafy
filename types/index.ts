export type TerminalType =
  | 'lrt'
  | 'mrt'
  | 'train'
  | 'bus'
  | 'jeepney'
  | 'tricycle'
  | 'grab'
  | 'airport'
  | 'uv'
  | 'ferry';

export type Terminal = {
  id: string;
  name: string;
  type: TerminalType;
  line: string;
  city: string;
  address: string;
  latitude: number;
  longitude: number;
};

export type CrowdLevel = 'light' | 'moderate' | 'heavy';

export type CrowdInfo = {
  score: number;
  level: CrowdLevel;
  label: string;
  detail: string;
};

export type LoginProvider = 'facebook';

export type User = {
  id: string;
  name: string;
  email: string;
  photo?: string;
  provider: LoginProvider;
};

export type MapMarker = {
  id: string;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
  color: string;
};

export type GeoPoint = {
  latitude: number;
  longitude: number;
};

export type Place = {
  id: string;
  name: string;
  subtitle: string;
  latitude: number;
  longitude: number;
};

export type TravelInfo = {
  distanceMeters: number;
  durationSeconds: number;
  coordinates: GeoPoint[];
};

export type CrowdReportKind = 'moving_fast' | 'no_vehicles' | 'heavy_queue';

export type TerminalLiveState = {
  movingFast: number;
  noVehicles: number;
  heavyQueue: number;
  upVotes: number;
  downVotes: number;
};

export type IncidentKind = 'delay' | 'reroute' | 'closure' | 'traffic';

export type Incident = {
  id: string;
  terminalId: string;
  terminalName: string;
  kind: IncidentKind;
  title: string;
  detail: string;
};

export type WaitInfo = {
  minutes: number;
  vehicles: number;
  vehicleLabel: string;
};

export type FareInfo = {
  min: number;
  max: number;
  label: string;
};

export type SafetyInfo = {
  rating: number;
  night: boolean;
  label: string;
  heatmap: 'quiet' | 'moderate' | 'busy' | 'day';
};


