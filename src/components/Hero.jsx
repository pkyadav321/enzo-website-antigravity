import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const Hero = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="band-dark hero-section"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        paddingTop: 'clamp(5.5rem, 6.2vw, 6.75rem)',
        paddingBottom: 'clamp(2.25rem, 3.8vw, 3.5rem)',
        position: 'relative',
      }}
    >
      <div
        className="container hero-inner"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 'clamp(1.75rem, 3.5vw, 3rem)',
        }}
      >
        {/* Top Editorial Masthead Meta */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem 1rem',
            paddingBottom: '1.15rem',
            borderBottom: '1px solid var(--obsidian-rule)',
          }}
        >
          <span className="eyebrow">Creative Performance Agency</span>
          <span className="eyebrow">Varanasi · Gonda · Ayodhya · Delhi NCR</span>
        </motion.div>

        {/* Centerpiece Masked Line-by-Line Editorial Headline */}
        <div className="hero-headline-wrap" style={{ marginBlock: 'auto', paddingBlock: 'clamp(1rem, 2.5vw, 2.25rem)' }}>
          <h1
            className="hero-h1"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3.25rem, 1.35rem + 6.4vw, 7.6rem)',
              fontWeight: 500,
              lineHeight: 0.94,
              letterSpacing: '-0.038em',
              color: 'var(--ink-light)',
              margin: 0,
              maxWidth: '14ch',
            }}
          >
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.06em' }}>
              <motion.span
                style={{ display: 'block' }}
                initial={prefersReduced ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.72, ease: EASE_EDITORIAL }}
              >
                We build brands
              </motion.span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.08em' }}>
              <motion.span
                style={{ display: 'block' }}
                initial={prefersReduced ? false : { y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.72, delay: 0.09, ease: EASE_EDITORIAL }}
              >
                that{' '}
                <span className="serif-italic text-accent" style={{ fontSize: '1.08em' }}>
                  outperform.
                </span>
              </motion.span>
            </span>
          </h1>
        </div>

        {/* Bottom Architectural Footer Bar of Hero */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: EASE_EDITORIAL }}
          className="hero-bottom-bar"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.45fr) minmax(0, 1fr) auto',
            gap: 'clamp(1.25rem, 3vw, 3rem)',
            alignItems: 'end',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--obsidian-rule)',
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 'clamp(1rem, 0.94rem + 0.25vw, 1.15rem)',
              color: 'var(--ink-light-muted)',
              lineHeight: 1.6,
              maxWidth: '46ch',
            }}
          >
            Strategy, film, brand identity, and tracked Meta &amp; Google campaigns engineered to turn attention into compounding revenue.
          </p>

          <div
            className="hero-meta-stats"
            style={{
              display: 'flex',
              gap: 'clamp(1.25rem, 2.5vw, 2.5rem)',
              flexWrap: 'wrap',
            }}
          >
            {[
              { val: '50+', label: 'Brands' },
              { val: '3×', label: 'Avg ROI' },
              { val: '04', label: 'Hubs' },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="tabular-nums"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(1.75rem, 2.4vw, 2.35rem)',
                    lineHeight: 1,
                    color: 'var(--ink-light)',
                  }}
                >
                  {s.val}
                </div>
                <div className="eyebrow" style={{ marginTop: '0.3rem', fontSize: '0.72rem' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book a Free Audit
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="link-underline"
              onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Selected Work
              <ArrowDown size={15} aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .hero-bottom-bar {
            grid-template-columns: 1fr !important;
            gap: 1.45rem !important;
          }
        }
        @media (max-width: 640px) {
          .hero-section {
            padding-top: 5.25rem !important;
            padding-bottom: 2.5rem !important;
          }
          .hero-h1 {
            font-size: clamp(3.35rem, 13vw, 4.35rem) !important;
            line-height: 0.96 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
