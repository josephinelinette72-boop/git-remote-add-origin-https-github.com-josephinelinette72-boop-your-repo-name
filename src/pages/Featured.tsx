import { useMatches } from '../context/MatchContext';
import { MatchCard } from '../components/MatchCard';
import { groupMatchesByDate, formatMatchDate } from '../utils/standings';

export function Featured() {
  const { matches, lastUpdated, isRefreshing } = useMatches();
  const grouped = groupMatchesByDate(matches);
  const sortedDates = Array.from(grouped.keys()).sort();

  return (
    <section className="page featured-page">
      <div className="page__intro">
        <h2>FIFA World Cup 2026</h2>
        <p>
          All 48 nations competing across the USA, Canada, and Mexico — paired with their
          opponents, kickoff times, and live scores.
        </p>
        {lastUpdated && (
          <p className="featured-updated">
            {isRefreshing ? 'Updating scores…' : `Updated ${lastUpdated.toLocaleTimeString()}`}
          </p>
        )}
      </div>

      {sortedDates.map((date) => (
        <div key={date} className="match-day">
          <h3 className="match-day__title">{formatMatchDate(date)}</h3>
          <div className="match-grid">
            {grouped.get(date)!.map((match) => (
              <MatchCard key={match.id} match={match} featured />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
