import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Search, Menu, X, ArrowRight } from 'lucide-react';
import KeychipLogo from './KeychipLogo';
import { navItems } from '../data/siteData';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setActiveMega(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.hash]);

  const activeMegaItem = navItems.find((item) => item.id === activeMega && item.megaMenu);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setSearchOpen(false);
    navigate(`/services?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
  };

  return (
    <header
      className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}
      onMouseLeave={() => setActiveMega(null)}
    >
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo" aria-label="Keychip Solutions Home">
          <KeychipLogo variant="dark" height={38} />
        </Link>

        <nav className="site-nav" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <div
                key={item.id}
                className="site-nav__item"
                onMouseEnter={() => setActiveMega(item.megaMenu ? item.id : null)}
              >
                <Link
                  to={item.to}
                  className={`site-nav__link ${isActive ? 'site-nav__link--active' : ''}`}
                >
                  <span>{item.label}</span>
                  {item.megaMenu && (
                    <ChevronDown
                      size={15}
                      style={{
                        transform: activeMega === item.id ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                      }}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__icon-btn"
            aria-label="Search Keychip Solutions"
            onClick={() => {
              setActiveMega(null);
              setSearchOpen((prev) => !prev);
            }}
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>

          <Link to="/contact" className="btn-pill btn-pill--primary site-header__cta">
            Contact us
          </Link>

          <button
            type="button"
            className="site-header__mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {activeMegaItem && (
          <motion.div
            className="mega-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="container mega-menu__grid">
              <div className="mega-menu__intro">
                <h3>{activeMegaItem.megaMenu.headline}</h3>
                <p>{activeMegaItem.megaMenu.description}</p>
                <Link
                  to={activeMegaItem.megaMenu.ctaTo}
                  className="btn-pill btn-pill--primary"
                  onClick={() => setActiveMega(null)}
                >
                  <span>{activeMegaItem.megaMenu.ctaLabel}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>

              {activeMegaItem.megaMenu.columns.map((col) => (
                <div key={col.title}>
                  <div className="mega-menu__col-title">{col.title}</div>
                  <ul className="mega-menu__list">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="mega-menu__link"
                          onClick={() => setActiveMega(null)}
                        >
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            className="header-search-bar"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container">
              <form className="header-search-bar__form" onSubmit={handleSearchSubmit}>
                <Search size={18} color="#1D66BA" />
                <input
                  type="text"
                  className="header-search-bar__input"
                  placeholder="Search silicon engineering, verification, embedded systems, or industries..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button type="submit" className="btn-pill btn-pill--primary" style={{ padding: '0.55rem 1.35rem' }}>
                  Search
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {navItems.map((item) => (
              <div key={item.id}>
                <Link
                  to={item.to}
                  className="mobile-drawer__link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{item.label}</span>
                  <ArrowRight size={18} color="#1D66BA" />
                </Link>
                {item.megaMenu && (
                  <div className="mobile-drawer__sub">
                    {item.megaMenu.columns[0].links.slice(0, 4).map((sub) => (
                      <Link
                        key={sub.label}
                        to={sub.to}
                        className="mobile-drawer__sublink"
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div style={{ marginTop: '1rem' }}>
              <Link
                to="/contact"
                className="btn-pill btn-pill--primary"
                style={{ width: '100%' }}
                onClick={() => setMobileOpen(false)}
              >
                Contact us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
