export interface TopLeague {
  id: string;
  name: string;
  country: string;
  code: string;
  bzCountry?: string;
  bzLeague?: string;
}

export const TOP_LEAGUES: TopLeague[] = [
  { id: 'world-cup', name: 'FIFA World Cup', country: 'International', code: 'un' },
  {
    id: 'premier-league',
    name: 'Premier League',
    country: 'England',
    code: 'gb-eng',
    bzCountry: 'england',
    bzLeague: 'premier league',
  },
  {
    id: 'la-liga',
    name: 'La Liga',
    country: 'Spain',
    code: 'es',
    bzCountry: 'spain',
    bzLeague: 'la liga',
  },
  {
    id: 'serie-a',
    name: 'Serie A',
    country: 'Italy',
    code: 'it',
    bzCountry: 'italy',
    bzLeague: 'serie a',
  },
  {
    id: 'bundesliga',
    name: 'Bundesliga',
    country: 'Germany',
    code: 'de',
    bzCountry: 'germany',
    bzLeague: 'bundesliga',
  },
  {
    id: 'ligue-1',
    name: 'Ligue 1',
    country: 'France',
    code: 'fr',
    bzCountry: 'france',
    bzLeague: 'ligue I',
  },
];
