import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { servicesList } from '../data/servicesData';

const ServicesPage = () => {
  return (
    <div className="sub-page">
      <section className="band-dark section-standard" style={{ borderBottom: '1px solid var(--obsidian-rule)' }}>
        <div className="container">
          <Link to="/" className="back-link">← Back to Home</Link>
          <span className="section-label">Full Capabilities Index (10)</span>
          <h1 className="page-title" style={{ maxWidth: '16ch' }}>
            Every discipline built to <span className="serif-italic text-accent">compound.</span>
          </h1>
          <p className="page-description">
            Select any capability below to view exact deliverables, methodology, and timelines.
          </p>
        </div>
      </section>

      <section className="band-dark section-standard">
        <div className="container">
          <div>
            {servicesList.map((s) => (
              <Link key={s.id} to={s.path} className="service-index-row">
                <span className="row-num tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  {s.num}
                </span>
                <div>
                  <h2 style={{ margin: '0 0 0.35rem', fontSize: 'clamp(1.35rem, 2.2vw, 2.1rem)', fontWeight: 500, color: 'inherit' }}>
                    {s.title}
                  </h2>
                  <p className="row-meta" style={{ margin: 0, fontSize: '0.92rem', maxWidth: '48ch' }}>
                    {s.desc}
                  </p>
                </div>
                <span className="row-meta" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
                  {s.chips.join(' · ')}
                </span>
                <ArrowUpRight size={22} className="row-arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band-light section-standard" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '640px' }}>
          <h2 className="editorial-h2" style={{ marginBottom: '1.25rem' }}>
            Not sure where to <span className="serif-italic text-accent">start?</span>
          </h2>
          <p className="section-subcopy" style={{ margin: '0 auto 2rem' }}>
            Book a free 30-minute audit — we will pinpoint the highest-leverage channel for your current budget.
          </p>
          <Link to="/#contact" className="btn-primary">
            Book a Free Audit ↗
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
