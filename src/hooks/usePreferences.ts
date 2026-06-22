import { useEffect, useState } from 'react';

const PREFS_KEY = 'football-matches-preferences';

export interface AppPreferences {
  notifications: boolean;
  liveScoreAlerts: boolean;
  matchReminders: boolean;
  darkMode: boolean;
}

const DEFAULT_PREFS: AppPreferences = {
  notifications: true,
  liveScoreAlerts: true,
  matchReminders: false,
  darkMode: true,
};

function loadPreferences(): AppPreferences {
  try {
    const stored = localStorage.getItem(PREFS_KEY);
    return stored ? { ...DEFAULT_PREFS, ...JSON.parse(stored) } : DEFAULT_PREFS;
  } catch {
    return DEFAULT_PREFS;
  }
}

export function usePreferences() {
  const [prefs, setPrefs] = useState<AppPreferences>(loadPreferences);

  const updatePref = <K extends keyof AppPreferences>(key: K, value: AppPreferences[K]) => {
    setPrefs((prev) => {
      const next = { ...prev, [key]: value };
      localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      return next;
    });
  };

  useEffect(() => {
    document.body.classList.toggle('light-theme', !prefs.darkMode);
  }, [prefs.darkMode]);

  return { prefs, updatePref };
}
