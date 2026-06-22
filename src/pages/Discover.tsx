import { BZScoreWidget } from '../plugins/bzscore';
import { NEWS_ITEMS } from './discoverNews';

export function Discover() {
  return (
    <section className="page discover-page">
      <div className="page__intro">
        <h2>Discover</h2>
        <p>Explore broader tournament news, features, and live scores from around the world.</p>
      </div>

      <BZScoreWidget data="live" />

      <div className="discover-list">
        {NEWS_ITEMS.map((item) => (
          <article key={item.id} className="discover-card">
            <div className="discover-card__meta">
              <span className="discover-card__tag">{item.tag}</span>
              <span className="discover-card__date">{item.date}</span>
            </div>
            <h3 className="discover-card__title">{item.title}</h3>
            <p className="discover-card__summary">{item.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
