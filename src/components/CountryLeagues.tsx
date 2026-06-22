import { useState } from 'react';
import { LEAGUE_COUNTRIES } from '../data/leagueCountries';
import { TeamFlag } from './TeamFlag';

export function CountryLeagues() {
  const [expandedCountry, setExpandedCountry] = useState<string | null>(null);

  const toggleCountry = (countryId: string) => {
    setExpandedCountry((prev) => (prev === countryId ? null : countryId));
  };

  return (
    <div className="country-leagues">
      {LEAGUE_COUNTRIES.map((country) => {
        const isOpen = expandedCountry === country.id;

        return (
          <div key={country.id} className={`country-leagues__country ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              className="country-leagues__country-btn"
              onClick={() => toggleCountry(country.id)}
              aria-expanded={isOpen}
            >
              <div className="country-leagues__country-info">
                <TeamFlag code={country.code} name={country.name} size={32} />
                <span className="country-leagues__country-name">{country.name}</span>
              </div>
              <span className="country-leagues__chevron" aria-hidden="true">
                {isOpen ? '▲' : '▼'}
              </span>
            </button>

            {isOpen && (
              <ul className="country-leagues__list" role="list">
                {country.competitions.map((competition) => (
                  <li key={competition.id}>
                    <span className="country-leagues__item">{competition.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
