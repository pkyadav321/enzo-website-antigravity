import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { servicesList } from '../data/servicesData';

const EASE_SWISS = [0.22, 1, 0.36, 1];

const SERVICE_PLATE_MAP = {
  'performance-ads': '/images/editorial/service-performance-ads.webp',
  'social-media': '/images/editorial/service-social-media.webp',
  'high-converting-video': '/images/editorial/service-high-converting-video.webp',
  'conversion-web-design': '/images/editorial/service-conversion-web-design.webp',
  'brand-creative': '/images/editorial/service-brand-creative.webp',
  'commercial-photography': '/images/editorial/service-commercial-photography.webp',
  'ai-product-imagery': '/images/editorial/service-ai-product-imagery.webp',
  'ooh-advertising': '/images/editorial/service-ooh-advertising.webp',
  'ecommerce-listing': '/images/editorial/service-ecommerce-listing.webp',
  'website-development': '/images/editorial/service-website-development.webp',
};

const CARD_W = 312;
const CARD_H = 266;
const MotionLink = motion.create ? motion.create(Link) : motion(Link);

const Services = () => {
  const prefersReduced = useReducedMotion();
  const tableRef = useRef(null);
  const [hoveredService, setHoveredService] = useState(null);
  const [canHover, setCanHover] = useState(false);

  // Cursor-tracked spring coordinates inside the Services table container
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 260, damping: 28, mass: 0.48 });
  const smoothY = useSpring(rawY, { stiffness: 260, damping: 28, mass: 0.48 });
  const xVelocity = useVelocity(smoothX);
  const cardTilt = useTransform(xVelocity, [-1200, 0, 1200], [-5.5, 0, 5.5]);
  const smoothTilt = useSpring(cardTilt, { stiffness: 220, damping: 26 });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (min-width: 960px)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  // Preload lightweight WebP hover plates as soon as user enters the Services table
  const preloadedRef = useRef(false);
  const preloadPlates = () => {
    if (preloadedRef.current || typeof window === 'undefined') return;
    preloadedRef.current = true;
    Object.values(SERVICE_PLATE_MAP).forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  };

  const handleTableMove = (e) => {
    if (!canHover || prefersReduced || !tableRef.current) return;
    const rect = tableRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    // Position smartly to the right of cursor, flipping left near the right edge
    const preferRight = relX + 34 + CARD_W < rect.width - 12;
    const targetX = preferRight
      ? relX + 34
      : Math.max(12, relX - CARD_W - 28);
    const targetY = Math.max(
      8,
      Math.min(rect.height - CARD_H - 8, relY - CARD_H * 0.46)
    );

    rawX.set(targetX);
    rawY.set(targetY);
  };

  const handleTableEnter = (e) => {
    preloadPlates();
    handleTableMove(e);
  };

  return (
    <section
      id="services"
      className="band-light section-breather"
      style={{ borderBottom: '1px solid #E4E4E7', position: 'relative' }}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
              <Link to="/services" className="link-underline">
                Explore Full Directory
                <ArrowUpRight size={15} />
              </Link>
              <span
                className="services-hover-hint"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: '#71717A',
                }}
              >
                [Hover Any Row to Preview Studio Plate]
              </span>
            </div>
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

        {/* Pure Swiss Zebra-Striped Invoice Rows + Cursor-Tracked Floating Visual Plate */}
        <div
          ref={tableRef}
          onMouseEnter={handleTableEnter}
          onMouseMove={handleTableMove}
          onMouseLeave={() => setHoveredService(null)}
          style={{
            position: 'relative',
            border: '1px solid #E4E4E7',
            borderTop: 'none',
          }}
        >
          {servicesList.map((s, idx) => {
            const plateSrc = SERVICE_PLATE_MAP[s.id];
            return (
              <MotionLink
                key={s.id}
                to={s.path}
                className="service-index-row"
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.34, delay: Math.min(idx * 0.025, 0.2), ease: EASE_SWISS }}
                onMouseEnter={() => canHover && setHoveredService(s)}
                onFocus={() => canHover && setHoveredService(s)}
              >
                <span className="row-num-wrap">
                  <span className="row-num tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                    {s.num}
                  </span>
                  {/* Compact sharp studio thumb shown ONLY on touch/narrow viewports */}
                  {plateSrc && (
                    <img
                      src={plateSrc}
                      alt=""
                      aria-hidden="true"
                      width="680"
                      height="510"
                      loading="lazy"
                      decoding="async"
                      className="service-mobile-thumb"
                    />
                  )}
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
              </MotionLink>
            );
          })}

          {/* Desktop Floating Cursor-Following Studio Visual Plate */}
          {canHover && !prefersReduced && (
            <AnimatePresence>
              {hoveredService && SERVICE_PLATE_MAP[hoveredService.id] && (
                <motion.div
                  aria-hidden="true"
                  className="service-floating-plate"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.22, ease: EASE_SWISS }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: `${CARD_W}px`,
                    x: smoothX,
                    y: smoothY,
                    rotate: smoothTilt,
                    pointerEvents: 'none',
                    zIndex: 30,
                    backgroundColor: '#09090B',
                    border: '1px solid #09090B',
                    boxShadow: '0 28px 60px rgba(9, 9, 11, 0.34), 0 0 0 1px rgba(255, 255, 255, 0.14)',
                    overflow: 'hidden',
                    willChange: 'transform',
                  }}
                >
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '4 / 3',
                      overflow: 'hidden',
                      backgroundColor: '#09090B',
                    }}
                  >
                    <AnimatePresence mode="sync">
                      <motion.img
                        key={hoveredService.id}
                        src={SERVICE_PLATE_MAP[hoveredService.id]}
                        alt=""
                        width="680"
                        height="510"
                        initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.09 }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.36, ease: EASE_SWISS }}
                        style={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </AnimatePresence>
                  </div>

                  {/* Crisp Swiss Metadata Bar */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.55rem 0.75rem',
                      backgroundColor: '#09090B',
                      borderTop: '2px solid #E52B1E',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.67rem',
                        fontWeight: 600,
                        letterSpacing: '0.09em',
                        textTransform: 'uppercase',
                        color: '#FFFFFF',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      [{hoveredService.num} · {hoveredService.title}]
                    </span>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.64rem',
                        fontWeight: 600,
                        color: '#FF5938',
                        flexShrink: 0,
                      }}
                    >
                      VIEW ↗
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>

      <style>{`
        .row-num-wrap {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.35rem;
        }
        .service-mobile-thumb {
          display: none;
          width: 48px;
          aspect-ratio: 4 / 3;
          height: auto;
          object-fit: cover;
          border: 1px solid #D4D4D8;
          background-color: #09090B;
          flex-shrink: 0;
        }
        @media (max-width: 959px) {
          .services-hover-hint {
            display: none !important;
          }
          .service-mobile-thumb {
            display: block;
          }
        }
        @media (max-width: 860px) {
          .services-editorial-head {
            grid-template-columns: 1fr !important;
          }
          .services-table-head {
            display: none !important;
          }
          #services .service-index-row {
            grid-template-columns: 54px minmax(0, 1fr) 24px !important;
            grid-template-rows: auto auto;
            align-items: start;
          }
          #services .service-index-row .row-num-wrap {
            grid-column: 1;
            grid-row: 1 / span 2;
          }
          #services .service-index-row h3 {
            grid-column: 2;
            grid-row: 1;
          }
          #services .service-index-row .row-arrow {
            grid-column: 3;
            grid-row: 1;
            justify-self: end;
            margin-top: 0.2rem;
          }
          #services .service-index-row .row-meta {
            grid-column: 2 / -1;
            grid-row: 2;
            margin-top: 0.25rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Services;
