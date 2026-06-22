import { useEffect, useRef, useState } from 'react';
import type { BZScoreDataFilter, BZScoreOptions } from './config';
import { applyBZScoreSkin, loadBZScoreScript } from './loadBZScore';

interface BZScoreWidgetProps extends BZScoreOptions {
  className?: string;
}

const FILTER_LABELS: Record<BZScoreDataFilter, string> = {
  live: 'Live',
  today: 'Today',
  tomorrow: 'Tomorrow',
  yesterday: 'Yesterday',
};

export function BZScoreWidget({
  data = 'today',
  lang = 'en',
  fontSize = '13px',
  fontFamily = 'Inter, sans-serif',
  theme,
  league,
  className = '',
}: BZScoreWidgetProps) {
  const anchorRef = useRef<HTMLAnchorElement>(null);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<BZScoreDataFilter>(data);

  useEffect(() => {
    let mounted = true;

    applyBZScoreSkin({ theme, fontSize, fontFamily });
    loadBZScoreScript()
      .then(() => {
        if (mounted) setReady(true);
      })
      .catch(() => {
        if (mounted) setError('Unable to load BZScore live scores.');
      });

    return () => {
      mounted = false;
    };
  }, [theme, fontSize, fontFamily]);

  useEffect(() => {
    applyBZScoreSkin({ theme, fontSize, fontFamily });
  }, [filter, theme, fontSize, fontFamily]);

  useEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor || !ready) return;

    anchor.href = 'https://www.livescore.bz';
    anchor.setAttribute('sport', 'football(soccer)');
    anchor.setAttribute('lang', lang);
    anchor.textContent = league
      ? `${league.country} ~ ${league.league} livescore`
      : FILTER_LABELS[filter];

    if (league) {
      anchor.setAttribute('data-2', 'league');
      anchor.setAttribute('country-is', league.country);
      anchor.setAttribute('league-is', league.league);
      anchor.removeAttribute('data-1');
    } else {
      anchor.setAttribute('data-1', filter);
      anchor.removeAttribute('data-2');
      anchor.removeAttribute('country-is');
      anchor.removeAttribute('league-is');
    }
  }, [ready, filter, lang, league]);

  return (
    <div className={`bzscore-widget ${className}`.trim()}>
      <div className="bzscore-widget__toolbar">
        <span className="bzscore-widget__badge">BZScore</span>
        {!league && (
          <div className="bzscore-widget__filters" role="tablist" aria-label="Score filter">
            {(Object.keys(FILTER_LABELS) as BZScoreDataFilter[]).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                className={`bzscore-widget__filter ${filter === key ? 'active' : ''}`}
                onClick={() => setFilter(key)}
              >
                {FILTER_LABELS[key]}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="bzscore-widget__content">
        {error && <p className="bzscore-widget__error">{error}</p>}
        {!ready && !error && <p className="bzscore-widget__loading">Loading live scores…</p>}
        <a ref={anchorRef} className={ready && !error ? 'bzscore-widget__anchor' : 'bzscore-widget__anchor--hidden'}>
          livescore
        </a>
      </div>

      <p className="bzscore-widget__credit">
        Live scores powered by{' '}
        <a href="https://www.livescore.bz" target="_blank" rel="noopener noreferrer">
          livescore.bz
        </a>
      </p>
    </div>
  );
}

export { BZScoreWidget as default };
