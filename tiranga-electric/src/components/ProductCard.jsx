import { Link } from 'react-router-dom';

export default function ProductCard({ p }) {
  return (
    <Link to={`/product/${p.slug}`} className="p-card" style={{ '--accent': p.accent }}>
      <div className="p-card-img"><img src={p.images[0]} alt={p.name} loading="lazy" /></div>
      <div className="p-card-body">
        <h3>{p.name}</h3>
        <p>{p.tagline}</p>
        <dl>
          {p.highlights.map(([v, l]) => (<div key={l}><dt>{l}</dt><dd>{v}</dd></div>))}
        </dl>
        <span className="p-card-cta">View specification</span>
      </div>
    </Link>
  );
}
