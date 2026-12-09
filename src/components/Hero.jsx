import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, ArrowDown } from 'lucide-react';

const EASE_SWISS = [0.22, 1, 0.36, 1];

const HERO_KPIS = [
  { val: '30+', target: 30, suffix: '+', pad: 0, label: 'Brands Scaled Across India' },
  { val: '02', target: 2, suffix: '', pad: 2, label: 'Core Growth Pillars · Social & E-Com' },
  { val: '7D', target: 7, suffix: 'D', pad: 0, label: 'Fast Listing & Launch Turnaround' },
  { val: '0%', target: 0, suffix: '%', pad: 0, label: 'Commission on Ad Spend' },
];

const AnimatedKpiValue = ({ target, suffix, pad, fallback, prefersReduced }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(fallback);

  useEffect(() => {
    if (prefersReduced || !inView || target === 0) {
      setDisplay(fallback);
      return;
    }

    let rafId = 0;
    const duration = 950;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      const formatted = pad > 0 ? String(current).padStart(pad, '0') : String(current);
      setDisplay(`${formatted}${suffix}`);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(fallback);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target, suffix, pad, fallback, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
};

const Hero = () => {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-scrubbed multi-plane depth
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const plateParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const plateScrollScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.15]);

  // Subtle pointer-reactive studio prism parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 180, damping: 24, mass: 0.45 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 24, mass: 0.45 });
  const glareX = useTransform(springX, [-12, 12], ['20%', '80%']);

  const handleApertureMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * -18);
    pointerY.set(ny * -14);
  };

  const handleApertureLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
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
      {/* UPPER PURE WHITE PLANE — Exact Slide 01 Architectural Composition + Studio Aperture */}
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
            paddingTop: 'clamp(1.45rem, 2.6vw, 2.4rem)',
            paddingBottom: 'clamp(1.45rem, 2.4vw, 2.2rem)',
            gap: 'clamp(1.25rem, 2.2vw, 1.9rem)',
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
              paddingBottom: '0.9rem',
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

          {/* Center Monumental Flush-Left Headline (Exact Slide 01 Lock) + Right Kinetic Studio Column */}
          <div className="hero-swiss-grid" style={{ marginBlock: 'auto', paddingBlock: 'clamp(0.5rem, 1.5vw, 1.25rem)' }}>
            <motion.div style={prefersReduced ? undefined : { y: headlineY }}>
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
            </motion.div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE_SWISS }}
              className="hero-right-col"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                gap: '1.25rem',
                paddingLeft: 'clamp(0rem, 2vw, 2.25rem)',
                borderLeft: '1px solid #E4E4E7',
              }}
            >
              {/* Bespoke Swiss Architectural Studio Aperture — Multi-Plane Depth + Cursor Parallax */}
              <motion.div
                className="hero-studio-aperture"
                onMouseMove={handleApertureMove}
                onMouseLeave={handleApertureLeave}
                initial={
                  prefersReduced
                    ? false
                    : { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.9 }
                }
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.12, ease: EASE_SWISS }}
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16 / 9',
                  maxHeight: 'clamp(142px, 19vh, 204px)',
                  overflow: 'hidden',
                  backgroundColor: '#09090B',
                  border: '1px solid #09090B',
                }}
              >
                <motion.div
                  style={{
                    position: 'absolute',
                    inset: '-10%',
                    x: prefersReduced ? 0 : springX,
                    y: prefersReduced ? 0 : plateParallaxY,
                    scale: prefersReduced ? 1 : plateScrollScale,
                    willChange: 'transform',
                  }}
                >
                  <motion.img
                    src="/images/editorial/hero-prism.webp"
                    alt=""
                    aria-hidden="true"
                    width="1200"
                    height="675"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      y: prefersReduced ? 0 : springY,
                    }}
                  />
                </motion.div>

                {/* Optical Specular Glint Tracking Cursor */}
                {!prefersReduced && (
                  <motion.div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      pointerEvents: 'none',
                      background:
                        'linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)',
                      backgroundSize: '200% 100%',
                      backgroundPositionX: glareX,
                      mixBlendMode: 'screen',
                    }}
                  />
                )}

                {/* Minimal Swiss Architectural Frame Telemetry */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to top, rgba(9,9,11,0.58) 0%, rgba(9,9,11,0.06) 45%, rgba(9,9,11,0.28) 100%)',
                    pointerEvents: 'none',
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: '0.65rem',
                    left: '0.75rem',
                    right: '0.75rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    pointerEvents: 'none',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.64rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.9)',
                    }}
                  >
                    <span className="hero-live-dot" />
                    [OPTICAL · 01]
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.62rem',
                      fontWeight: 600,
                      letterSpacing: '0.09em',
                      color: 'rgba(255,255,255,0.72)',
                    }}
                  >
                    SWISS V4
                  </span>
                </div>

                {/* Bottom Razor Vermilion Rule */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: '2px',
                    background: 'linear-gradient(90deg, #E52B1E 0%, #FF5938 45%, transparent 100%)',
                  }}
                />
              </motion.div>

              <p
                style={{
                  margin: 0,
                  fontSize: 'clamp(0.98rem, 0.93rem + 0.2vw, 1.08rem)',
                  color: '#27272A',
                  lineHeight: 1.58,
                  maxWidth: '44ch',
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
              paddingTop: '0.9rem',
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
              <motion.div
                key={kpi.label}
                className="hero-kpi-cell"
                initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: EASE_SWISS }}
                style={{
                  paddingBlock: 'clamp(1.25rem, 2vw, 1.85rem)',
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
                  <AnimatedKpiValue
                    target={kpi.target}
                    suffix={kpi.suffix}
                    pad={kpi.pad}
                    fallback={kpi.val}
                    prefersReduced={prefersReduced}
                  />
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: 'rgba(255, 255, 255, 0.9)',
                    marginTop: '0.45rem',
                  }}
                >
                  {kpi.label}
                </div>
              </motion.div>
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
        .hero-live-dot {
          width: 6px;
          height: 6px;
          background-color: #E52B1E;
          display: inline-block;
          box-shadow: 0 0 10px rgba(229, 43, 30, 0.95);
          animation: heroDotPulse 2.4s ease-in-out infinite;
        }
        @keyframes heroDotPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.45; transform: scale(0.85); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-live-dot {
            animation: none;
          }
        }
        @media (max-width: 980px) {
          .hero-swiss-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .hero-right-col {
            padding-left: 0 !important;
            border-left: none !important;
            padding-top: 1.25rem;
            border-top: 1px solid #E4E4E7;
          }
          .hero-studio-aperture {
            max-height: 200px !important;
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
            font-size: clamp(2.8rem, 11.8vw, 3.7rem) !important;
            line-height: 0.98 !important;
          }
          .hero-studio-aperture {
            max-height: 175px !important;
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
