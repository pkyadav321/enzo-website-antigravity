import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer" style={{ borderTop: '3px solid #E52B1E', paddingBottom: '2.25rem' }}>
    <div className="container" style={{ paddingTop: 'clamp(2.5rem, 4.2vw, 3.75rem)' }}>
      {/* Clean Compact Swiss Directory Row — Respects Slide 11 Official EnZo media. Mark */}
      <div className="footer-grid" style={{ paddingBottom: 'clamp(2rem, 3.5vw, 3rem)', borderBottom: '1px solid var(--obsidian-rule)' }}>
        <div>
          <Link to="/" style={{ display: 'inline-flex', marginBottom: '1rem' }} aria-label="The Enzo Media Home">
            <img
              src="/images/logodarktheme/logo.webp"
              alt="The Enzo Media"
              width="64"
              height="38"
              style={{ height: '36px', width: 'auto', objectFit: 'contain' }}
            />
          </Link>
          <p style={{ color: 'var(--ink-light-muted)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 1.25rem', maxWidth: '30ch' }}>
            Growth &amp; creative performance agency scaling brands across Uttar Pradesh &amp; Delhi NCR.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <a href="https://www.instagram.com/theenzomedia" target="_blank" rel="noopener noreferrer" className="link-underline" style={{ fontSize: '0.78rem' }}>
              Instagram ↗
            </a>
            <a href="https://www.facebook.com/theenzomedia" target="_blank" rel="noopener noreferrer" className="link-underline" style={{ fontSize: '0.78rem' }}>
              Facebook ↗
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="bracket-label" style={{ color: '#FFFFFF', margin: '0 0 0.9rem' }}>[Navigation]</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem' }}>
            <li><Link to="/gallery">Work Archive</Link></li>
            <li><Link to="/work">Case Studies</Link></li>
            <li><Link to="/services">All Capabilities</Link></li>
            <li><Link to="/about">Studio</Link></li>
            <li><Link to="/blog">Journal</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="bracket-label" style={{ color: '#FFFFFF', margin: '0 0 0.9rem' }}>[Disciplines]</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem' }}>
            <li><Link to="/services/performance-ads">Performance Ads</Link></li>
            <li><Link to="/google-ads-agency">Google Ads</Link></li>
            <li><Link to="/social-media-marketing">Social Media</Link></li>
            <li><Link to="/services/brand-creative">Brand Identity</Link></li>
            <li><Link to="/services/website-development">Web Development</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="bracket-label" style={{ color: '#FFFFFF', margin: '0 0 0.9rem' }}>[Regional]</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem' }}>
            <li><Link to="/marketing-agency-varanasi">Varanasi</Link></li>
            <li><Link to="/marketing-agency-gonda">Gonda</Link></li>
            <li><Link to="/marketing-agency-ayodhya">Ayodhya</Link></li>
            <li><Link to="/marketing-agency-delhi">Delhi NCR</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="bracket-label" style={{ color: '#FFFFFF', margin: '0 0 0.9rem' }}>[Headquarters]</h3>
          <p style={{ margin: '0 0 0.35rem', color: '#FFFFFF', fontWeight: 600, fontSize: '0.92rem' }}>Varanasi, Uttar Pradesh</p>
          <p style={{ margin: '0 0 0.35rem', color: 'var(--ink-light-muted)', fontSize: '0.88rem' }}>+91 9220797941</p>
          <p style={{ margin: 0, color: 'var(--ink-light-muted)', fontSize: '0.88rem' }}>theenzomedia@gmail.com</p>
        </div>
      </div>

      {/* Exact PPT / A4 Stationery Single-Line Bottom Bar */}
      <div
        style={{
          paddingTop: '1.35rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'var(--ink-light-muted)',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <span>© {new Date().getFullYear()} THE ENZO MEDIA · VARANASI · GONDA · AYODHYA · DELHI NCR</span>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Link to="/privacy-policy" style={{ color: 'var(--ink-light-muted)', textDecoration: 'none' }}>
            Privacy Policy
          </Link>
          <Link to="/terms-and-conditions" style={{ color: 'var(--ink-light-muted)', textDecoration: 'none' }}>
            Terms &amp; Conditions
          </Link>
          <span style={{ color: '#FFFFFF' }}>theenzomedia.com</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
