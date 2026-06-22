import { TOP_LEAGUES, type TopLeague } from '../data/topLeagues';
import { TeamFlag } from './TeamFlag';

interface TopLeaguesProps {
  selectedLeagueId: string;
  onSelectLeague: (league: TopLeague) => void;
}

export function TopLeagues({ selectedLeagueId, onSelectLeague }: TopLeaguesProps) {
  return (
    <section className="top-leagues" aria-label="Top leagues">
      <h3 className="top-leagues__title">Top Leagues</h3>
      <div className="top-leagues__row" role="list">
        {TOP_LEAGUES.map((league) => (
          <button
            key={league.id}
            type="button"
            role="listitem"
            className={`top-leagues__card ${selectedLeagueId === league.id ? 'active' : ''}`}
            onClick={() => onSelectLeague(league)}
            aria-pressed={selectedLeagueId === league.id}
          >
            <TeamFlag code={league.code} name={league.name} size={28} />
            <span className="top-leagues__name">{league.name}</span>
            <span className="top-leagues__country">{league.country}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
