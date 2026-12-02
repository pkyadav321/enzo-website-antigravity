import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { servicesList } from '../data/servicesData';

const Services = () => {
  return (
    <section id="services" className="band-dark section-breather">
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
            gap: '2rem',
            alignItems: 'end',
            marginBottom: 'clamp(3rem, 5vw, 4.5rem)',
          }}
          className="services-editorial-head"
        >
          <div>
            <span className="section-label">Capabilities (10)</span>
            <h2 className="editorial-h2">
              What we <span className="serif-italic text-accent">do.</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'flex-start' }}>
            <p className="section-subcopy" style={{ margin: 0 }}>
              Every discipline lives under one roof so your ad hooks, landing pages, brand voice, and shoots speak the same language.
            </p>
            <Link to="/services" className="link-underline">
              Explore Full Directory
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* Pure Full-Width Editorial Hairline Index — ZERO SaaS Cards, ZERO Icon Boxes, ZERO Pill Chips */}
        <div>
          {servicesList.map((s) => (
            <Link key={s.id} to={s.path} className="service-index-row">
              <span className="row-num tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                {s.num}
              </span>

              <h3
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.35rem, 1rem + 1.4vw, 2.25rem)',
                  fontWeight: 500,
                  letterSpacing: '-0.025em',
                  color: 'inherit',
                  lineHeight: 1.12,
                }}
              >
                {s.title}
              </h3>

              <span className="row-meta" style={{ fontSize: '0.94rem', lineHeight: 1.5 }}>
                {s.chips.join('  ·  ')}
              </span>

              <ArrowUpRight size={22} className="row-arrow" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .services-editorial-head {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;
