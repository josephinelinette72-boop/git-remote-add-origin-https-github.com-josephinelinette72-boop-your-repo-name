export type BZScoreDataFilter = 'today' | 'live' | 'tomorrow' | 'yesterday';

export interface BZScoreTheme {
  mainFontColor?: string;
  leagueHeaderBg?: string;
  leagueHeaderColor?: string;
  matchEvenBg?: string;
  matchOddBg?: string;
  matchHoverBg?: string;
  matchGoalBg?: string;
  liveColor?: string;
}

export interface BZScoreOptions {
  data?: BZScoreDataFilter;
  lang?: string;
  fontSize?: string;
  fontFamily?: string;
  theme?: BZScoreTheme;
  league?: {
    country: string;
    league: string;
  };
}

export const BZSCORE_SCRIPT_URL = 'https://www.livescore.bz/api/livescore.0.1.js';

export const BZSCORE_DEFAULT_THEME: BZScoreTheme = {
  mainFontColor: '#f0f4f8',
  leagueHeaderBg: '#112240',
  leagueHeaderColor: '#f0f4f8',
  matchEvenBg: '#1a2f4f',
  matchOddBg: '#223a5e',
  matchHoverBg: '#2a4568',
  matchGoalBg: 'rgba(0, 212, 170, 0.2)',
  liveColor: '#00d4aa',
};
