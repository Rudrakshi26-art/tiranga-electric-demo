import { useState } from 'react';

function Value({ v }) {
  if (v === true) return <span className="tick yes" aria-label="Yes">&#10003;</span>;
  if (v === false) return <span className="tick no" aria-label="No">&#10005;</span>;
  if (Array.isArray(v)) {
    return (
      <span className="chips">
        {v.map(([k, ok]) => <span key={k} className={`chip ${ok ? 'yes' : 'no'}`}>{k} {ok ? '\u2713' : '\u2715'}</span>)}
      </span>
    );
  }
  return <span>{v}</span>;
}

function Rows({ rows }) {
  return (
    <dl className="spec-rows">
      {rows.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd><Value v={v} /></dd></div>))}
    </dl>
  );
}

// mode: tabs (horizontal tabs), side (vertical tabs), grid (all groups at once)
export default function SpecTabs({ specs, mode = 'tabs' }) {
  const [t, setT] = useState(0);
  if (mode === 'grid') {
    return (
      <div className="spec-grid">
        {specs.map((g) => (<section key={g.title}><h3>{g.title}</h3><Rows rows={g.rows} /></section>))}
      </div>
    );
  }
  return (
    <div className={`spec-tabs ${mode}`}>
      <div className="tab-list" role="tablist">
        {specs.map((g, n) => (
          <button key={g.title} role="tab" aria-selected={n === t} className={n === t ? 'on' : ''} onClick={() => setT(n)}>{g.title}</button>
        ))}
      </div>
      <div className="tab-panel" role="tabpanel"><Rows rows={specs[t].rows} /></div>
    </div>
  );
}
