import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

const EASE_SWISS = [0.22, 1, 0.36, 1];

const WEEKS = [
  {
    num: '01',
    weekTag: 'WEEK 01',
    daysTag: '[Days 01–07]',
    title: 'Planning & Audit',
    stageLabel: 'BLUEPRINT & DIAGNOSTIC LOCK',
    img: '/images/editorial/process-w1.webp',
    alt: 'Swiss studio architectural blueprint glass plates and vermilion laser alignment representing Week 01 Planning and Audit',
    items: [
      'Deep ad account, website & Google Maps leak audit',
      'Competitor & regional audience mapping',
      'Monthly content & campaign calendar lock',
    ],
    gate: 'GATE · STRATEGY APPROVAL',
  },
  {
    num: '02',
    weekTag: 'WEEK 02',
    daysTag: '[Days 08–14]',
    title: 'Creation & Shoots',
    stageLabel: 'OPTICAL STUDIO & CREATIVE BUILD',
    img: '/images/editorial/process-w2.webp',
    alt: 'Matte black cinema prime lens and glowing vermilion glass prism representing Week 02 Creation and Shoots',
    items: [
      'Hook scripting, product/AI shoots & studio design',
      'Landing page conversion polish & pixel setup',
      'Client review batch before a rupee is spent',
    ],
    gate: 'GATE · CREATIVE SIGN-OFF',
  },
  {
    num: '03',
    weekTag: 'WEEK 03',
    daysTag: '[Days 15–21]',
    title: 'Publishing & Launch',
    stageLabel: 'MULTI-CHANNEL DISTRIBUTION ARRAY',
    img: '/images/editorial/process-w3.webp',
    alt: 'Architectural array of frosted glass slabs backlit by a vermilion beam representing Week 03 Publishing and Launch',
    items: [
      'Structured Meta, Google & Reels rollouts',
      'WhatsApp & lead-form routing verification',
      'Daily CPL & hook-rate monitoring',
    ],
    gate: 'GATE · LIVE TRACKING',
  },
  {
    num: '04',
    weekTag: 'WEEK 04',
    daysTag: '[Days 22–28]',
    title: 'Review & Scale',
    stageLabel: 'COMPOUNDING SCALE & ROI PROOF',
    img: '/images/editorial/process-w4.webp',
    alt: 'Four ascending dark anodized monoliths with vermilion edge light representing Week 04 Review and Scale',
    items: [
      'Cut non-performing creatives early',
      'Double down on winning offers & audiences',
      'Transparent monthly ROI & next-cycle roadmap',
    ],
    gate: 'GATE · ROI REPORT',
  },
];

const Process = () => {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef(null);
  const [scrollWeek, setScrollWeek] = useState(0);
  const [pinnedWeek, setPinnedWeek] = useState(null);
  const [hoverWeek, setHoverWeek] = useState(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 72%', 'end 62%'],
  });

  // Scroll-scrubbed inner parallax inside the cinema viewport
  const stageParallaxY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const laserScaleX = useTransform(scrollYProgress, [0.05, 0.92], [0.06, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (prefersReduced) return;
    const idx = Math.min(3, Math.max(0, Math.floor(v * 4)));
    setScrollWeek((prev) => (prev !== idx ? idx : prev));
  });

  const activeIdx = hoverWeek !== null ? hoverWeek : pinnedWeek !== null ? pinnedWeek : scrollWeek;
  const activeWeek = WEEKS[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="process"
      className="band-light"
      style={{ borderBottom: '1px solid #E4E4E7' }}
    >
      {/* Pure White Header Block */}
      <div className="container" style={{ paddingTop: 'clamp(4rem, 6vw, 6rem)', paddingBottom: 'clamp(2rem, 3.5vw, 2.75rem)' }}>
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
            [04 · 28-Day Operating Cycle]
          </span>
          <span className="swiss-corner-tri" aria-hidden="true" />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
        >
          <h2 className="editorial-h2" style={{ color: '#09090B' }}>
            How Every Month <span style={{ color: '#E52B1E' }}>Runs.</span>
          </h2>
          <p className="section-subcopy" style={{ margin: 0, maxWidth: '42ch' }}>
            Zero bloated retainers or guesswork. A disciplined 4-week operating rhythm with clear approval gates every single cycle.
          </p>
        </div>

        {/* Scroll-Scrubbed 4-Stage Architectural Visual Viewport */}
        <div
          className="process-cinema-stage"
          style={{
            position: 'relative',
            marginTop: 'clamp(2rem, 3.2vw, 2.75rem)',
            height: 'clamp(220px, 30vw, 370px)',
            backgroundColor: '#09090B',
            border: '1px solid #09090B',
            overflow: 'hidden',
          }}
        >
          <motion.div
            style={{
              position: 'absolute',
              inset: '-10% 0',
              y: prefersReduced ? 0 : stageParallaxY,
              willChange: 'transform',
            }}
          >
            <AnimatePresence mode="sync">
              <motion.img
                key={activeWeek.num}
                src={activeWeek.img}
                alt={activeWeek.alt}
                width="1100"
                height="619"
                loading="lazy"
                decoding="async"
                initial={
                  prefersReduced
                    ? false
                    : { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.07 }
                }
                animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.62, ease: EASE_SWISS }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                }}
              />
            </AnimatePresence>
          </motion.div>

          {/* Editorial Readability Scrim */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(to top, rgba(9,9,11,0.9) 0%, rgba(9,9,11,0.28) 48%, rgba(9,9,11,0.45) 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* Top-Left Live Stage Counter & Top-Right Stage Selector Ticks */}
          <div
            style={{
              position: 'absolute',
              top: '1rem',
              left: '1.25rem',
              right: '1.25rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
              zIndex: 2,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 'clamp(0.62rem, 1.8vw, 0.72rem)',
                fontWeight: 600,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.9)',
                backgroundColor: 'rgba(9,9,11,0.68)',
                padding: '0.28rem 0.6rem',
                border: '1px solid rgba(255,255,255,0.18)',
              }}
            >
              [{activeWeek.weekTag} · {activeWeek.stageLabel}]
            </span>

            <span
              className="tabular-nums"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.09em',
                color: '#FFFFFF',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {activeWeek.num} / 04
            </span>
          </div>

          {/* Bottom HUD Caption synced to Active Week */}
          <div
            style={{
              position: 'absolute',
              bottom: '1.15rem',
              left: '1.25rem',
              right: '1.25rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '0.75rem 1.5rem',
              zIndex: 2,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  color: '#FF5938',
                  marginBottom: '0.25rem',
                }}
              >
                {activeWeek.daysTag}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.35rem, 1rem + 1.5vw, 2.15rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.03em',
                  color: '#FFFFFF',
                  lineHeight: 1.05,
                }}
              >
                {activeWeek.title}
              </div>
            </div>

            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.09em',
                color: 'rgba(255,255,255,0.88)',
                borderLeft: '2px solid #E52B1E',
                paddingLeft: '0.75rem',
              }}
            >
              {activeWeek.gate}
            </span>
          </div>
        </div>

        {/* Mobile/Tablet Quick Stage Switcher (touch-safe 44px buttons) */}
        <div className="process-mobile-tabs" role="tablist" aria-label="Operating cycle weeks">
          {WEEKS.map((w, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={w.num}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setPinnedWeek(idx)}
                style={{
                  minHeight: '44px',
                  border: '1px solid #09090B',
                  backgroundColor: isActive ? '#09090B' : '#FFFFFF',
                  color: isActive ? '#FFFFFF' : '#09090B',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease, color 0.2s ease',
                }}
              >
                W{w.num}
              </button>
            );
          })}
        </div>
      </div>

      {/* Exact Slide 04 Full-Bleed Luminous Timeline Rail — Live Scroll Laser Fill + Clickable Nodes */}
      <div
        className="luminous-zone process-rail-band"
        style={{
          borderTop: '1px solid #09090B',
          borderBottom: '1px solid #09090B',
          paddingBlock: 'clamp(1.45rem, 2.2vw, 2rem)',
        }}
      >
        <div className="container" style={{ position: 'relative' }}>
          {/* Base Track */}
          <div
            className="process-rail-line"
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '50%',
              left: 'clamp(1.25rem, 0.6rem + 3vw, 3.75rem)',
              right: 'clamp(1.25rem, 0.6rem + 3vw, 3.75rem)',
              height: '2px',
              backgroundColor: 'rgba(255, 255, 255, 0.22)',
              transform: 'translateY(-50%)',
              zIndex: 0,
              overflow: 'hidden',
            }}
          >
            {/* Scroll-Driven Luminous White/Vermilion Laser Progress Fill */}
            <motion.div
              style={{
                width: '100%',
                height: '100%',
                transformOrigin: 'left center',
                scaleX: prefersReduced
                  ? 1
                  : pinnedWeek !== null || hoverWeek !== null
                    ? (activeIdx + 1) / 4
                    : laserScaleX,
                background: 'linear-gradient(90deg, #FFFFFF 0%, #FF8A65 70%, #FFFFFF 100%)',
              }}
            />
          </div>

          <div className="process-rail-nodes" style={{ position: 'relative', zIndex: 1 }}>
            {WEEKS.map((w, idx) => {
              const isActive = idx === activeIdx;
              const isReached = idx <= activeIdx;
              return (
                <button
                  key={w.num}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setPinnedWeek(pinnedWeek === idx ? null : idx)}
                  onMouseEnter={() => setHoverWeek(idx)}
                  onMouseLeave={() => setHoverWeek(null)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    paddingLeft: idx === 0 ? 0 : 'clamp(1.25rem, 2vw, 1.85rem)',
                    paddingRight: 'clamp(1.25rem, 2vw, 1.85rem)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span
                    className="tabular-nums"
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '50%',
                      backgroundColor: isActive ? '#E52B1E' : '#FFFFFF',
                      color: isActive ? '#FFFFFF' : '#09090B',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      border: isActive
                        ? '2px solid #FFFFFF'
                        : isReached
                          ? '2px solid rgba(255, 255, 255, 0.85)'
                          : '2px solid rgba(255, 255, 255, 0.35)',
                      transform: isActive ? 'scale(1.08)' : 'scale(1)',
                      transition: 'transform 0.25s ease, background-color 0.25s ease, color 0.25s ease',
                    }}
                  >
                    {w.num}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      color: '#FFFFFF',
                      backgroundColor: isActive ? '#09090B' : 'rgba(9, 9, 11, 0.56)',
                      padding: '0.3rem 0.68rem',
                      border: isActive
                        ? '1px solid #FFFFFF'
                        : '1px solid rgba(255, 255, 255, 0.22)',
                      transition: 'background-color 0.25s ease, border-color 0.25s ease',
                    }}
                  >
                    {w.weekTag}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4 Crisp Pure-White Swiss Columns Divided by 1px Hairlines */}
      <div className="container" style={{ paddingBottom: 'clamp(4rem, 6vw, 6rem)' }}>
        <div className="process-editorial-grid">
          {WEEKS.map((w, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.article
                key={w.num}
                className="process-week-col"
                onMouseEnter={() => setHoverWeek(idx)}
                onMouseLeave={() => setHoverWeek(null)}
                onClick={() => setPinnedWeek(idx)}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE_SWISS }}
                style={{
                  position: 'relative',
                  padding: 'clamp(2rem, 3vw, 2.75rem) clamp(1.25rem, 2vw, 1.85rem)',
                  paddingLeft: idx === 0 ? 0 : 'clamp(1.25rem, 2vw, 1.85rem)',
                  borderLeft: idx === 0 ? 'none' : '1px solid #E4E4E7',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.75rem',
                  cursor: 'pointer',
                  backgroundColor: isActive ? '#FAFAFB' : '#FFFFFF',
                  transition: 'background-color 0.28s ease',
                }}
              >
                {/* Razor Active Top Accent Bar */}
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: isActive ? '#E52B1E' : 'transparent',
                    transition: 'background-color 0.25s ease',
                  }}
                />

                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      letterSpacing: '0.06em',
                      color: '#D12216',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {w.daysTag}
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.3rem, 1.15rem + 0.6vw, 1.6rem)',
                      fontWeight: 700,
                      color: '#09090B',
                      margin: '0 0 1.25rem',
                      letterSpacing: '-0.025em',
                    }}
                  >
                    {w.title}
                  </h3>

                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                    {w.items.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.6rem',
                          fontSize: '0.93rem',
                          lineHeight: 1.55,
                          color: '#27272A',
                        }}
                      >
                        <span aria-hidden="true" style={{ color: '#E52B1E', fontWeight: 700, lineHeight: 1.4 }}>
                          ■
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid #E4E4E7',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    color: isActive ? '#09090B' : '#52525B',
                    transition: 'color 0.25s ease',
                  }}
                >
                  {w.gate}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <style>{`
        .process-rail-nodes,
        .process-editorial-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
        .process-mobile-tabs {
          display: none;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.5rem;
          margin-top: 0.85rem;
        }
        @media (max-width: 1024px) {
          .process-rail-band {
            display: none;
          }
          .process-mobile-tabs {
            display: grid;
          }
          .process-editorial-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            border-top: 1px solid #E4E4E7;
          }
          .process-week-col {
            border-left: none !important;
            border-bottom: 1px solid #E4E4E7;
            padding-left: 0.75rem !important;
            padding-right: 0.75rem !important;
          }
          .process-week-col:nth-child(even) {
            border-left: 1px solid #E4E4E7 !important;
            padding-left: 1.25rem !important;
          }
        }
        @media (max-width: 640px) {
          .process-editorial-grid {
            grid-template-columns: 1fr;
          }
          .process-week-col:nth-child(even) {
            border-left: none !important;
            padding-left: 0.75rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Process;
