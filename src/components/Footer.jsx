import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="footer">
    <div className="container" style={{ paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
      <div className="footer-grid" style={{ paddingBottom: 'clamp(3rem, 5vw, 4.5rem)', borderBottom: '1px solid var(--obsidian-rule)' }}>
        <div>
          <Link to="/" style={{ display: 'inline-flex', marginBottom: '1.25rem' }} aria-label="The Enzo Media Home">
            <img
              src="/images/logodarktheme/logo.webp"
              alt="The Enzo Media"
              width="55"
              height="34"
              style={{ height: '32px', width: '52px', objectFit: 'contain' }}
            />
          </Link>
          <p style={{ color: 'var(--ink-light-muted)', fontSize: '0.94rem', lineHeight: 1.65, margin: '0 0 1.5rem', maxWidth: '30ch' }}>
            Creative performance studio scaling brands across Uttar Pradesh and Delhi NCR.
          </p>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <a href="https://www.instagram.com/theenzomedia" target="_blank" rel="noopener noreferrer" className="link-underline" style={{ fontSize: '0.85rem' }}>
              Instagram ↗
            </a>
            <a href="https://www.facebook.com/theenzomedia" target="_blank" rel="noopener noreferrer" className="link-underline" style={{ fontSize: '0.85rem' }}>
              Facebook ↗
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="eyebrow" style={{ color: 'var(--ink-light)', margin: '0 0 1.15rem' }}>Navigation</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
            <li><Link to="/gallery">Work Archive</Link></li>
            <li><Link to="/work">Case Studies</Link></li>
            <li><Link to="/services">All Capabilities</Link></li>
            <li><Link to="/about">Studio</Link></li>
            <li><Link to="/blog">Journal</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="eyebrow" style={{ color: 'var(--ink-light)', margin: '0 0 1.15rem' }}>Disciplines</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
            <li><Link to="/services/performance-ads">Performance Ads</Link></li>
            <li><Link to="/google-ads-agency">Google Ads</Link></li>
            <li><Link to="/social-media-marketing">Social Media</Link></li>
            <li><Link to="/services/brand-creative">Brand Identity</Link></li>
            <li><Link to="/services/website-development">Web Development</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="eyebrow" style={{ color: 'var(--ink-light)', margin: '0 0 1.15rem' }}>Regional</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.65rem' }}>
            <li><Link to="/marketing-agency-varanasi">Varanasi (Banaras)</Link></li>
            <li><Link to="/marketing-agency-gonda">Gonda</Link></li>
            <li><Link to="/marketing-agency-ayodhya">Ayodhya</Link></li>
            <li><Link to="/marketing-agency-delhi">Delhi NCR</Link></li>
            <li><Link to="/marketing-agency-prayagraj">Prayagraj</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="eyebrow" style={{ color: 'var(--ink-light)', margin: '0 0 1.15rem' }}>Headquarters</h3>
          <p style={{ margin: '0 0 0.4rem', color: 'var(--ink-light)', fontWeight: 500 }}>Varanasi, Uttar Pradesh</p>
          <p style={{ margin: '0 0 0.4rem', color: 'var(--ink-light-muted)', fontSize: '0.9rem' }}>+91 9220797941</p>
          <p style={{ margin: 0, color: 'var(--ink-light-muted)', fontSize: '0.9rem' }}>theenzomedia@gmail.com</p>
        </div>
      </div>

      {/* Monumental Rejouice-style Wordmark Signature */}
      <div
        aria-hidden="true"
        style={{
          paddingBlock: 'clamp(1.75rem, 3.5vw, 3rem)',
          borderBottom: '1px solid var(--obsidian-rule)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3.2rem, 11.8vw, 11.5rem)',
            fontWeight: 500,
            lineHeight: 0.88,
            letterSpacing: '-0.045em',
            color: 'var(--ink-light)',
            whiteSpace: 'nowrap',
            userSelect: 'none',
          }}
        >
          enzo<span className="serif-italic text-accent">media.</span>
        </div>
      </div>

      <div
        style={{
          paddingTop: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '0.84rem',
          color: 'var(--ink-light-muted)',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <span>© {new Date().getFullYear()} The Enzo Media. All rights reserved.</span>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <Link to="/privacy-policy" style={{ color: 'var(--ink-light-muted)', textDecoration: 'none' }}>
            Privacy Policy
          </Link>
          <Link to="/terms-and-conditions" style={{ color: 'var(--ink-light-muted)', textDecoration: 'none' }}>
            Terms &amp; Conditions
          </Link>
          <span>Varanasi, India</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
