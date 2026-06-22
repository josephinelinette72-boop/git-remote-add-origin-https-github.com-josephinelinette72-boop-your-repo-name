import { useSubscriptions } from '../hooks/useSubscriptions';
import { usePreferences } from '../hooks/usePreferences';
import { useMatches } from '../context/MatchContext';

export function Profile() {
  const { prefs, updatePref } = usePreferences();
  const { subscribed } = useSubscriptions();
  const { lastUpdated } = useMatches();

  const subscribedTeams = [...subscribed];

  return (
    <section className="page profile-page">
      <div className="page__intro">
        <h2>Profile</h2>
        <p>Manage your settings, notifications, and app preferences.</p>
      </div>

      <div className="profile-section">
        <h3 className="profile-section__title">Notifications</h3>
        <label className="profile-toggle">
          <span>Push notifications</span>
          <input
            type="checkbox"
            checked={prefs.notifications}
            onChange={(e) => updatePref('notifications', e.target.checked)}
          />
        </label>
        <label className="profile-toggle">
          <span>Live score alerts</span>
          <input
            type="checkbox"
            checked={prefs.liveScoreAlerts}
            onChange={(e) => updatePref('liveScoreAlerts', e.target.checked)}
          />
        </label>
        <label className="profile-toggle">
          <span>Match reminders</span>
          <input
            type="checkbox"
            checked={prefs.matchReminders}
            onChange={(e) => updatePref('matchReminders', e.target.checked)}
          />
        </label>
      </div>

      <div className="profile-section">
        <h3 className="profile-section__title">App Preferences</h3>
        <label className="profile-toggle">
          <span>Dark mode</span>
          <input
            type="checkbox"
            checked={prefs.darkMode}
            onChange={(e) => updatePref('darkMode', e.target.checked)}
          />
        </label>
        {lastUpdated && (
          <p className="profile-meta">
            Last data refresh: {lastUpdated.toLocaleString()}
          </p>
        )}
      </div>

      <div className="profile-section">
        <h3 className="profile-section__title">Subscribed Teams</h3>
        {subscribedTeams.length === 0 ? (
          <p className="profile-meta">No teams subscribed yet. Use the bell on the Matches page.</p>
        ) : (
          <ul className="profile-teams">
            {subscribedTeams.map((team) => (
              <li key={team}>{team}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
