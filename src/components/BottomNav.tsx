export type BottomTab = 'main' | 'discover' | 'profile';

interface BottomNavProps {
  activeTab: BottomTab;
  isRefreshing: boolean;
  onRefresh: () => void;
  onNavigate: (tab: BottomTab) => void;
}

export function BottomNav({ activeTab, isRefreshing, onRefresh, onNavigate }: BottomNavProps) {
  return (
    <nav className="bottom-nav" aria-label="Bottom navigation">
      <button
        type="button"
        className={`bottom-nav__item ${isRefreshing ? 'refreshing' : ''}`}
        onClick={onRefresh}
        aria-label="Refresh live scores and match statistics"
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            fill="currentColor"
            d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08a5.99 5.99 0 0 1-5.65 4c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"
          />
        </svg>
        <span>Refresh</span>
      </button>

      <button
        type="button"
        className={`bottom-nav__item ${activeTab === 'discover' ? 'active' : ''}`}
        onClick={() => onNavigate('discover')}
        aria-current={activeTab === 'discover' ? 'page' : undefined}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
          />
        </svg>
        <span>Discover</span>
      </button>

      <button
        type="button"
        className={`bottom-nav__item ${activeTab === 'profile' ? 'active' : ''}`}
        onClick={() => onNavigate('profile')}
        aria-current={activeTab === 'profile' ? 'page' : undefined}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
          />
        </svg>
        <span>Profile</span>
      </button>
    </nav>
  );
}
