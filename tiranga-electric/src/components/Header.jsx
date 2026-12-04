
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SITE } from '../data/site.js';
import { PRODUCTS } from '../data/products.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const overHero = pathname === '/' && !scrolled;

  const toggleDropdown = (name) => {
    setActiveDropdown((current) => (current === name ? null : name));
  };

  return (
    <header
      className={`site-header ${overHero ? 'over-hero' : ''} ${
        scrolled ? 'scrolled' : ''
      }`}
    >
      <div className="wrap header-row">
        {/* Logo */}
        <Link
          to="/"
          className="brand"
          aria-label="Tiranga Electric home"
          onClick={() => setOpen(false)}
        >
          <img src={SITE.logo} alt="Tiranga Autotech India" />
        </Link>

        {/* Mobile menu button */}
        <button
          className={`menu-btn ${open ? 'active' : ''}`}
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Navigation */}
        <nav id="nav" className={`nav ${open ? 'open' : ''}`}>
          <NavLink to="/" end>
            Home
          </NavLink>

          {/* Products Dropdown */}
          <div
            className={`has-sub ${
              activeDropdown === 'products' ? 'dropdown-open' : ''
            }`}
          >
            <button
              type="button"
              className="sub-toggle"
              aria-expanded={activeDropdown === 'products'}
              onClick={() => toggleDropdown('products')}
            >
              Products
              <span className="dropdown-arrow">⌄</span>
            </button>

            <div className="sub">
              {PRODUCTS.map((product) => (
                <Link
                  key={product.slug}
                  to={`/product/${product.slug}`}
                  onClick={() => {
                    setOpen(false);
                    setActiveDropdown(null);
                  }}
                >
                  {product.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Dealership Dropdown */}
          <div
            className={`has-sub ${
              activeDropdown === 'dealership' ? 'dropdown-open' : ''
            }`}
          >
            <button
              type="button"
              className="sub-toggle"
              aria-expanded={activeDropdown === 'dealership'}
              onClick={() => toggleDropdown('dealership')}
            >
              Dealership
              <span className="dropdown-arrow">⌄</span>
            </button>

            <div className="sub">
              <Link
                to="/dealership"
                onClick={() => {
                  setOpen(false);
                  setActiveDropdown(null);
                }}
              >
                Become Our Dealer
              </Link>

              <Link
                to="/find-our-dealer"
                onClick={() => {
                  setOpen(false);
                  setActiveDropdown(null);
                }}
              >
                Find Our Dealer
              </Link>
            </div>
          </div>

          <NavLink to="/contact-us">Contact</NavLink>

          {/* Phone */}
          <a className="phone" href={`tel:${SITE.salesTel}`}>
            {SITE.salesPhone}
          </a>

          {/* CTA */}
          <Link
            className="btn btn-primary btn-sm header-cta"
            to="/book-a-test-ride"
          >
            Book a Test Ride
            <span className="cta-arrow">↗</span>
          </Link>
        </nav>
      </div>

      {/* Indian tricolor accent */}
      <div className="tricolor" aria-hidden="true" />
    </header>
  );
}
