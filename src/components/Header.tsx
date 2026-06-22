import type { Page } from '../types/match';

interface HeaderProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const NAV_ITEMS: { id: Page; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'matches', label: 'Matches' },
  { id: 'leagues', label: 'Leagues' },
];

export function Header({ activePage, onNavigate }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__brand">
        <div className="header__logo" aria-hidden="true">⚽</div>
        <h1 className="header__title">FOOTBALL MATCHES</h1>
      </div>

      <nav className="header__nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`header__nav-btn ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
            aria-current={activePage === item.id ? 'page' : undefined}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}
