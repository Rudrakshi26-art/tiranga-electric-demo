import { SITE } from '../data/site.js';
export default function PageBanner({ title, children }) {
  return (
    <section className="page-banner" style={{ '--banner': `url(${SITE.pageBanner})` }}>
      <div className="wrap"><h1>{title}</h1>{children}</div>
    </section>
  );
}
