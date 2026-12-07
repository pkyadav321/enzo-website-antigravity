import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const StickyMobileCTA = () => {
  const [visible, setVisible] = useState(false);
  const [contactInView, setContactInView] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const contactEl = document.getElementById('contact');
    if (!contactEl || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        setContactInView(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.12 }
    );

    observer.observe(contactEl);
    return () => observer.disconnect();
  }, []);

  if (!visible || contactInView) return null;

  return (
    <div className="mobile-sticky-cta" role="region" aria-label="Quick Contact Actions">
      <Link
        to="/#contact"
        className="btn-primary"
        style={{
          minHeight: '44px',
          padding: '0.6rem 1rem',
          fontSize: '0.78rem',
          backgroundColor: '#D12216',
          borderColor: '#D12216',
          color: '#FFFFFF',
        }}
      >
        Start a project ↗
      </Link>
      <a
        href="https://wa.me/919220797941?text=Hi%20EnZo%20Media%2C%20I%20would%20like%20to%20discuss%20a%20project."
        target="_blank"
        rel="noopener noreferrer"
        className="btn-ghost"
        style={{
          minHeight: '44px',
          padding: '0.6rem 1rem',
          fontSize: '0.78rem',
          color: '#FFFFFF',
          borderColor: 'rgba(255, 255, 255, 0.34)',
        }}
      >
        WhatsApp
      </a>
    </div>
  );
};

export default StickyMobileCTA;
