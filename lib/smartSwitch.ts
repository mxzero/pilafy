import { crowdScore } from '@/lib/crowd';
import { nearbyTerminals } from '@/lib/geo';
import { fareInfo, waitInfo } from '@/lib/insights';
import type { Terminal } from '@/types';

export type SmartOption = {
  from: Terminal;
  to: Terminal;
  km: number;
  fromWait: number;
  toWait: number;
  fromFare: string;
  toFare: string;
  reason: string;
};

export function smartSwitch(
  crowded: Terminal[],
  all: Terminal[],
  checkins: Record<string, number>,
  deltas: Record<string, number> = {},
): SmartOption[] {
  const picks: SmartOption[] = [];
  const seen = new Set<string>();

  crowded.forEach((origin) => {
    const fromScore = crowdScore(origin, checkins[origin.id] ?? 0, deltas[origin.id] ?? 0);
    const fromWait = waitInfo(origin.type, fromScore).minutes;
    if (fromScore < 70 && fromWait < 12) return;

    nearbyTerminals(origin, all, 3.2).forEach(({ terminal, km }) => {
      if (seen.has(terminal.id)) return;
      const toScore = crowdScore(terminal, checkins[terminal.id] ?? 0, deltas[terminal.id] ?? 0);
      const toWait = waitInfo(terminal.type, toScore).minutes;
      if (toWait >= fromWait - 2) return;
      seen.add(terminal.id);
      const different = terminal.type !== origin.type;
      picks.push({
        from: origin,
        to: terminal,
        km,
        fromWait,
        toWait,
        fromFare: fareInfo(origin.type).label,
        toFare: fareInfo(terminal.type).label,
        reason: different
          ? `Switch to ${terminal.type.toUpperCase()} — ~${toWait} min vs ~${fromWait} min`
          : `Quieter nearby stop — ~${toWait} min vs ~${fromWait} min`,
      });
    });
  });

  return picks.sort((a, b) => a.toWait - b.toWait || a.km - b.km).slice(0, 5);
}
