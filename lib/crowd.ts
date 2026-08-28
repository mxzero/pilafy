import { nearbyTerminals } from '@/lib/geo';
import type { CrowdInfo, Terminal, TerminalType } from '@/types';

const BASE: Record<TerminalType, number> = {
  lrt: 46,
  mrt: 48,
  train: 40,
  bus: 38,
  jeepney: 42,
  tricycle: 26,
  grab: 30,
  airport: 52,
  uv: 34,
  ferry: 22,
};

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function crowdScore(terminal: Terminal, extraCheckins = 0, reportDelta = 0, at = new Date()) {
  const hour = at.getHours();
  const weekend = at.getDay() === 0 || at.getDay() === 6;
  const morningRush = hour >= 6 && hour <= 9;
  const eveningRush = hour >= 16 && hour <= 20;
  const lunch = hour >= 11 && hour <= 13;
  const late = hour >= 22 || hour < 5;

  let base = BASE[terminal.type] ?? 32;
  if (morningRush || eveningRush) base += 30;
  else if (lunch) base += 10;
  if (late) base -= 22;
  if (weekend) base -= 12;

  const jitter = (hash(`${terminal.id}-${at.toDateString()}-${hour}`) % 21) - 10;
  const volume = Math.round(base * 1.7 + jitter + extraCheckins * 12 + reportDelta);
  return Math.max(0, volume);
}

export function scoreToCrowd(score: number): CrowdInfo {
  if (score > 100) {
    return {
      score,
      level: 'heavy',
      label: 'Crowded',
      detail: 'Volume is over 100. Consider a nearby terminal with a greener light.',
    };
  }
  if (score >= 21) {
    return {
      score,
      level: 'moderate',
      label: 'Busy',
      detail: 'Volume is 21 to 100. Expect a wait.',
    };
  }
  return {
    score,
    level: 'light',
    label: 'Light',
    detail: 'Volume is under 20. Good time to pass through.',
  };
}

export function getCrowd(terminal: Terminal, extraCheckins = 0, reportDelta = 0): CrowdInfo {
  return scoreToCrowd(crowdScore(terminal, extraCheckins, reportDelta));
}

export function recommendLowerVolume(
  saved: Terminal[],
  all: Terminal[],
  checkins: Record<string, number>,
  deltas: Record<string, number> = {},
) {
  const seen = new Set<string>();
  const picks: { from: Terminal; to: Terminal; km: number; savedScore: number; altScore: number }[] = [];

  saved.forEach((origin) => {
    const savedScore = crowdScore(origin, checkins[origin.id] ?? 0, deltas[origin.id] ?? 0);
    if (savedScore <= 20) return;

    nearbyTerminals(origin, all, 2.8).forEach(({ terminal, km }) => {
      const altScore = crowdScore(terminal, checkins[terminal.id] ?? 0, deltas[terminal.id] ?? 0);
      if (altScore > savedScore - 15) return;
      if (seen.has(terminal.id)) return;
      seen.add(terminal.id);
      picks.push({ from: origin, to: terminal, km, savedScore, altScore });
    });
  });

  return picks.sort((a, b) => a.altScore - b.altScore).slice(0, 6);
}
