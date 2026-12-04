import { useState } from 'react';
import { Link } from 'react-router-dom';
import VideoHero from '../components/VideoHero.jsx';
import ProductCard from '../components/ProductCard.jsx';
import QuoteSection from '../components/QuoteSection.jsx';
import usePageTitle from '../hooks/usePageTitle.js';
import { SITE, ABOUT } from '../data/site.js';
import { PRODUCTS, FEATURED, bySlug } from '../data/products.js';

const TABS = [
  ['Our Vision', () => <p>{ABOUT.vision}</p>],
  ['Our Mission', () => <p>{ABOUT.mission}</p>],
  ['About Us', () => ABOUT.about.map((t) => <p key={t}>{t}</p>)],
];

export default function Home() {
  usePageTitle('');
  const [tab, setTab] = useState(0);
  const Body = TABS[tab][1];
  const others = PRODUCTS.filter((p) => !FEATURED.includes(p.slug));

  return (
    <>
      <VideoHero />

      <section className="facts">
        <div className="wrap facts-row">
          <div><b>6</b><span>models</span></div>
          <div><b>Up to 80 km</b><span>estimated range</span></div>
          <div><b>Up to 250 kg</b><span>load carrying capacity</span></div>
          <div><b>No</b><span>registration or license required</span></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="section-title">Featured Vehicles</h2>
          <div className="card-grid">
            {FEATURED.map((s) => <ProductCard key={s} p={bySlug(s)} />)}
          </div>
          <h3 className="sub-title">More from the range</h3>
          <div className="card-grid">
            {others.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2 className="section-title">Key features</h2>
          <div className="feature-grid">
            {SITE.features.map((src, i) => (
              <figure key={src}><img src={src} alt={`Key feature ${i + 1}`} loading="lazy" /></figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="wrap about-grid">
          <div>
            <h2>{ABOUT.tagline}</h2>
            <div className="tabs" role="tablist">
              {TABS.map(([label], i) => (
                <button key={label} role="tab" aria-selected={i === tab} className={i === tab ? 'on' : ''} onClick={() => setTab(i)}>{label}</button>
              ))}
            </div>
            <div className="tab-body" role="tabpanel"><Body /></div>
            <Link to="/contact-us" className="btn btn-primary">Contact us</Link>
          </div>
          <img className="about-img" src={SITE.aboutImage} alt="Tiranga Electric scooters" loading="lazy" />
        </div>
      </section>

      <QuoteSection />

      <section className="section dealer-cta">
        <div className="wrap cta-row">
          <div>
            <h2>Sell Tiranga in your city</h2>
            <p>Apply to become a dealer, or find the dealer closest to you.</p>
          </div>
          <div className="btn-row">
            <Link to="/dealership" className="btn btn-primary">Become our Dealer</Link>
            <Link to="/find-our-dealer" className="btn btn-outline">Find our Dealer</Link>
          </div>
        </div>
      </section>
    </>
  );
}
