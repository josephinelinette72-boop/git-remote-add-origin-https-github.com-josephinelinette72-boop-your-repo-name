import { useCallback, useState } from 'react';

const STORAGE_KEY = 'football-matches-subscriptions';

function loadSubscriptions(): Set<string> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? new Set(JSON.parse(stored) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

export function useSubscriptions() {
  const [subscribed, setSubscribed] = useState<Set<string>>(loadSubscriptions);

  const toggle = useCallback((teamName: string) => {
    setSubscribed((prev) => {
      const next = new Set(prev);
      if (next.has(teamName)) {
        next.delete(teamName);
      } else {
        next.add(teamName);
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      return next;
    });
  }, []);

  const isSubscribed = useCallback(
    (teamName: string) => subscribed.has(teamName),
    [subscribed],
  );

  return { subscribed, toggle, isSubscribed };
}
