import { GROUPS } from '../data/worldCup';
import type { GroupStanding, Match } from '../types/match';

function emptyStanding(team: { name: string; code: string }): GroupStanding {
  return {
    team,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0,
  };
}

function applyResult(
  standings: Map<string, GroupStanding>,
  teamName: string,
  goalsFor: number,
  goalsAgainst: number,
) {
  const row = standings.get(teamName);
  if (!row) return;

  row.played += 1;
  row.goalsFor += goalsFor;
  row.goalsAgainst += goalsAgainst;
  row.goalDifference = row.goalsFor - row.goalsAgainst;

  if (goalsFor > goalsAgainst) {
    row.won += 1;
    row.points += 3;
  } else if (goalsFor < goalsAgainst) {
    row.lost += 1;
  } else {
    row.drawn += 1;
    row.points += 1;
  }
}

export function computeGroupStandings(group: string, matches: Match[]): GroupStanding[] {
  const teams = GROUPS[group] ?? [];
  const standings = new Map(teams.map((team) => [team.name, emptyStanding(team)]));

  matches.filter(
    (match) => match.group === group && match.played && match.homeScore !== null && match.awayScore !== null,
  ).forEach((match) => {
    applyResult(standings, match.home.name, match.homeScore!, match.awayScore!);
    applyResult(standings, match.away.name, match.awayScore!, match.homeScore!);
  });

  return Array.from(standings.values()).sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    return b.goalsFor - a.goalsFor;
  });
}

export function formatMatchDate(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatMatchTime(time: string): string {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${suffix} ET`;
}

export function getDisplayScore(match: Match): { home: number; away: number } {
  if (!match.played || match.homeScore === null || match.awayScore === null) {
    return { home: 0, away: 0 };
  }
  return { home: match.homeScore, away: match.awayScore };
}

export function getTimeLabel(match: Match): string {
  const dateStr = formatMatchDate(match.date);
  const timeStr = formatMatchTime(match.time);
  return match.played ? `Played · ${dateStr} · ${timeStr}` : `Kickoff · ${dateStr} · ${timeStr}`;
}

export function groupMatchesByDate(matches: Match[]): Map<string, Match[]> {
  const grouped = new Map<string, Match[]>();
  matches.forEach((match) => {
    const existing = grouped.get(match.date) ?? [];
    existing.push(match);
    grouped.set(match.date, existing);
  });
  return grouped;
}
