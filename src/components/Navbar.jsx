import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { servicesList } from '../data/servicesData';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsServicesOpen(false);
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const closeAll = () => {
    setIsMenuOpen(false);
    setIsServicesOpen(false);
  };

  return (
    <header>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Primary Navigation">
        <div className="navbar-logo">
          <Link to="/" onClick={closeAll} aria-label="The Enzo Media Home" style={{ display: 'inline-flex', alignItems: 'center' }}>
            <img
              src="/images/logolighttheme/logo.png"
              alt="The Enzo Media"
              width="72"
              height="36"
              fetchPriority="high"
              style={{ height: '34px', width: 'auto', objectFit: 'contain' }}
            />
          </Link>
        </div>

        {/* Crisp Swiss Pure-White Desktop Nav */}
        <div className="navbar-links">
          <Link to="/gallery" className={location.pathname === '/gallery' ? 'active-link' : ''}>
            Work
          </Link>
          <Link to="/work" className={location.pathname.startsWith('/work') || location.pathname.startsWith('/casestudy') ? 'active-link' : ''}>
            Case Studies
          </Link>

          <div
            className="nav-dropdown-wrapper"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button
              type="button"
              className="nav-dropdown-trigger"
              aria-expanded={isServicesOpen}
              aria-haspopup="true"
              onClick={() => setIsServicesOpen((v) => !v)}
            >
              <span>Capabilities</span>
              <ChevronDown
                size={14}
                style={{
                  transform: isServicesOpen ? 'rotate(180deg)' : 'rotate(0)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>

            <div className={`nav-dropdown ${isServicesOpen ? 'open' : ''}`} role="menu">
              <Link
                to="/services"
                className="nav-dropdown-item"
                role="menuitem"
                onClick={closeAll}
                style={{
                  color: '#09090B',
                  fontWeight: 600,
                  borderBottom: '1px solid #E4E4E7',
                  marginBottom: '0.25rem',
                  paddingBottom: '0.65rem',
                }}
              >
                <span>All 10 Capabilities</span>
                <span style={{ color: '#D12216' }}>↗</span>
              </Link>
              {servicesList.map((s) => (
                <Link key={s.id} to={s.path} className="nav-dropdown-item" role="menuitem" onClick={closeAll}>
                  <span>{s.title}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', opacity: 0.65 }}>{s.num}</span>
                </Link>
              ))}
            </div>
          </div>

          <Link to="/about" className={location.pathname === '/about' ? 'active-link' : ''}>
            Studio
          </Link>
          <Link to="/blog" className={location.pathname.startsWith('/blog') ? 'active-link' : ''}>
            Journal
          </Link>
        </div>

        {/* Sharp 0px Obsidian Action Button */}
        <div className="nav-actions">
          <Link to="/#contact" className="navbar-cta hide-mobile">
            Start a project ↗
          </Link>

          <button
            type="button"
            className="hamburger-v2"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        className={`sidebar-overlay ${isMenuOpen ? 'show' : ''}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />

      <aside className={`sidebar-nav ${isMenuOpen ? 'open' : ''}`} aria-label="Mobile Navigation">
        <div className="sidebar-links">
          <Link to="/" onClick={closeAll}>Home</Link>
          <Link to="/gallery" onClick={closeAll}>Work</Link>
          <Link to="/work" onClick={closeAll}>Case Studies</Link>

          <div>
            <button
              type="button"
              className="nav-dropdown-trigger"
              aria-expanded={isServicesOpen}
              onClick={() => setIsServicesOpen((v) => !v)}
            >
              <span>Capabilities</span>
              <ChevronDown
                size={18}
                style={{
                  transform: isServicesOpen ? 'rotate(180deg)' : 'rotate(0)',
                  transition: 'transform 0.2s ease',
                }}
              />
            </button>

            {isServicesOpen && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', paddingLeft: '0.75rem', paddingBlock: '0.5rem', borderBottom: '1px solid #E4E4E7' }}>
                <Link to="/services" className="nav-dropdown-item" onClick={closeAll} style={{ color: '#09090B', fontWeight: 600 }}>
                  All 10 Capabilities ↗
                </Link>
                {servicesList.map((s) => (
                  <Link key={s.id} to={s.path} className="nav-dropdown-item" onClick={closeAll}>
                    {s.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/about" onClick={closeAll}>Studio</Link>
          <Link to="/blog" onClick={closeAll}>Journal</Link>

          <Link
            to="/#contact"
            className="btn-primary"
            style={{
              marginTop: '2rem',
              width: '100%',
              backgroundColor: '#09090B',
              borderColor: '#09090B',
              color: '#FFFFFF',
            }}
            onClick={closeAll}
          >
            Start a project ↗
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
