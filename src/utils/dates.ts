import type { Match } from '../types/match';

export interface MatchDay {
  date: string;
  weekday: string;
  shortDate: string;
  matchCount: number;
}

export function toDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function addDaysToKey(key: string, delta: number): string {
  const date = parseDateKey(key);
  date.setDate(date.getDate() + delta);
  return toDateKey(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

export function getMatchCountMap(matches: Match[]): Map<string, number> {
  const counts = new Map<string, number>();
  matches.forEach((match) => {
    counts.set(match.date, (counts.get(match.date) ?? 0) + 1);
  });
  return counts;
}

export function buildMatchDay(dateKey: string, matchCounts: Map<string, number>): MatchDay {
  const date = parseDateKey(dateKey);
  return {
    date: dateKey,
    weekday: date.toLocaleDateString('en-US', { weekday: 'long' }),
    shortDate: date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    matchCount: matchCounts.get(dateKey) ?? 0,
  };
}

export function generateContinuousDays(
  startKey: string,
  count: number,
  matchCounts: Map<string, number>,
): MatchDay[] {
  return Array.from({ length: count }, (_, index) =>
    buildMatchDay(addDaysToKey(startKey, index), matchCounts),
  );
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

export function formatSelectedDay(date: string): string {
  const parsed = parseDateKey(date);
  return parsed.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const CALENDAR_YEARS = Array.from({ length: 16 }, (_, i) => 2020 + i);
