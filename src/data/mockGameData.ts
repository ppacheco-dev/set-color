export interface MockHistoryItem {
  id: string;
  ticketId: string;
  timestamp: number;
  bet: number;
  win: number;
  estadoFin: 1 | 2;
  replayable: boolean;
}

export const BET_PRESETS = [100, 200, 500, 1000, 2000, 5000, 10000];

const now = Date.now();
const MIN = 60_000;

export const MOCK_HISTORY: MockHistoryItem[] = [
  { id: '1', ticketId: 'GB-894120', timestamp: now - 3 * MIN, bet: 1000, win: 14500, estadoFin: 2, replayable: true },
  { id: '2', ticketId: 'GB-894119', timestamp: now - 7 * MIN, bet: 1000, win: 0, estadoFin: 2, replayable: true },
  { id: '3', ticketId: 'GB-894118', timestamp: now - 14 * MIN, bet: 2000, win: 5200, estadoFin: 2, replayable: true },
  { id: '4', ticketId: 'GB-894117', timestamp: now - 25 * MIN, bet: 500, win: 1000, estadoFin: 2, replayable: true },
  { id: '5', ticketId: 'GB-894116', timestamp: now - 42 * MIN, bet: 1000, win: 0, estadoFin: 2, replayable: true },
  { id: '6', ticketId: 'GB-894115', timestamp: now - 65 * MIN, bet: 5000, win: 45000, estadoFin: 2, replayable: true },
  { id: '7', ticketId: 'GB-894114', timestamp: now - 90 * MIN, bet: 1000, win: 0, estadoFin: 1, replayable: false },
  { id: '8', ticketId: 'GB-894113', timestamp: now - 130 * MIN, bet: 2000, win: 3600, estadoFin: 2, replayable: true },
];

export function formatPoints(value: number | string): string {
  return Math.round(Number(value) || 0)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatHistoryDate(timestamp: number): string {
  const date = new Date(Number(timestamp) || Date.now());
  return new Intl.DateTimeFormat('es-CL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(date);
}

