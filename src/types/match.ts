export interface Team {
  name: string;
  code: string;
}

export interface Match {
  id: number;
  home: Team;
  away: Team;
  date: string;
  time: string;
  group: string;
  venue: string;
  city: string;
  played: boolean;
  homeScore: number | null;
  awayScore: number | null;
}

export interface GroupStanding {
  team: Team;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
}

export type Page = 'featured' | 'matches' | 'leagues';
