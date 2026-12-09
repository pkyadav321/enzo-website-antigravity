import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

const EASE_SWISS = [0.22, 1, 0.36, 1];

const HERO_KPIS = [
  { val: '30+', label: 'Brands Scaled Across India' },
  { val: '02', label: 'Core Growth Pillars · Social & E-Com' },
  { val: '7D', label: 'Fast Listing & Launch Turnaround' },
  { val: '0%', label: 'Commission on Ad Spend' },
];

const Hero = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="band-light hero-swiss-section"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: '76px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* UPPER PURE WHITE PLANE — Exact Slide 01 Architectural Composition */}
      <div
        className="hero-upper-plane"
        style={{
          flex: 1,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FFFFFF',
        }}
      >
        <div
          className="container"
          style={{
            flex: 1,
            position: 'relative',
            zIndex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            paddingTop: 'clamp(1.65rem, 3vw, 2.75rem)',
            paddingBottom: 'clamp(1.65rem, 2.8vw, 2.5rem)',
            gap: 'clamp(1.5rem, 2.8vw, 2.25rem)',
          }}
        >
          {/* Top Swiss Bracket Meta Row + Corner Triangle */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, ease: EASE_SWISS }}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem 1.25rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid #E4E4E7',
            }}
          >
            <span className="bracket-label" style={{ color: '#D12216' }}>
              [Growth Agency · 2026]
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <span className="bracket-label hero-cities-label" style={{ color: '#52525B' }}>
                Varanasi · Gonda · Ayodhya · Delhi NCR
              </span>
              <span className="swiss-corner-tri" aria-hidden="true" />
            </div>
          </motion.div>

          {/* Center Monumental Flush-Left Headline (Exact Slide 01 Lock) + Right Action Column */}
          <div className="hero-swiss-grid" style={{ marginBlock: 'auto', paddingBlock: 'clamp(0.75rem, 2vw, 1.75rem)' }}>
            <div>
              <h1
                className="hero-h1"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(3.1rem, 1.35rem + 5.2vw, 6.2rem)',
                  fontWeight: 700,
                  lineHeight: 0.96,
                  letterSpacing: '-0.044em',
                  color: '#09090B',
                  margin: 0,
                }}
              >
                <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.05em' }}>
                  <motion.span
                    style={{ display: 'block' }}
                    initial={prefersReduced ? false : { y: '104%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.65, ease: EASE_SWISS }}
                  >
                    Grow Your Brand.
                  </motion.span>
                </span>
                <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em' }}>
                  <motion.span
                    style={{ display: 'block', color: '#E52B1E' }}
                    initial={prefersReduced ? false : { y: '104%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.65, delay: 0.08, ease: EASE_SWISS }}
                  >
                    Sell More.
                  </motion.span>
                </span>
              </h1>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE_SWISS }}
              className="hero-right-col"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                gap: '1.5rem',
                paddingLeft: 'clamp(0rem, 2vw, 2.25rem)',
                borderLeft: '1px solid #E4E4E7',
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: 'clamp(1rem, 0.94rem + 0.22vw, 1.12rem)',
                  color: '#27272A',
                  lineHeight: 1.62,
                  maxWidth: '42ch',
                }}
              >
                Social media, performance ads, brand identity, and Amazon &amp; Flipkart A+ creative engineered to turn attention into measurable revenue.
              </p>

              <div className="hero-cta-group" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-primary hero-cta-btn"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Book a Free Audit
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="btn-ghost hero-cta-btn"
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Selected Work
                  <ArrowDown size={15} aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Swiss Metadata Hairline Bar (Matches Slide 01 Two Core Pillars) */}
          <div
            className="hero-meta-strip"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.5rem 1.5rem',
              paddingTop: '1rem',
              borderTop: '1px solid #E4E4E7',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <span className="bracket-label" style={{ color: '#09090B', fontSize: '0.73rem' }}>
                [Social + Performance Ads]
              </span>
              <span className="bracket-label" style={{ color: '#52525B', fontSize: '0.73rem' }}>
                [E-Commerce · Amazon &amp; Flipkart A+]
              </span>
              <span className="bracket-label" style={{ color: '#52525B', fontSize: '0.73rem' }}>
                [Brand Identity · Web · Shoots]
              </span>
            </div>
            <span className="bracket-label" style={{ color: '#D12216', fontSize: '0.73rem' }}>
              [0% Commission on Ad Spend]
            </span>
          </div>
        </div>
      </div>

      {/* LOWER FULL-BLEED LUMINOUS OBSIDIAN-TO-VERMILION KPI STRIP (Exact Slide 01 Bottom Band) */}
      <div
        className="luminous-zone hero-luminous-strip"
        style={{
          borderTop: '1px solid #09090B',
          borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        }}
      >
        <div className="container">
          <div className="hero-kpi-grid">
            {HERO_KPIS.map((kpi, idx) => (
              <div
                key={kpi.label}
                className="hero-kpi-cell"
                style={{
                  paddingBlock: 'clamp(1.35rem, 2.2vw, 2rem)',
                  paddingRight: '1.25rem',
                  paddingLeft: idx === 0 ? 0 : 'clamp(0rem, 1.8vw, 1.75rem)',
                  borderLeft: idx === 0 ? 'none' : '1px solid rgba(255, 255, 255, 0.16)',
                }}
              >
                <div
                  className="tabular-nums"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2.15rem, 1.5rem + 2.2vw, 3.35rem)',
                    fontWeight: 700,
                    lineHeight: 0.96,
                    letterSpacing: '-0.04em',
                    color: '#FFFFFF',
                  }}
                >
                  {kpi.val}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: 'rgba(255, 255, 255, 0.9)',
                    marginTop: '0.5rem',
                  }}
                >
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .hero-swiss-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.95fr);
          gap: clamp(2rem, 4vw, 4rem);
          align-items: end;
        }
        .hero-kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
        @media (max-width: 980px) {
          .hero-swiss-grid {
            grid-template-columns: 1fr;
            gap: 1.75rem;
          }
          .hero-right-col {
            padding-left: 0 !important;
            border-left: none !important;
            padding-top: 1.25rem;
            border-top: 1px solid #E4E4E7;
          }
          .hero-kpi-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .hero-kpi-cell {
            padding-left: 0 !important;
            border-left: none !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.14);
          }
          .hero-kpi-cell:nth-child(even) {
            padding-left: 1.25rem !important;
            border-left: 1px solid rgba(255, 255, 255, 0.14) !important;
          }
          .hero-kpi-cell:nth-last-child(-n+2) {
            border-bottom: none;
          }
        }
        @media (max-width: 640px) {
          .hero-cities-label {
            display: none !important;
          }
          .hero-h1 {
            font-size: clamp(2.85rem, 12vw, 3.8rem) !important;
            line-height: 0.98 !important;
          }
          .hero-cta-group {
            flex-direction: column;
            align-items: stretch !important;
          }
          .hero-cta-btn {
            width: 100%;
          }
          .hero-meta-strip {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
