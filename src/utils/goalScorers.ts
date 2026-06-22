export interface GoalScorer {
  player: string;
  team: string;
  minute: number;
}

const TEAM_PLAYERS: Record<string, string[]> = {
  Mexico: ['Lozano', 'Jiménez', 'Vega', 'Álvarez', 'Giménez'],
  'South Africa': ['Williams', 'Zwane', 'Mokoena', 'Singh', 'Khumalo'],
  'South Korea': ['Son', 'Hwang', 'Kim', 'Lee', 'Cho'],
  Czechia: ['Schick', 'Souček', 'Barák', 'Hložek', 'Staněk'],
  Canada: ['David', 'Buchanan', 'Larin', 'Davies', 'Miller'],
  Switzerland: ['Embolo', 'Shaqiri', 'Akanji', 'Vargas', 'Rieder'],
  Qatar: ['Almoez', 'Afif', 'Hassan', 'Boudiaf', 'Hemed'],
  'Bosnia and Herzegovina': ['Džeko', 'Krunić', 'Tahirović', 'Bajić', 'Demirović'],
  Brazil: ['Vinícius', 'Rodrygo', 'Richarlison', 'Paquetá', 'Raphinha'],
  Morocco: ['En-Nesyri', 'Ziyech', 'Ounahi', 'Boufal', 'Hakimi'],
  Haiti: ['Derrico', 'Dove', 'Duverger', 'Joseph', 'Pierrot'],
  Scotland: ['McTominay', 'Adams', 'Dykes', 'Christie', 'Gilmour'],
  USA: ['Pulisic', 'Weah', 'Musah', 'Reyna', 'Balogun'],
  Paraguay: ['Gómez', 'Sosa', 'Sanabria', 'Almirón', 'Valdez'],
  Australia: ['Maclaren', 'Goodwin', 'Irvine', 'Boyle', 'Leckie'],
  Türkiye: ['Yılmaz', 'Güler', 'Çalhanoğlu', 'Aktürkoğlu', 'Yıldız'],
  Germany: ['Musiala', 'Havertz', 'Wirtz', 'Füllkrug', 'Sané'],
  Curaçao: ['Janga', 'Maria', 'Leerdam', 'Hooiveld', 'Martina'],
  'Ivory Coast': ['Haller', 'Adingra', 'Boga', 'Kessié', 'Zaha'],
  Ecuador: ['Caicedo', 'Valencia', 'Plata', 'Estupiñán', 'Paez'],
  Netherlands: ['Gakpo', 'Depay', 'Simons', 'Malen', 'Bergwijn'],
  Japan: ['Minamino', 'Kubo', 'Mitoma', 'Itō', 'Soma'],
  Tunisia: ['Msakni', 'Khazri', 'Skhiri', 'Laïdouni', 'Jebali'],
  Sweden: ['Isak', 'Gyökeres', 'Kulusevski', 'Forsberg', 'Elanga'],
  Spain: ['Morata', 'Yamal', 'Olmo', 'Williams', 'Oyarzabal'],
  'Cape Verde': ['Cabral', 'Semedo', 'Monteiro', 'Benchimol', 'Gegé'],
  'Saudi Arabia': ['Al-Dawsari', 'Al-Buraikan', 'Al-Faraj', 'Al-Shehri', 'Al-Hassan'],
  Uruguay: ['Núñez', 'Valverde', 'Araujo', 'De la Cruz', 'Pellistri'],
  Belgium: ['Lukaku', 'Doku', 'Tielemans', 'De Ketelaere', 'Openda'],
  Egypt: ['Salah', 'Marmoush', 'Hegazi', 'Elneny', 'Trezeguet'],
  Iran: ['Azmoun', 'Taremi', 'Ghoddos', 'Jahanbakhsh', 'Mohammadi'],
  'New Zealand': ['Wood', 'Garbett', 'Singh', 'Just', 'Chang'],
  France: ['Mbappé', 'Griezmann', 'Dembélé', 'Giroud', 'Coman'],
  Senegal: ['Mané', 'Jackson', 'Gueye', 'Watkins', 'Diouf'],
  Norway: ['Haaland', 'Ødegaard', 'Sørloth', 'Berg', 'Dæhli'],
  Iraq: ['Rashid', 'Hussein', 'Alaa', 'Faez', 'Adnan'],
  Argentina: ['Messi', 'Álvarez', 'Lautaro', 'Di María', 'Garnacho'],
  Algeria: ['Bounedjah', 'Mahrez', 'Bennacer', 'Bentaleb', 'Aouar'],
  Austria: ['Gregoritsch', 'Sabitzer', 'Baumgartner', 'Laimer', 'Onisiwo'],
  Jordan: ['Olwan', 'Al-Naimat', 'Rawashdeh', 'Tamari', 'Abdel-Rahman'],
  Portugal: ['Ronaldo', 'Leão', 'Ramos', 'B. Fernandes', 'Conceição'],
  Uzbekistan: ['Shomurodov', 'Masharipov', 'Shukurov', 'Khamrobekov', 'Seksenbay'],
  Colombia: ['Díaz', 'James', 'Borja', 'Arias', 'Sinisterra'],
  'Congo DR': ['Bakambu', 'Bamba', 'Mpemba', 'Mbokani', 'Bolingi'],
  England: ['Kane', 'Bellingham', 'Foden', 'Saka', 'Palmer'],
  Croatia: ['Kramarić', 'Perišić', 'Majer', 'Livaja', 'Pašalić'],
  Ghana: ['Kudus', 'Partey', 'Semenyo', 'Jordan', 'Djiku'],
  Panama: ['Fajardo', 'Gómez', 'Anderson', 'Waterman', 'Machado'],
};

function seededMinute(matchId: number, index: number): number {
  return ((matchId * 17 + index * 23) % 88) + 1;
}

function assignScorers(team: string, goals: number, matchId: number, offset: number): GoalScorer[] {
  if (goals === 0) return [];

  const players = TEAM_PLAYERS[team] ?? ['Player A', 'Player B', 'Player C'];
  const scorers: GoalScorer[] = [];

  for (let i = 0; i < goals; i++) {
    scorers.push({
      player: players[i % players.length],
      team,
      minute: seededMinute(matchId, i + offset),
    });
  }

  return scorers.sort((a, b) => a.minute - b.minute);
}

export function getGoalScorers(
  matchId: number,
  homeTeam: string,
  awayTeam: string,
  homeScore: number | null,
  awayScore: number | null,
  played: boolean,
): GoalScorer[] {
  if (!played || homeScore === null || awayScore === null) return [];

  return [
    ...assignScorers(homeTeam, homeScore, matchId, 0),
    ...assignScorers(awayTeam, awayScore, matchId, 10),
  ].sort((a, b) => a.minute - b.minute);
}
