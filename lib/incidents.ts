import type { Incident, Terminal } from '@/types';

function hash(input: string) {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

const TEMPLATES: { kind: Incident['kind']; title: string; detail: string }[] = [
  { kind: 'delay', title: 'Sudden delay', detail: 'Vehicles are running behind schedule at this terminal.' },
  { kind: 'traffic', title: 'Heavy traffic nearby', detail: 'Roads around this stop are congested. Leave extra time.' },
  { kind: 'reroute', title: 'Temporary reroute', detail: 'Some trips are diverting. Check a nearby alternative PUV.' },
  { kind: 'closure', title: 'Partial lane closure', detail: 'Boarding area is tighter than usual. Expect a slower queue.' },
];

export function incidentsFor(terminals: Terminal[], at = new Date()) {
  const hour = at.getHours();
  const incidents: Incident[] = [];
  terminals.forEach((terminal) => {
    const n = hash(`${terminal.id}-${at.toDateString()}-${hour}`);
    if (n % 5 !== 0) return;
    const template = TEMPLATES[n % TEMPLATES.length];
    incidents.push({
      id: `${terminal.id}-${hour}`,
      terminalId: terminal.id,
      terminalName: terminal.name,
      ...template,
    });
  });
  return incidents;
}
