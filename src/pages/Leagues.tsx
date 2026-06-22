import { CountryLeagues } from '../components/CountryLeagues';

export function Leagues() {
  return (
    <section className="page leagues-page">
      <div className="page__intro">
        <h2>Leagues</h2>
        <p>Select a country to view its competitions and cups.</p>
      </div>

      <CountryLeagues />
    </section>
  );
}
