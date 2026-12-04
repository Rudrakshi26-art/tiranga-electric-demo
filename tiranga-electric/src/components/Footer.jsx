import { Link } from 'react-router-dom';
import { SITE } from '../data/site.js';
import { PRODUCTS } from '../data/products.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="tricolor" aria-hidden="true" />
      <div className="wrap footer-grid">
        <div>
          <Link to="/"><img className="footer-logo" src={SITE.logoLight} alt="Tiranga Electric" /></Link>
          <address>
            {SITE.address.map((l) => <span key={l}>{l}<br /></span>)}
          </address>
          <p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />
            <a href={`tel:${SITE.salesTel}`}>{SITE.salesPhone} (Sales)</a><br />
            <a href={`tel:${SITE.serviceTel}`}>{SITE.servicePhone} (Service)</a>
          </p>
        </div>
        <div>
          <h4>Products</h4>
          <ul>{PRODUCTS.map((p) => <li key={p.slug}><Link to={`/product/${p.slug}`}>{p.name}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Dealership</h4>
          <ul>
            <li><Link to="/dealership">Become our Dealer</Link></li>
            <li><Link to="/find-our-dealer">Find our Dealer</Link></li>
          </ul>
          <h4 className="mt">More</h4>
          <ul>
            <li><Link to="/book-a-test-ride">Book a Test Ride</Link></li>
            <li><Link to="/request-a-quote">Request a Quote</Link></li>
            <li><Link to="/contact-us">Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-base">
        <span>Copyright Reserved by <b>Tiranga Electric</b></span>
        <span>Developed By <a href="https://leenstech.com">Leens Tech</a></span>
      </div>
      <a className="wa-float" href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.2.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4Z"/></svg>
      </a>
    </footer>
  );
}
