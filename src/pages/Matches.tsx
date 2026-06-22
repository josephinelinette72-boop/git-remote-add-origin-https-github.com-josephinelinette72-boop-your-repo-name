import { useMemo, useState } from 'react';
import { DayColumn } from '../components/DayColumn';
import { MatchCard } from '../components/MatchCard';
import { TopLeagues } from '../components/TopLeagues';
import { BZScoreWidget } from '../plugins/bzscore';
import { TOP_LEAGUES, type TopLeague } from '../data/topLeagues';
import { useMatches } from '../context/MatchContext';
import { useSubscriptions } from '../hooks/useSubscriptions';
import { formatSelectedDay, getMatchCountMap } from '../utils/dates';

const GROUPS = ['All', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
const FILTERS = ['All', 'Played', 'Upcoming'] as const;
const WORLD_CUP_ANCHOR = '2026-06-22';

export function Matches() {
  const [groupFilter, setGroupFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState<(typeof FILTERS)[number]>('All');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedLeague, setSelectedLeague] = useState<TopLeague>(TOP_LEAGUES[0]);
  const { matches } = useMatches();
  const { toggle, isSubscribed } = useSubscriptions();

  const matchCounts = useMemo(() => getMatchCountMap(matches), [matches]);
  const isWorldCup = selectedLeague.id === 'world-cup';

  const filteredMatches = useMemo(() => {
    if (!selectedDate || !isWorldCup) return [];

    return matches.filter((match) => {
      const dateMatch = match.date === selectedDate;
      const groupMatch = groupFilter === 'All' || match.group === groupFilter;
      const statusMatch =
        statusFilter === 'All' ||
        (statusFilter === 'Played' && match.played) ||
        (statusFilter === 'Upcoming' && !match.played);
      return dateMatch && groupMatch && statusMatch;
    });
  }, [selectedDate, groupFilter, statusFilter, matches, isWorldCup]);

  return (
    <section className="page matches-page">
      <div className="page__intro">
        <h2>All Matches</h2>
        <p>
          Pick a top league, scroll the day row, and tap the bell beside any country to subscribe.
        </p>
      </div>

      <TopLeagues
        selectedLeagueId={selectedLeague.id}
        onSelectLeague={setSelectedLeague}
      />

      {isWorldCup && (
        <>
          <DayColumn
            matchCounts={matchCounts}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
            anchorDate={WORLD_CUP_ANCHOR}
          />

          <div className="filters">
            <div className="filter-group">
              <label htmlFor="group-filter">Group</label>
              <select
                id="group-filter"
                value={groupFilter}
                onChange={(e) => setGroupFilter(e.target.value)}
              >
                {GROUPS.map((group) => (
                  <option key={group} value={group}>
                    {group === 'All' ? 'All Groups' : `Group ${group}`}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="status-filter">Status</label>
              <select
                id="status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as (typeof FILTERS)[number])}
              >
                {FILTERS.map((filter) => (
                  <option key={filter} value={filter}>
                    {filter}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="matches-content">
            {!selectedDate ? (
              <div className="matches-placeholder">
                <div className="matches-placeholder__icon" aria-hidden="true">📅</div>
                <h3>Select a match day</h3>
                <p>
                  Scroll the day row or use the calendar — pick a year, month, then day — to see
                  World Cup games and scores.
                </p>
              </div>
            ) : (
              <>
                <div className="matches-content__header">
                  <h3>{formatSelectedDay(selectedDate)}</h3>
                  <p className="results-count">{filteredMatches.length} matches</p>
                </div>

                {filteredMatches.length === 0 ? (
                  <div className="matches-placeholder matches-placeholder--compact">
                    <p>No World Cup matches on this day.</p>
                  </div>
                ) : (
                  <div className="match-grid">
                    {filteredMatches.map((match) => (
                      <MatchCard
                        key={match.id}
                        match={match}
                        showSubscribe
                        isSubscribed={isSubscribed}
                        onToggleSubscribe={toggle}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </>
      )}

      {!isWorldCup && selectedLeague.bzCountry && selectedLeague.bzLeague && (
        <div className="matches-league-scores">
          <h3 className="matches-league-scores__title">{selectedLeague.name} Live Scores</h3>
          <BZScoreWidget
            data="today"
            league={{
              country: selectedLeague.bzCountry,
              league: selectedLeague.bzLeague,
            }}
          />
        </div>
      )}
    </section>
  );
}
