import type { FareInfo, SafetyInfo, Terminal, TerminalType, WaitInfo } from '@/types';

const WAIT_FACTOR: Record<TerminalType, number> = {
  jeepney: 0.22,
  uv: 0.2,
  bus: 0.18,
  tricycle: 0.16,
  lrt: 0.12,
  mrt: 0.11,
  train: 0.14,
  grab: 0.17,
  airport: 0.2,
  ferry: 0.24,
};

const FARE: Record<TerminalType, [number, number]> = {
  jeepney: [13, 15],
  uv: [20, 50],
  bus: [15, 25],
  tricycle: [30, 60],
  lrt: [15, 30],
  mrt: [13, 28],
  train: [15, 35],
  grab: [80, 180],
  airport: [0, 0],
  ferry: [20, 30],
};

export function waitInfo(type: TerminalType, volume: number): WaitInfo {
  const minutes = Math.max(1, Math.round(volume * (WAIT_FACTOR[type] ?? 0.18)));
  const scheduled = type === 'lrt' || type === 'mrt' || type === 'train' || type === 'ferry';
  const vehicles = Math.max(1, scheduled ? Math.round(6 - volume / 28) : Math.round(10 - volume / 16));
  return {
    minutes,
    vehicles,
    vehicleLabel: scheduled ? 'incoming trips' : 'PUVs en route',
  };
}

export function fareInfo(type: TerminalType): FareInfo {
  const [min, max] = FARE[type];
  if (min === 0 && max === 0) return { min: 0, max: 0, label: 'No boarding fare' };
  return {
    min,
    max,
    label: min === max ? `₱${min}` : `₱${min}–₱${max}`,
  };
}

export function safetyInfo(terminal: Terminal, volume: number, at = new Date()): SafetyInfo {
  const hour = at.getHours();
  const night = hour >= 19 || hour < 5;
  let rating = 4;
  if (terminal.type === 'lrt' || terminal.type === 'mrt' || terminal.type === 'airport' || terminal.type === 'grab') rating = 5;
  if (terminal.type === 'jeepney' || terminal.type === 'tricycle' || terminal.type === 'uv') rating = 3;
  if (night) rating -= 1;
  if (night && volume < 15) rating -= 1;
  if (volume > 100) rating -= 1;
  rating = Math.max(1, Math.min(5, rating));

  let heatmap: SafetyInfo['heatmap'] = 'day';
  if (night) heatmap = volume > 50 ? 'busy' : volume > 20 ? 'moderate' : 'quiet';

  const label = rating >= 4 ? 'Generally safe' : rating >= 3 ? 'Stay alert' : 'Use extra caution';
  return { rating, night, label, heatmap };
}

export function insightLine(type: TerminalType, volume: number) {
  const wait = waitInfo(type, volume);
  const fare = fareInfo(type);
  return `~${wait.minutes} min wait · ${wait.vehicles} ${wait.vehicleLabel} · ${fare.label}`;
}
