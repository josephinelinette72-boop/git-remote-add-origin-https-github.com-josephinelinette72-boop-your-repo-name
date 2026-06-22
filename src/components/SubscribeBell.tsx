interface SubscribeBellProps {
  teamName: string;
  subscribed: boolean;
  onToggle: (teamName: string) => void;
}

export function SubscribeBell({ teamName, subscribed, onToggle }: SubscribeBellProps) {
  return (
    <button
      type="button"
      className={`subscribe-bell ${subscribed ? 'subscribe-bell--active' : ''}`}
      onClick={() => onToggle(teamName)}
      aria-label={subscribed ? `Unsubscribe from ${teamName}` : `Subscribe to ${teamName}`}
      title={subscribed ? `Subscribed to ${teamName}` : `Subscribe to ${teamName}`}
    >
      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2a1 1 0 0 1 .9.55l1.6 3.24 3.58.52a1 1 0 0 1 .55 1.7l-2.59 2.53.61 3.56a1 1 0 0 1-1.45 1.05L12 13.77l-3.19 1.68a1 1 0 0 1-1.45-1.05l.61-3.56L5.37 8.01a1 1 0 0 1 .55-1.7l3.58-.52L11.1 2.55A1 1 0 0 1 12 2zm0 4.24L11.1 7.9a1 1 0 0 1-.75.54l-2.58.37 1.87 1.82a1 1 0 0 1 .29.89l-.44 2.57L12 12.77l2.31 1.22-.44-2.57a1 1 0 0 1 .29-.89l1.87-1.82-2.58-.37a1 1 0 0 1-.75-.54L12 6.24z"
          opacity="0"
        />
        <path
          fill="currentColor"
          d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"
        />
      </svg>
    </button>
  );
}
