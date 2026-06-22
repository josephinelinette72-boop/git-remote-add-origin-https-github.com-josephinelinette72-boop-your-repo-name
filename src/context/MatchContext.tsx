import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { WORLD_CUP_MATCHES } from '../data/worldCup';
import type { Match } from '../types/match';

interface MatchContextValue {
  matches: Match[];
  lastUpdated: Date | null;
  isRefreshing: boolean;
  refresh: () => Promise<void>;
}

const MatchContext = createContext<MatchContextValue | null>(null);

function cloneMatches(): Match[] {
  return WORLD_CUP_MATCHES.map((match) => ({ ...match, home: { ...match.home }, away: { ...match.away } }));
}

export function MatchProvider({ children }: { children: ReactNode }) {
  const [matches, setMatches] = useState<Match[]>(cloneMatches);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 900));

    setMatches((prev) =>
      prev.map((match) => {
        if (!match.played && match.date === '2026-06-22') {
          return { ...match, played: true, homeScore: 0, awayScore: 0 };
        }
        return { ...match };
      }),
    );

    setLastUpdated(new Date());
    setIsRefreshing(false);
  }, []);

  const value = useMemo(
    () => ({ matches, lastUpdated, isRefreshing, refresh }),
    [matches, lastUpdated, isRefreshing, refresh],
  );

  return <MatchContext.Provider value={value}>{children}</MatchContext.Provider>;
}

export function useMatches() {
  const context = useContext(MatchContext);
  if (!context) throw new Error('useMatches must be used within MatchProvider');
  return context;
}
