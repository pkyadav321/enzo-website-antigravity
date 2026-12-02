import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const verticals = [
  {
    num: '01',
    sector: 'Education · Gonda & UP',
    title: 'School & Institute Admission Funnels',
    summary: 'Hyper-local Google Search + Meta Lead Forms paired with fast admission pages engineered to fill seasonal seats.',
    cta: '/marketing-agency-gonda',
    ctaLabel: 'Gonda Playbook',
  },
  {
    num: '02',
    sector: 'Real Estate · Ayodhya & NCR',
    title: 'High-Intent Property Site-Visit Campaigns',
    summary: 'Video hooks and WhatsApp-qualified inquiry funnels capturing both outstation investors and local buyers.',
    cta: '/marketing-agency-ayodhya',
    ctaLabel: 'Ayodhya Playbook',
  },
  {
    num: '03',
    sector: 'Jewellery & Fashion · Varanasi',
    title: 'Editorial Print, Hoarding & Social Systems',
    summary: 'Cohesive festive and brand campaigns for established retail names including DRK Jewels, Trueso, and Style Factory.',
    cta: '/gallery',
    ctaLabel: 'Work Archive',
  },
];

const PortfolioMain = () => {
  return (
    <div style={{ paddingTop: '76px' }}>
      <section className="band-dark section-standard" style={{ borderBottom: '1px solid var(--obsidian-rule)' }}>
        <div className="container">
          <Link to="/" className="back-link">← Back to Home</Link>
          <span className="section-label">Case Studies</span>
          <h1 className="page-title">
            Proof over <span className="serif-italic text-accent">promises.</span>
          </h1>
          <p className="page-description">
            Deep identity breakdowns alongside sector playbooks across education, real estate, jewellery, and regional retail.
          </p>
        </div>
      </section>

      <section className="band-light section-breather" style={{ borderBottom: '1px solid var(--bone-rule)' }}>
        <div className="container">
          <div className="work-spread">
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2rem' }}>
              <div>
                <span className="section-label">Featured Brand Identity</span>
                <h2 className="editorial-h2" style={{ marginBottom: '1.25rem' }}>
                  Sambhala <span className="serif-italic text-accent">Orchard &amp; Agro.</span>
                </h2>
                <p className="section-subcopy" style={{ margin: 0 }}>
                  Full visual identity architecture for a heritage organic agricultural brand — custom emblem geometry, bilingual typography, packaging, and guidelines.
                </p>
              </div>
              <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--bone-rule)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-dark-muted)' }}>
                  LOGO · PACKAGING · GUIDELINES
                </span>
                <Link to="/casestudy/sambhala-orchard" className="btn-primary">
                  View Full Case Study
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            <Link
              to="/casestudy/sambhala-orchard"
              style={{
                backgroundColor: 'var(--stone)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'clamp(2.5rem, 6vw, 5rem)',
                minHeight: '360px',
              }}
            >
              <img
                src="/branding/SAMBHALAORCHARD&AGROENGLISHFinal.png"
                alt="Sambhala Orchard & Agro brand identity"
                width="420"
                height="240"
                style={{ width: '82%', maxWidth: '380px', height: 'auto', objectFit: 'contain' }}
              />
            </Link>
          </div>
        </div>
      </section>

      <section className="band-dark section-standard">
        <div className="container">
          <span className="section-label">Active Verticals</span>
          <h2 className="editorial-h2" style={{ marginBottom: '3rem' }}>
            Performance <span className="serif-italic text-accent">playbooks.</span>
          </h2>

          <div>
            {verticals.map((v) => (
              <Link key={v.num} to={v.cta} className="service-index-row">
                <span className="row-num tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                  {v.num}
                </span>
                <div>
                  <div className="row-meta" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', marginBottom: '0.35rem' }}>
                    {v.sector}
                  </div>
                  <h3 style={{ margin: 0, fontSize: 'clamp(1.3rem, 2vw, 1.85rem)', fontWeight: 500, color: 'inherit' }}>
                    {v.title}
                  </h3>
                </div>
                <span className="row-meta" style={{ fontSize: '0.94rem', lineHeight: 1.55 }}>
                  {v.summary}
                </span>
                <ArrowUpRight size={22} className="row-arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .work-spread {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(2rem, 5vw, 4.5rem);
        }
        @media (max-width: 860px) {
          .work-spread {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default PortfolioMain;
