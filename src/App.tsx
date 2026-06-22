import { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav, type BottomTab } from './components/BottomNav';
import { MatchProvider, useMatches } from './context/MatchContext';
import { Featured } from './pages/Featured';
import { Leagues } from './pages/Leagues';
import { Matches } from './pages/Matches';
import { Discover } from './pages/Discover';
import { Profile } from './pages/Profile';
import type { Page } from './types/match';
import './App.css';

function AppContent() {
  const [activePage, setActivePage] = useState<Page>('featured');
  const [bottomTab, setBottomTab] = useState<BottomTab>('main');
  const { refresh, isRefreshing } = useMatches();

  const handleBottomNavigate = (tab: BottomTab) => {
    if (tab === bottomTab && tab !== 'main') {
      setBottomTab('main');
      return;
    }
    setBottomTab(tab);
  };

  const handleTopNavigate = (page: Page) => {
    setActivePage(page);
    setBottomTab('main');
  };

  const handleRefresh = async () => {
    setBottomTab('main');
    setActivePage('featured');
    await refresh();
  };

  return (
    <div className="app">
      {bottomTab === 'main' && (
        <Header activePage={activePage} onNavigate={handleTopNavigate} />
      )}

      <main className="app__main">
        {bottomTab === 'discover' && <Discover />}
        {bottomTab === 'profile' && <Profile />}
        {bottomTab === 'main' && activePage === 'featured' && <Featured />}
        {bottomTab === 'main' && activePage === 'matches' && <Matches />}
        {bottomTab === 'main' && activePage === 'leagues' && <Leagues />}
      </main>

      {bottomTab === 'main' && (
        <footer className="app__footer">
          <p>FIFA World Cup 2026 · USA, Canada &amp; Mexico</p>
        </footer>
      )}

      <BottomNav
        activeTab={bottomTab}
        isRefreshing={isRefreshing}
        onRefresh={handleRefresh}
        onNavigate={handleBottomNavigate}
      />
    </div>
  );
}

function App() {
  return (
    <MatchProvider>
      <AppContent />
    </MatchProvider>
  );
}

export default App;
