import type { TerminalType } from '@/types';

export const colors = {
  charcoal: '#2B2B2B',
  slate: '#5C5C5C',
  amber: '#FFCC22',
  white: '#FFFFFF',
  black: '#000000',
  primary: '#FFCC22',
  primaryDark: '#2B2B2B',
  primarySoft: '#FFF4C2',
  accent: '#FFCC22',
  accentDark: '#E6B400',
  navy: '#000000',
  text: '#000000',
  muted: '#5C5C5C',
  line: '#D6D6D6',
  bg: '#F4F4F4',
  card: '#FFFFFF',
  header: '#2B2B2B',
  google: '#FFFFFF',
  facebook: '#1877F2',
  light: '#2E9B5A',
  moderate: '#FFCC22',
  heavy: '#D64545',
  adBg: '#000000',
  train: '#000000',
  bus: '#FFCC22',
  tricycle: '#5C5C5C',
  lrt: '#2B2B2B',
  mrt: '#000000',
  jeepney: '#FFCC22',
  grab: '#5C5C5C',
  airport: '#000000',
  uv: '#2B2B2B',
  ferry: '#5C5C5C',
};

export const typeLabel: Record<TerminalType, string> = {
  lrt: 'LRT',
  mrt: 'MRT',
  train: 'Train',
  bus: 'Bus',
  jeepney: 'Jeepney',
  tricycle: 'Tricycle',
  grab: 'Grab waiting',
  airport: 'Airport',
  uv: 'UV Express',
  ferry: 'Ferry',
};

export const typeColor: Record<TerminalType, string> = {
  lrt: colors.lrt,
  mrt: colors.mrt,
  train: colors.train,
  bus: colors.bus,
  jeepney: colors.jeepney,
  tricycle: colors.tricycle,
  grab: colors.grab,
  airport: colors.airport,
  uv: colors.uv,
  ferry: colors.ferry,
};

export const SEARCH_FILTERS: { id: 'all' | TerminalType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'lrt', label: 'LRT' },
  { id: 'mrt', label: 'MRT' },
  { id: 'train', label: 'Train' },
  { id: 'bus', label: 'Bus' },
  { id: 'jeepney', label: 'Jeepney' },
  { id: 'grab', label: 'Grab waiting' },
  { id: 'airport', label: 'Airport' },
  { id: 'tricycle', label: 'Tricycle' },
  { id: 'uv', label: 'UV Express' },
  { id: 'ferry', label: 'Ferry' },
];

export const nightColors = {
  ...colors,
  bg: '#121212',
  card: '#1E1E1E',
  text: '#FFFFFF',
  muted: '#A3A3A3',
  line: '#3A3A3A',
  primarySoft: '#3A3208',
};

