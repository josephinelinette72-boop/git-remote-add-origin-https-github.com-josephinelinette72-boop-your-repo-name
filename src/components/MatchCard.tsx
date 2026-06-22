import type { Match } from '../types/match';
import { getDisplayScore, getTimeLabel } from '../utils/standings';
import { SubscribeBell } from './SubscribeBell';
import { TeamFlag } from './TeamFlag';

interface MatchCardProps {
  match: Match;
  featured?: boolean;
  showSubscribe?: boolean;
  isSubscribed?: (teamName: string) => boolean;
  onToggleSubscribe?: (teamName: string) => void;
}

export function MatchCard({
  match,
  featured = false,
  showSubscribe = false,
  isSubscribed,
  onToggleSubscribe,
}: MatchCardProps) {
  const score = getDisplayScore(match);

  return (
    <article className={`match-card ${featured ? 'match-card--featured' : ''}`}>
      <div className="match-card__header">
        <span className="match-card__group">Group {match.group}</span>
        <span className={`match-card__status ${match.played ? 'played' : 'upcoming'}`}>
          {match.played ? 'Full Time' : 'Upcoming'}
        </span>
      </div>

      <div className="match-card__teams">
        <div className="match-card__team">
          <TeamFlag code={match.home.code} name={match.home.name} />
          <span className="match-card__team-name">{match.home.name}</span>
          {showSubscribe && isSubscribed && onToggleSubscribe && (
            <SubscribeBell
              teamName={match.home.name}
              subscribed={isSubscribed(match.home.name)}
              onToggle={onToggleSubscribe}
            />
          )}
        </div>

        <div className="match-card__score">
          <span className="match-card__score-value">{score.home}</span>
          <span className="match-card__score-separator">-</span>
          <span className="match-card__score-value">{score.away}</span>
        </div>

        <div className="match-card__team match-card__team--away">
          {showSubscribe && isSubscribed && onToggleSubscribe && (
            <SubscribeBell
              teamName={match.away.name}
              subscribed={isSubscribed(match.away.name)}
              onToggle={onToggleSubscribe}
            />
          )}
          <span className="match-card__team-name">{match.away.name}</span>
          <TeamFlag code={match.away.code} name={match.away.name} />
        </div>
      </div>

      <div className="match-card__footer">
        <span className="match-card__time">{getTimeLabel(match)}</span>
        <span className="match-card__venue">{match.venue}, {match.city}</span>
      </div>
    </article>
  );
}
