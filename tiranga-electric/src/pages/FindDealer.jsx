import { useState } from 'react';
import PageBanner from '../components/PageBanner.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { STATES, SITE } from '../data/site.js';
import { DEALERS } from '../data/dealers.js';

export default function FindDealer() {
  usePageTitle('Find our Dealer');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const list = DEALERS.filter((d) =>
    (!state || d.state === state) && (!city || d.city.toLowerCase().includes(city.trim().toLowerCase())));

  return (
    <>
      <PageBanner title="Find our Dealer" />
      <section className="section">
        <div className="wrap narrow">
          <div className="panel finder">
            <label className="field"><span>State</span>
              <select value={state} onChange={(e) => setState(e.target.value)}>
                <option value="">Select State</option>
                {STATES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="field"><span>City</span>
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Type your city" />
            </label>
          </div>
          <div className="dealer-list" aria-live="polite">
            {list.length === 0 ? (
              <p className="empty">
                No dealer is listed for this search yet. Call our sales team on{' '}
                <a href={`tel:${SITE.salesTel}`}>{SITE.salesPhone}</a> and we will point you to the nearest one.
              </p>
            ) : list.map((d) => (
              <article key={d.name + d.city} className="dealer">
                <h3>{d.name}</h3><p>{d.address}<br />{d.city}, {d.state}</p>
                {d.phone && <a href={`tel:${d.phone}`}>{d.phone}</a>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
