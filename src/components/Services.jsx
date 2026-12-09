import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { servicesList } from '../data/servicesData';

const Services = () => {
  return (
    <section
      id="services"
      className="band-light section-breather"
      style={{ borderBottom: '1px solid #E4E4E7' }}
    >
      <div className="container">
        {/* Swiss Header with Top-Right Corner Triangle */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '1rem',
            marginBottom: 'clamp(1.75rem, 3vw, 2.5rem)',
            borderBottom: '1px solid #E4E4E7',
          }}
        >
          <span className="bracket-label" style={{ color: '#D12216' }}>
            [02 · Capabilities · 10 Disciplines]
          </span>
          <span className="swiss-corner-tri" aria-hidden="true" />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
            gap: '2rem',
            alignItems: 'end',
            marginBottom: 'clamp(2.5rem, 4.5vw, 3.75rem)',
          }}
          className="services-editorial-head"
        >
          <div>
            <h2 className="editorial-h2" style={{ color: '#09090B' }}>
              What We <span style={{ color: '#E52B1E' }}>Build &amp; Scale.</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', alignItems: 'flex-start' }}>
            <p className="section-subcopy" style={{ margin: 0 }}>
              Every discipline lives under one roof so your ad hooks, landing pages, brand voice, and shoots speak the same language.
            </p>
            <Link to="/services" className="link-underline">
              Explore Full Directory
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* Exact Tax Invoice / Swiss Rate-Card Table Header */}
        <div
          className="services-table-head"
          aria-hidden="true"
          style={{
            display: 'grid',
            gridTemplateColumns: '64px minmax(0, 1.35fr) minmax(0, 1.45fr) auto',
            gap: '1.5rem',
            alignItems: 'center',
            padding: '0.85rem 1.25rem',
            backgroundColor: '#09090B',
            color: '#FFFFFF',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.74rem',
            fontWeight: 600,
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
          }}
        >
          <span>No.</span>
          <span>Capability</span>
          <span>Scope &amp; Deliverables</span>
          <span>Explore</span>
        </div>

        {/* Pure Swiss Zebra-Striped Invoice Rows — Inverts to Obsidian on Hover */}
        <div style={{ border: '1px solid #E4E4E7', borderTop: 'none' }}>
          {servicesList.map((s) => (
            <Link key={s.id} to={s.path} className="service-index-row">
              <span className="row-num tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                {s.num}
              </span>

              <h3
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.25rem, 1rem + 1.15vw, 1.85rem)',
                  fontWeight: 600,
                  letterSpacing: '-0.028em',
                  color: 'inherit',
                  lineHeight: 1.12,
                }}
              >
                {s.title}
              </h3>

              <span className="row-meta" style={{ fontSize: '0.92rem', lineHeight: 1.5 }}>
                {s.chips.join('  ·  ')}
              </span>

              <ArrowUpRight size={20} className="row-arrow" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .services-editorial-head {
            grid-template-columns: 1fr !important;
          }
          .services-table-head {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;
