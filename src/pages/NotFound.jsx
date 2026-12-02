import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  useEffect(() => {
    document.title = 'Page Not Found (404) | The Enzo Media';
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex, follow');
    return () => {
      if (robots) robots.setAttribute('content', 'index, follow');
    };
  }, []);

  return (
    <section className="section-breather" style={{ minHeight: '78vh', display: 'flex', alignItems: 'center', paddingTop: '120px' }}>
      <div className="container" style={{ maxWidth: '680px' }}>
        <span className="section-label">Error 404</span>
        <h1 className="section-heading" style={{ fontSize: 'clamp(2.4rem, 5vw, 4.25rem)' }}>
          This page does not exist.
        </h1>
        <p className="section-subcopy" style={{ marginBottom: '2rem' }}>
          The link you followed may be broken or moved. Explore our services, work archive, or head back to the homepage.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
          <Link to="/" className="btn-primary">
            Back to Home →
          </Link>
          <Link to="/services" className="btn-ghost">
            Explore Services
          </Link>
          <Link to="/gallery" className="btn-ghost">
            View Work Archive
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
