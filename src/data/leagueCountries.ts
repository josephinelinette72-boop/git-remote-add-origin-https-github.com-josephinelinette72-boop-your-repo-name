export interface LeagueCompetition {
  id: string;
  name: string;
}

export interface LeagueCountry {
  id: string;
  name: string;
  code: string;
  competitions: LeagueCompetition[];
}

export const LEAGUE_COUNTRIES: LeagueCountry[] = [
  {
    id: 'england',
    name: 'ENGLAND',
    code: 'gb-eng',
    competitions: [
      { id: 'eng-pl', name: 'Premier League' },
      { id: 'eng-ch', name: 'Championships League' },
      { id: 'eng-fa', name: 'FA Cup' },
      { id: 'eng-nl', name: 'National League' },
      { id: 'eng-efl', name: 'EFL League' },
      { id: 'eng-l1', name: 'League One' },
      { id: 'eng-l2', name: 'League Two' },
    ],
  },
  {
    id: 'spain',
    name: 'SPAIN',
    code: 'es',
    competitions: [
      { id: 'es-ll', name: 'Laliga' },
      { id: 'es-ll2', name: 'Laliga 2' },
      { id: 'es-sc', name: 'Supercopa' },
      { id: 'es-scw', name: 'Supercopa Women' },
      { id: 'es-pdw', name: 'Primera Division Women' },
      { id: 'es-cdr', name: 'Copa Del Rey' },
    ],
  },
  {
    id: 'germany',
    name: 'GERMANY',
    code: 'de',
    competitions: [
      { id: 'de-bl', name: 'Bundesliga' },
      { id: 'de-3l', name: '3.Liga' },
      { id: 'de-sc', name: 'Super Cup' },
      { id: 'de-tc', name: 'Telekom Cup' },
      { id: 'de-dfb', name: 'DFB Pokal' },
    ],
  },
  {
    id: 'france',
    name: 'FRANCE',
    code: 'fr',
    competitions: [
      { id: 'fr-l1', name: 'Ligue 1' },
      { id: 'fr-l2', name: 'Ligue 2' },
      { id: 'fr-cdf', name: 'Coupe de France' },
      { id: 'fr-cdfw', name: 'Coupe de France Women' },
      { id: 'fr-plw', name: 'Premiere Ligue Women' },
    ],
  },
  {
    id: 'italy',
    name: 'ITALY',
    code: 'it',
    competitions: [
      { id: 'it-pv1', name: 'Primavera 1' },
      { id: 'it-pv2', name: 'Primavera 2' },
      { id: 'it-serie', name: 'Serie' },
      { id: 'it-saw', name: 'Serie A Women' },
      { id: 'it-sb', name: 'Serie B' },
      { id: 'it-scpp', name: 'Serie C Promotion Playoffs' },
      { id: 'it-scrp', name: 'Serie C Relegation Playoffs' },
      { id: 'it-scga', name: 'Serie C Group A' },
      { id: 'it-scgb', name: 'Serie C Group B' },
      { id: 'it-scgc', name: 'Serie C Group C' },
      { id: 'it-sdga', name: 'Serie D Group A' },
      { id: 'it-sdgb', name: 'Serie D Group B' },
      { id: 'it-sdgc', name: 'Serie D Group C' },
      { id: 'it-sdgd', name: 'Serie D Group D' },
      { id: 'it-sdge', name: 'Serie D Group E' },
      { id: 'it-sdgf', name: 'Serie D Group F' },
      { id: 'it-sdgg', name: 'Serie D Group G' },
      { id: 'it-sdgh', name: 'Serie D Group H' },
      { id: 'it-sdgi', name: 'Serie D Group I' },
      { id: 'it-sdps', name: 'Serie D Poule Scudetto' },
      { id: 'it-scp', name: 'Supercoppa' },
      { id: 'it-scpv', name: 'Supercoppa Primavera' },
      { id: 'it-sclp', name: 'Supercoppa di Lega Pro' },
      { id: 'it-sclsd', name: 'Supercoppa di Lega di Seconda Divisione' },
    ],
  },
];
