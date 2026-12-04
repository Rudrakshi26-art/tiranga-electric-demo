import { Link, useParams } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';
import { bySlug } from '../data/products.js';
import Gallery from '../components/Gallery.jsx';
import SpecTabs from '../components/SpecTabs.jsx';
import InfoBand from '../components/InfoBand.jsx';

const Facts = ({ facts, cols }) => (
  <ul className={`quick ${cols || ''}`}>
    {facts.map(([k, v]) => (<li key={k}><span>{k}</span><b>{v}</b></li>))}
  </ul>
);
const Ctas = () => (
  <div className="btn-row">
    <Link className="btn btn-primary" to="/book-a-test-ride">Take a Test Drive</Link>
    <a className="btn btn-outline" href="#specification">Specification</a>
  </div>
);

/* Layout 1: Vajra, Vajra Pro, Vajra Neo. Work-bike layout: banner hero, big load stats, photo strip. */
function CargoLayout({ p }) {
  return (
    <>
      <section className="pd-hero cargo" style={{ '--banner': `url(${p.banner})` }}>
        <div className="wrap">
          <Link className="crumb" to="/products">All models</Link>
          <h1>{p.name}</h1>
          <p className="lead">{p.tagline}</p>
          <div className="big-stats">
            {p.highlights.map(([v, l]) => (<div key={l}><b>{v}</b><span>{l}</span></div>))}
          </div>
          <Ctas />
        </div>
      </section>
      <section className="section"><div className="wrap"><Gallery images={p.images} name={p.name} variant="strip" /></div></section>
      <section className="section tint">
        <div className="wrap"><h2 className="section-title">At a glance</h2><Facts facts={p.quick} cols="cols-3" /></div>
      </section>
      <section className="section" id="specification">
        <div className="wrap"><h2 className="section-title">Specification</h2><SpecTabs specs={p.specs} mode="tabs" /></div>
      </section>
    </>
  );
}

/* Layout 2: Nandi, Epic. City scooter layout: gallery beside details, storage callout, full spec grid. */
function CommuterLayout({ p }) {
  return (
    <>
      <section className="pd-hero commuter">
        <div className="wrap commuter-grid">
          <Gallery images={p.images} name={p.name} variant="main" />
          <div>
            <Link className="crumb dark" to="/products">All models</Link>
            <h1>{p.name}</h1>
            {p.reviews && <a className="reviews" href="#specification">{p.reviews}</a>}
            <p className="lead">{p.tagline}</p>
            <Facts facts={p.quick} />
            <Ctas />
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap storage">
          {p.highlights.map(([v, l]) => (<div key={l}><b>{v}</b><span>{l}</span></div>))}
        </div>
      </section>
      <section className="section" id="specification">
        <div className="wrap"><h2 className="section-title">Specification</h2><SpecTabs specs={p.specs} mode="grid" /></div>
      </section>
    </>
  );
}

/* Layout 3: Vyom. Full-bleed banner, mosaic gallery, vertical spec tabs. */
function SportLayout({ p }) {
  return (
    <>
      <section className="pd-hero sport" style={{ '--banner': `url(${p.banner})` }}>
        <div className="wrap sport-copy">
          <Link className="crumb" to="/products">All models</Link>
          <h1>{p.name}</h1>
          <p className="lead">{p.tagline}</p>
          <Ctas />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <Gallery images={p.images} name={p.name} variant="mosaic" />
          <div className="sport-stats">
            {p.highlights.map(([v, l]) => (<div key={l}><b>{v}</b><span>{l}</span></div>))}
          </div>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap"><Facts facts={p.quick} cols="cols-3" /></div>
      </section>
      <section className="section" id="specification">
        <div className="wrap"><h2 className="section-title">Specification</h2><SpecTabs specs={p.specs} mode="side" /></div>
      </section>
    </>
  );
}

const LAYOUTS = { cargo: CargoLayout, commuter: CommuterLayout, sport: SportLayout };

export default function ProductDetail() {
  const { slug } = useParams();
  const p = bySlug(slug);
  usePageTitle(p ? p.name : 'Product not found');
  if (!p) {
    return (
      <section className="section"><div className="wrap"><h1>Product not found</h1><Link to="/products" className="btn btn-primary">See all products</Link></div></section>
    );
  }
  const Layout = LAYOUTS[p.layout];
  return (
    <div style={{ '--accent': p.accent }}>
      <Layout p={p} />
      <InfoBand product={p} />
    </div>
  );
}
