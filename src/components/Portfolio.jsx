import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from 'framer-motion';
import { X, ArrowUpRight, ArrowLeft, ArrowRight, Layers } from 'lucide-react';

const CAMPAIGNS = [
  {
    num: '01',
    shortName: 'DRK Jewels',
    client: 'DRK Jewels',
    ghostWord: 'DRK JEWELS',
    ghostSize: 'clamp(4.2rem, 10.6vw, 11.4rem)',
    ghostTracking: '-0.03em',
    italicTag: 'Fine Jewellery Editorial',
    discipline: 'Art Direction · Festive Campaigns · Paid Social',
    sector: 'Fine Jewellery',
    city: 'Varanasi',
    year: '2026',
    orientation: 'portrait',
    ambientGlow: 'rgba(214, 168, 84, 0.17)',
    accent: '#E3B964',
    summary: 'Turning traditional jewellery gifting into intimate, scroll-stopping visual cinema across Meta & print.',
    shots: [
      {
        src: '/images/socialmediacreativ/Artboard 7.webp',
        label: 'Every Gift, A Memory — Hero Macro',
        alt: 'DRK Jewels Every Gift A Memory macro diamond ring editorial campaign',
      },
      {
        src: '/images/socialmediacreativ/Artboard 2 (2).webp',
        label: 'Ring Box Gifting Reveal',
        alt: 'DRK Jewels luxury ring box gifting reveal campaign creative',
      },
      {
        src: '/images/socialmediacreativ/Artboard 4.webp',
        label: 'Heirloom Festive Bracelet',
        alt: 'DRK Jewels gold bracelet mother daughter festive campaign',
      },
      {
        src: '/images/socialmediacreativ/Artboard 1 (3).webp',
        label: 'Festive Diamond Earrings Portrait',
        alt: 'DRK Jewels festive diamond earrings portrait editorial',
      },
    ],
  },
  {
    num: '02',
    shortName: 'Ganesha Palace',
    client: 'Shree Ganesha Palace',
    ghostWord: 'GANESHA PALACE',
    ghostSize: 'clamp(2.9rem, 7.6vw, 8.2rem)',
    ghostTracking: '-0.035em',
    italicTag: 'Heritage Print Monograph',
    discipline: 'Print Monograph · Brand Collateral · 1916 Café',
    sector: 'Heritage Hospitality',
    city: 'Varanasi',
    year: '2026',
    orientation: 'landscape',
    ambientGlow: 'rgba(206, 122, 78, 0.19)',
    accent: '#E29268',
    summary: 'A century-old Kashi heritage property reimagined through tactile print spreads and warm editorial restraint.',
    shots: [
      {
        src: '/images/Brochuredesign/FRONT COVEER.webp',
        label: 'Heritage Monograph Front Cover',
        alt: 'Shree Ganesha Palace heritage hotel brochure cover design',
      },
      {
        src: '/images/Brochuredesign/Cafe.webp',
        label: '1916 Café Culinary Menu Spread',
        alt: '1916 Cafe culinary spread inside Shree Ganesha Palace brochure',
      },
      {
        src: '/images/Brochuredesign/CUltural and thaoght full.webp',
        label: 'Create Memories That Last Spread',
        alt: 'Shree Ganesha Palace thoughtful amenities editorial print spread',
      },
      {
        src: '/images/Brochuredesign/COVERS.webp',
        label: 'Full Front & Back Cover Wrap',
        alt: 'Shree Ganesha Palace full front and back brochure cover wrap',
      },
      {
        src: '/images/Brochuredesign/1 N 2.webp',
        label: 'Opening Heritage Welcome Spread',
        alt: 'Shree Ganesha Palace opening heritage welcome spread',
      },
      {
        src: '/images/Brochuredesign/5 n 6.webp',
        label: 'Deluxe & Family Suites Spread',
        alt: 'Shree Ganesha Palace rooms and suites architectural brochure spread',
      },
    ],
  },
  {
    num: '03',
    shortName: 'Omana',
    client: 'Omana Fine Jewellery',
    ghostWord: 'OMANA',
    ghostSize: 'clamp(4.8rem, 13.5vw, 14.6rem)',
    ghostTracking: '0.18em',
    italicTag: 'Surreal Luxury Direction',
    discipline: 'Surreal Art Direction · Launch Visuals · Social',
    sector: 'Luxury Jewellery',
    city: 'Global Series',
    year: '2026',
    orientation: 'portrait',
    ambientGlow: 'rgba(232, 92, 46, 0.18)',
    accent: '#FF6A3D',
    summary: 'Monumental architectural surrealism placing fine diamond silhouettes against iconic global skylines.',
    shots: [
      {
        src: '/images/socialmediacreativ/6 (1).webp',
        label: 'Timeless Sparkle — Brooklyn Dusk',
        alt: 'Omana Fine Jewellery diamond ring sunset Brooklyn Bridge surreal campaign',
      },
      {
        src: '/images/socialmediacreativ/2 (1).webp',
        label: 'Freedom in Every Curve',
        alt: 'Omana Fine Jewellery diamond ring encircling Statue of Liberty campaign',
      },
      {
        src: '/images/socialmediacreativ/8 (1).webp',
        label: 'Luxury Just Landed',
        alt: 'Omana Fine Jewellery parachute diamond ring skyline campaign',
      },
      {
        src: '/images/socialmediacreativ/1 (1).webp',
        label: 'Crowning Icons — Empire State',
        alt: 'Omana Fine Jewellery ring around Empire State Building twilight campaign',
      },
      {
        src: '/images/socialmediacreativ/3 (1).webp',
        label: 'Skyline Sparkle Earrings',
        alt: 'Omana Fine Jewellery diamond earrings towering over city skyline',
      },
      {
        src: '/images/socialmediacreativ/4 (1).webp',
        label: 'Luxury On Air — Grand Arrival',
        alt: 'Omana Fine Jewellery helicopter grand arrival jewellery visual',
      },
    ],
  },
  {
    num: '04',
    shortName: 'Summit Wires',
    client: 'Summit Wires',
    ghostWord: 'SUMMIT WIRES',
    ghostSize: 'clamp(3.3rem, 8.8vw, 9.5rem)',
    ghostTracking: '-0.025em',
    italicTag: 'Industrial Performance',
    discipline: 'Product Performance Ads · Dealer Trust · Paid Media',
    sector: 'Industrial & Electrical',
    city: 'North India',
    year: '2026',
    orientation: 'portrait',
    ambientGlow: 'rgba(46, 152, 104, 0.17)',
    accent: '#4AC28B',
    summary: 'Elevating industrial copper cables into high-trust, conversion-driven regional campaigns for dealers & homes.',
    shots: [
      {
        src: '/images/socialmediacreativ/Artboard 1 (2).webp',
        label: 'Shuruaat Bhi, Supply Bhi Solid',
        alt: 'Summit Wires copper cable industrial product performance ad',
      },
      {
        src: '/images/socialmediacreativ/Artboard 2 (1).webp',
        label: '99.9% Vishwas Har Connection Mein',
        alt: 'Summit Wires family home safety emotional performance ad',
      },
    ],
  },
  {
    num: '05',
    shortName: 'Style Factory',
    client: 'Style Factory',
    ghostWord: 'STYLE FACTORY',
    ghostSize: 'clamp(3.1rem, 8.2vw, 8.9rem)',
    ghostTracking: '-0.03em',
    italicTag: 'Ethnic Fashion Direction',
    discipline: 'Fashion Art Direction · Lookbook · Festive Launch',
    sector: 'Ethnic Fashion Retail',
    city: 'North India',
    year: '2026',
    orientation: 'portrait',
    ambientGlow: 'rgba(64, 158, 182, 0.17)',
    accent: '#63C2D8',
    summary: 'Editorial movement and draped-fabric storytelling crafted to stop social feeds and drive festive store visits.',
    shots: [
      {
        src: '/images/socialmediacreativ/Artboard 1 (5).webp',
        label: 'Nazakat in Every Thread',
        alt: 'Style Factory Nazakat ethnic fashion draped fabric campaign',
      },
      {
        src: '/images/socialmediacreativ/Artboard 1 (4).webp',
        label: 'Midnight Elegance Festive Launch',
        alt: 'Style Factory Midnight Elegance festive gown collection launch',
      },
    ],
  },
];

const EASE_CINEMA = [0.22, 1, 0.36, 1];
const AUTOPLAY_MS = 5600;

const deckVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir > 0 ? 120 : -120,
    scale: 0.9,
    rotateY: dir > 0 ? 22 : -22,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotateY: 0,
    transition: { duration: 0.62, ease: EASE_CINEMA },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir > 0 ? -120 : 120,
    scale: 0.88,
    rotateY: dir > 0 ? -22 : 22,
    transition: { duration: 0.38, ease: EASE_CINEMA },
  }),
};

const Portfolio = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [stageHovered, setStageHovered] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerShotIdx, setDrawerShotIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const [isDesktop, setIsDesktop] = useState(typeof window !== 'undefined' ? window.innerWidth >= 1024 : true);
  const sectionRef = useRef(null);
  const touchStartX = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* Detect when Portfolio is visible to drive auto-play reel cleanly */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Auto-advance cinema reel when visible, unhovered & drawer closed */
  const autoPlayActive = inView && !stageHovered && !drawerOpen && !prefersReduced;
  useEffect(() => {
    if (!autoPlayActive) return undefined;
    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % CAMPAIGNS.length);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [autoPlayActive, activeIdx]);

  const current = CAMPAIGNS[activeIdx];
  const isLandscape = current.orientation === 'landscape';
  const hasThreeShots = current.shots.length >= 3;

  /* Scroll-Driven Editorial Parallax */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const scrollGhostX = useTransform(scrollYProgress, [0, 1], [-48, 48]);
  const scrollDeckY = useTransform(scrollYProgress, [0, 0.5, 1], [32, 0, -24]);

  /* 3D Perspective Tilt & Multi-Depth Mouse Parallax Physics */
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20, mass: 0.42 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20, mass: 0.42 });

  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const ghostShiftX = useTransform(smoothX, [-0.5, 0.5], [28, -28]);
  const combinedGhostX = useTransform([ghostShiftX, scrollGhostX], ([mx, sx]) => mx + sx);
  const spotlightShiftX = useTransform(smoothX, [-0.5, 0.5], [-90, 90]);
  const spotlightShiftY = useTransform(smoothY, [-0.5, 0.5], [-55, 55]);
  const sheenBg = useTransform(
    [smoothX, smoothY],
    ([vx, vy]) =>
      `radial-gradient(circle at ${50 + vx * 65}% ${50 + vy * 65}%, rgba(255,255,255,0.2), transparent 56%)`
  );

  const handleStageMouseMove = (e) => {
    if (prefersReduced || !isDesktop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleStageMouseLeave = () => {
    setStageHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const goTo = (nextIdx) => {
    const normalized = (nextIdx + CAMPAIGNS.length) % CAMPAIGNS.length;
    if (normalized === activeIdx) return;
    setDirection(nextIdx > activeIdx ? 1 : -1);
    setActiveIdx(normalized);
  };

  const openDrawer = (shotIndex = 0) => {
    setDrawerShotIdx(shotIndex);
    setDrawerOpen(true);
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
      if (e.key === 'ArrowRight') setDrawerShotIdx((i) => (i + 1) % current.shots.length);
      if (e.key === 'ArrowLeft') setDrawerShotIdx((i) => (i - 1 + current.shots.length) % current.shots.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, current.shots.length]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 42) {
      goTo(activeIdx + (dx < 0 ? 1 : -1));
    }
  };

  const activeShot = current.shots[drawerShotIdx] || current.shots[0];

  /* Computed 3D Wing Transforms — Fan Out Dynamically on Hover & Switch */
  const leftWingAnim = isDesktop
    ? {
        x: isLandscape
          ? stageHovered && !prefersReduced ? '-68%' : '-56%'
          : stageHovered && !prefersReduced ? '-86%' : '-72%',
        y: stageHovered && !prefersReduced ? 6 : 18,
        rotateY: isLandscape ? 20 : stageHovered && !prefersReduced ? 26 : 20,
        rotateZ: isLandscape ? -4 : stageHovered && !prefersReduced ? -7 : -4.5,
        scale: stageHovered && !prefersReduced ? 0.82 : 0.76,
      }
    : {
        x: '-26%',
        y: 10,
        rotateY: 12,
        rotateZ: -4.5,
        scale: 0.84,
      };

  const rightWingAnim = isDesktop
    ? hasThreeShots
      ? {
          x: isLandscape
            ? stageHovered && !prefersReduced ? '68%' : '56%'
            : stageHovered && !prefersReduced ? '86%' : '72%',
          y: stageHovered && !prefersReduced ? 6 : 18,
          rotateY: isLandscape ? -20 : stageHovered && !prefersReduced ? -26 : -20,
          rotateZ: isLandscape ? 4 : stageHovered && !prefersReduced ? 7 : 4.5,
          scale: stageHovered && !prefersReduced ? 0.82 : 0.76,
        }
      : {
          /* Balanced 2-shot sculptural composition (centered pair weight) */
          x: stageHovered && !prefersReduced ? '49%' : '38%',
          y: stageHovered && !prefersReduced ? 8 : 18,
          rotateY: stageHovered && !prefersReduced ? -18 : -13,
          rotateZ: stageHovered && !prefersReduced ? 6.5 : 4,
          scale: stageHovered && !prefersReduced ? 0.88 : 0.82,
        }
    : {
        x: '26%',
        y: 10,
        rotateY: -12,
        rotateZ: 4.5,
        scale: 0.84,
      };

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="cinema-portfolio-section swiss-grid-dark"
      aria-label="Selected Work Cinema Showcase"
      style={{
        backgroundColor: '#09090B',
        color: 'var(--ink-light)',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid var(--obsidian-rule)',
      }}
    >
      {/* Layer 0: Dynamic Cursor-Tracking & Breathing Brand Spotlight */}
      <motion.div
        aria-hidden="true"
        animate={{
          background: `radial-gradient(ellipse 58% 54% at 50% 48%, ${current.ambientGlow}, rgba(9, 9, 11, 0) 74%)`,
          scale: prefersReduced ? 1 : [1, 1.07, 1],
        }}
        transition={{
          background: { duration: 0.75, ease: EASE_CINEMA },
          scale: { duration: 7.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        style={{
          position: 'absolute',
          inset: '-10%',
          x: isDesktop && !prefersReduced ? spotlightShiftX : 0,
          y: isDesktop && !prefersReduced ? spotlightShiftY : 0,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Main Cinema Theater Layout */}
      <div className="container cinema-theater-frame" style={{ position: 'relative', zIndex: 2 }}>
        {/* LAYER 1: Top Cinema Header & Interactive Brand Rail + Live Auto-Play Laser Bar */}
        <div className="cinema-top-rail" style={{ position: 'relative' }}>
          <div className="cinema-top-meta-row">
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.65rem' }}>
              <span className="bracket-label" style={{ color: 'var(--accent-on-dark)' }}>
                [01 · Selected Work]
              </span>
              {/* Swiss Split-Flap Vertical Odometer Counter */}
              <span
                style={{
                  display: 'inline-block',
                  overflow: 'hidden',
                  height: '1.25rem',
                  verticalAlign: 'bottom',
                }}
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.span
                    key={current.num}
                    custom={direction}
                    initial={prefersReduced ? { opacity: 0 } : { y: direction > 0 ? '110%' : '-110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { y: direction > 0 ? '-110%' : '110%', opacity: 0 }}
                    transition={{ duration: 0.34, ease: EASE_CINEMA }}
                    className="tabular-nums"
                    style={{
                      display: 'inline-block',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                      fontSize: '1.2rem',
                      color: 'var(--ink-light)',
                      lineHeight: 1.05,
                    }}
                  >
                    {current.num}
                  </motion.span>
                </AnimatePresence>
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-light-muted)' }}>
                / 0{CAMPAIGNS.length}
              </span>
            </div>

            <Link to="/gallery" className="link-underline cinema-archive-mobile">
              Archive (30+)
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>

          {/* 5-Campaign Instant Switcher Rail (Right-Edge Gradient Mask on Mobile) */}
          <nav aria-label="Featured campaigns" className="cinema-brand-tabs">
            {CAMPAIGNS.map((camp, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={camp.num}
                  type="button"
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => goTo(idx)}
                  className={`cinema-tab-btn ${isActive ? 'is-active' : ''}`}
                >
                  <span className="tabular-nums" style={{ opacity: isActive ? 1 : 0.55 }}>
                    {camp.num}
                  </span>
                  <span>{camp.shortName}</span>
                  {isActive && (
                    <motion.span
                      layoutId="cinemaTabUnderline"
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: -1,
                        height: '2px',
                        backgroundColor: '#E52B1E',
                      }}
                      transition={{ duration: 0.32, ease: EASE_CINEMA }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="cinema-archive-desktop">
            <Link to="/gallery" className="link-underline">
              Full Archive (30+)
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <span className="swiss-corner-tri is-light" aria-hidden="true" />
          </div>

          {/* Live Vermilion Auto-Play Progress Hairline (Pauses on Hover / Drawer) */}
          {autoPlayActive && (
            <motion.div
              key={`progress-${activeIdx}`}
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: -1,
                height: '1px',
                backgroundColor: '#E52B1E',
                transformOrigin: 'left center',
                pointerEvents: 'none',
              }}
            />
          )}
        </div>

        {/* LAYER 2: Center Interactive 3D Depth Stage + Scroll-Parallax Kinetic Ghost Wordmark */}
        <div
          className="cinema-stage-arena"
          onMouseEnter={() => setStageHovered(true)}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Giant Kinetic Background Typography Gliding with Scroll + Pointer Parallax */}
          <div aria-hidden="true" className="cinema-ghost-backdrop">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.ghostWord}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -24, scale: 1.03 }}
                transition={{ duration: 0.55, ease: EASE_CINEMA }}
                style={{
                  x: prefersReduced ? 0 : isDesktop ? combinedGhostX : scrollGhostX,
                  fontSize: current.ghostSize,
                  letterSpacing: current.ghostTracking,
                }}
                className="cinema-ghost-word"
              >
                {current.ghostWord}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 3D Perspective Deck Container with Scroll Elevation */}
          <motion.div
            className="cinema-perspective-wrap"
            style={{ y: prefersReduced ? 0 : scrollDeckY }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.num}
                custom={direction}
                variants={prefersReduced ? undefined : deckVariants}
                initial={prefersReduced ? { opacity: 0 } : 'enter'}
                animate={prefersReduced ? { opacity: 1 } : 'center'}
                exit={prefersReduced ? { opacity: 0 } : 'exit'}
                style={{
                  rotateX: prefersReduced || !isDesktop ? 0 : stageRotateX,
                  rotateY: prefersReduced || !isDesktop ? 0 : stageRotateY,
                  transformStyle: 'preserve-3d',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: '100%',
                }}
              >
                {/* Wing Plate LEFT — Staggered Spring Fan-Out from Behind Center Card */}
                {hasThreeShots && (
                  isDesktop ? (
                    <motion.button
                      type="button"
                      onClick={() => openDrawer(1)}
                      aria-label={`Inspect ${current.client}: ${current.shots[1].label}`}
                      className={`cinema-wing-card cinema-wing-left ${isLandscape ? 'is-landscape' : ''} ${stageHovered ? 'is-stage-hovered' : ''}`}
                      initial={prefersReduced ? false : { x: '0%', y: 24, rotateY: 0, rotateZ: 0, scale: 0.72 }}
                      animate={leftWingAnim}
                      transition={{ type: 'spring', stiffness: 155, damping: 22, delay: stageHovered ? 0 : 0.08 }}
                      style={{ translateZ: -70 }}
                    >
                      <img
                        src={current.shots[1].src}
                        alt={current.shots[1].alt}
                        width={isLandscape ? '640' : '480'}
                        height={isLandscape ? '480' : '600'}
                        loading="eager"
                        decoding="async"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </motion.button>
                  ) : (
                    <motion.div
                      aria-hidden="true"
                      className={`cinema-wing-card cinema-wing-left ${isLandscape ? 'is-landscape' : ''}`}
                      initial={prefersReduced ? false : { x: '0%', y: 16, rotateY: 0, rotateZ: 0, scale: 0.78 }}
                      animate={leftWingAnim}
                      transition={{ duration: 0.55, delay: 0.08, ease: EASE_CINEMA }}
                      style={{ translateZ: -70 }}
                    >
                      <img
                        src={current.shots[1].src}
                        alt=""
                        width={isLandscape ? '640' : '480'}
                        height={isLandscape ? '480' : '600'}
                        loading="eager"
                        decoding="async"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </motion.div>
                  )
                )}

                {/* Wing Plate RIGHT — Staggered Spring Fan-Out */}
                {current.shots.length >= 2 && (
                  isDesktop ? (
                    <motion.button
                      type="button"
                      onClick={() => openDrawer(hasThreeShots ? 2 : 1)}
                      aria-label={`Inspect ${current.client}: ${current.shots[hasThreeShots ? 2 : 1].label}`}
                      className={`cinema-wing-card cinema-wing-right ${isLandscape ? 'is-landscape' : ''} ${stageHovered ? 'is-stage-hovered' : ''}`}
                      initial={prefersReduced ? false : { x: '0%', y: 24, rotateY: 0, rotateZ: 0, scale: 0.72 }}
                      animate={rightWingAnim}
                      transition={{ type: 'spring', stiffness: 155, damping: 22, delay: stageHovered ? 0 : 0.14 }}
                      style={{ translateZ: -65 }}
                    >
                      <img
                        src={current.shots[hasThreeShots ? 2 : 1].src}
                        alt={current.shots[hasThreeShots ? 2 : 1].alt}
                        width={isLandscape ? '640' : '480'}
                        height={isLandscape ? '480' : '600'}
                        loading="eager"
                        decoding="async"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </motion.button>
                  ) : (
                    <motion.div
                      aria-hidden="true"
                      className={`cinema-wing-card cinema-wing-right ${isLandscape ? 'is-landscape' : ''}`}
                      initial={prefersReduced ? false : { x: '0%', y: 16, rotateY: 0, rotateZ: 0, scale: 0.78 }}
                      animate={rightWingAnim}
                      transition={{ duration: 0.55, delay: 0.14, ease: EASE_CINEMA }}
                      style={{ translateZ: -65 }}
                    >
                      <img
                        src={current.shots[hasThreeShots ? 2 : 1].src}
                        alt=""
                        width={isLandscape ? '640' : '480'}
                        height={isLandscape ? '480' : '600'}
                        loading="eager"
                        decoding="async"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                    </motion.div>
                  )
                )}

                {/* CENTER HERO 3D PLATE — Subtle Suspended Levitation + Hover Lift */}
                <motion.button
                  type="button"
                  onClick={() => openDrawer(0)}
                  aria-label={`Open ${current.client} full campaign (${current.shots.length} creatives)`}
                  className={`cinema-hero-card ${isLandscape ? 'is-landscape' : ''}`}
                  animate={{
                    scale: stageHovered && isDesktop && !prefersReduced ? 1.03 : 1,
                    x: isDesktop && !hasThreeShots ? '-22%' : '0%',
                    y: !prefersReduced && !stageHovered ? [0, -6, 0] : 0,
                    rotateZ: isDesktop && !hasThreeShots ? -1.8 : 0,
                  }}
                  transition={{
                    scale: { duration: 0.4, ease: EASE_CINEMA },
                    x: { duration: 0.45, ease: EASE_CINEMA },
                    rotateZ: { duration: 0.45, ease: EASE_CINEMA },
                    y: !prefersReduced && !stageHovered
                      ? { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.35, ease: EASE_CINEMA },
                  }}
                  style={{ translateZ: 55 }}
                >
                  <motion.img
                    src={current.shots[0].src}
                    alt={current.shots[0].alt}
                    width={isLandscape ? '800' : '640'}
                    height={isLandscape ? '600' : '800'}
                    loading="eager"
                    decoding="async"
                    initial={prefersReduced ? false : { scale: 1.09 }}
                    animate={{ scale: stageHovered && isDesktop && !prefersReduced ? 1.04 : 1 }}
                    transition={{ duration: 0.72, ease: EASE_CINEMA }}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />

                  {/* Subtle Specular Optical Sheen Tracking Pointer Angle */}
                  {!prefersReduced && isDesktop && (
                    <motion.span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: sheenBg,
                        opacity: stageHovered ? 1 : 0,
                        transition: 'opacity 0.35s ease',
                        pointerEvents: 'none',
                      }}
                    />
                  )}

                  {/* Desktop Hover-Only Corner Badge — Zero Occlusion on Artwork at Rest or Mobile */}
                  {isDesktop && (
                    <span
                      aria-hidden="true"
                      className="cinema-shot-chip"
                      style={{
                        opacity: stageHovered ? 1 : 0,
                        transform: stageHovered ? 'translateY(0)' : 'translateY(-4px)',
                        transition: 'opacity 0.24s ease, transform 0.24s ease',
                      }}
                    >
                      <Layers size={12} />
                      {String(current.shots.length).padStart(2, '0')} SHOTS · OPEN ↗
                    </span>
                  )}
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* LAYER 3: Ultra-Minimal Single-Line Architectural Footer with Masked Slide Reveal */}
        <div className="cinema-minimal-footer">
          <div className="cinema-minimal-left" style={{ overflow: 'hidden' }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.num}
                custom={direction}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: direction > 0 ? 18 : -18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: direction > 0 ? -18 : 18 }}
                transition={{ duration: 0.34, ease: EASE_CINEMA }}
                className="cinema-minimal-title-row"
              >
                <h2 className="cinema-client-title">{current.client}</h2>
                <span aria-hidden="true" className="cinema-minimal-slash">/</span>
                <span className="cinema-minimal-meta">
                  {current.sector} · {current.city}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="cinema-minimal-actions">
            <button
              type="button"
              className="cinema-open-link cinema-open-btn"
              onClick={() => openDrawer(0)}
            >
              View Campaign ({String(current.shots.length).padStart(2, '0')})
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <button
                type="button"
                onClick={() => goTo(activeIdx - 1)}
                aria-label="Previous campaign"
                className="cinema-arrow-btn cinema-arrow-minimal"
              >
                <ArrowLeft size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIdx + 1)}
                aria-label="Next campaign"
                className="cinema-arrow-btn cinema-arrow-minimal"
              >
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* OPAQUE SPLIT-THEATER CAMPAIGN DOSSIER DRAWER (66% Art Canvas + 34% Agency Dossier Rail) */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${current.client} campaign gallery`}
            onClick={() => setDrawerOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 2000,
              backgroundColor: 'rgba(7, 7, 6, 0.99)',
              backdropFilter: 'blur(20px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'clamp(0.75rem, 2vw, 1.75rem)',
            }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.28, ease: EASE_CINEMA }}
              className="cinema-drawer-shell"
            >
              {/* Left 66%: Pure Darkroom Artwork Stage */}
              <div className="cinema-drawer-canvas">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeShot.src}
                    src={activeShot.src}
                    alt={activeShot.alt}
                    width={isLandscape ? '800' : '640'}
                    height={isLandscape ? '600' : '800'}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.26, ease: EASE_CINEMA }}
                    style={{
                      maxHeight: '76vh',
                      maxWidth: '100%',
                      width: 'auto',
                      objectFit: 'contain',
                      boxShadow: '0 28px 70px rgba(0, 0, 0, 0.72)',
                    }}
                  />
                </AnimatePresence>
              </div>

              {/* Right 34%: Editorial Campaign Dossier Rail + Proportional Thumbnails */}
              <div className="cinema-drawer-rail">
                {/* Rail Top Controls */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid var(--obsidian-rule)' }}>
                  <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-light-muted)' }}>
                    SHOT {String(drawerShotIdx + 1).padStart(2, '0')} / {String(current.shots.length).padStart(2, '0')}
                  </span>

                  <div style={{ display: 'flex', gap: '0.45rem' }}>
                    <button
                      type="button"
                      onClick={() => setDrawerShotIdx((i) => (i - 1 + current.shots.length) % current.shots.length)}
                      aria-label="Previous creative"
                      className="cinema-arrow-btn cinema-arrow-sm"
                    >
                      <ArrowLeft size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDrawerShotIdx((i) => (i + 1) % current.shots.length)}
                      aria-label="Next creative"
                      className="cinema-arrow-btn cinema-arrow-sm"
                    >
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      aria-label="Close campaign drawer"
                      className="cinema-arrow-btn cinema-arrow-sm"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Campaign Metadata & Story */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingBlock: '1.25rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: current.accent }}>
                    {current.sector} · {current.city} · {current.year}
                  </span>
                  <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 2.1vw, 2rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.08, color: 'var(--ink-light)' }}>
                    {current.client}
                  </h3>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '1.05rem', color: '#E4E4E7' }}>
                    {activeShot.label}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--ink-light-muted)' }}>
                    {current.summary}
                  </p>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-light-muted)', paddingTop: '0.65rem', borderTop: '1px solid var(--obsidian-rule)' }}>
                    SCOPE · {current.discipline}
                  </div>
                </div>

                {/* Proportional Thumbnail Selector Grid (Object-Top Framing — Zero Cropped Heads) */}
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.08em', color: 'var(--ink-light-muted)', marginBottom: '0.6rem', textTransform: 'uppercase' }}>
                    Campaign Frames ({current.shots.length})
                  </div>
                  <div className="cinema-drawer-thumbs">
                    {current.shots.map((shot, sIdx) => {
                      const selected = sIdx === drawerShotIdx;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setDrawerShotIdx(sIdx)}
                          aria-label={`View ${shot.label}`}
                          style={{
                            aspectRatio: isLandscape ? '4 / 3' : '4 / 5',
                            padding: 0,
                            border: selected ? '2px solid var(--accent-on-dark)' : '1px solid var(--obsidian-rule-strong)',
                            opacity: selected ? 1 : 0.52,
                            background: '#070706',
                            cursor: 'pointer',
                            overflow: 'hidden',
                            transition: 'opacity 0.2s ease, border-color 0.2s ease',
                          }}
                        >
                          <img
                            src={shot.src}
                            alt=""
                            width={isLandscape ? '120' : '96'}
                            height={isLandscape ? '90' : '120'}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              objectPosition: '50% 15%',
                              display: 'block',
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Separate Muted Keyboard Controls Footer */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--obsidian-rule)', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--ink-light-muted)' }}>
                    <span>KEYBOARD · ← / →</span>
                    <span>ESC TO CLOSE</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .cinema-theater-frame {
          min-height: calc(100svh - 76px);
          padding-top: clamp(1.35rem, 2.4vh, 2rem);
          padding-bottom: clamp(1.15rem, 2vh, 1.6rem);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: clamp(0.75rem, 1.5vh, 1.25rem);
        }
        .cinema-top-rail {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.25rem;
          padding-bottom: 0.8rem;
          border-bottom: 1px solid var(--obsidian-rule);
          flex-wrap: wrap;
        }
        .cinema-top-meta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .cinema-archive-mobile {
          display: none;
        }
        .cinema-archive-desktop {
          display: flex;
          align-items: center;
          gap: 1.15rem;
        }
        .cinema-brand-tabs {
          display: flex;
          align-items: center;
          gap: clamp(0.85rem, 1.8vw, 1.75rem);
          overflow-x: auto;
          scrollbar-width: none;
        }
        .cinema-brand-tabs::-webkit-scrollbar {
          display: none;
        }
        .cinema-tab-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: transparent;
          border: none;
          padding: 0.36rem 0;
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 0.74rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--ink-light-muted);
          white-space: nowrap;
          transition: color 0.2s ease;
        }
        .cinema-tab-btn:hover,
        .cinema-tab-btn.is-active {
          color: var(--ink-light);
        }
        .cinema-stage-arena {
          position: relative;
          flex: 1;
          min-height: clamp(320px, 47vh, 490px);
          display: flex;
          align-items: center;
          justify-content: center;
          user-select: none;
        }
        .cinema-ghost-backdrop {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          overflow: hidden;
          padding-inline: 2rem;
        }
        .cinema-ghost-word {
          font-family: var(--font-display);
          font-weight: 700;
          line-height: 0.9;
          white-space: nowrap;
          color: rgba(255, 255, 255, 0.03);
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.13);
        }
        .cinema-perspective-wrap {
          perspective: 1400px;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          z-index: 2;
        }
        .cinema-hero-card {
          position: relative;
          height: min(445px, calc(100svh - 295px));
          min-height: 280px;
          aspect-ratio: 4 / 5;
          padding: 0;
          border: 1px solid rgba(242, 239, 233, 0.16);
          background-color: #070706;
          cursor: pointer;
          overflow: hidden;
          box-shadow: 0 38px 90px -18px rgba(0, 0, 0, 0.9);
          z-index: 4;
        }
        .cinema-hero-card.is-landscape {
          aspect-ratio: 4 / 3;
          height: min(435px, calc(100svh - 280px));
          min-height: 270px;
        }
        .cinema-wing-card {
          position: absolute;
          height: min(405px, calc(100svh - 310px));
          min-height: 245px;
          aspect-ratio: 4 / 5;
          padding: 0;
          opacity: 1;
          border: 1px solid rgba(242, 239, 233, 0.12);
          background-color: #070706;
          cursor: pointer;
          overflow: hidden;
          box-shadow: 0 28px 64px -16px rgba(0, 0, 0, 0.85);
          z-index: 2;
          filter: brightness(0.46) saturate(0.84);
          transition: filter 0.35s ease, border-color 0.35s ease;
        }
        .cinema-wing-card.is-stage-hovered {
          filter: brightness(0.66) saturate(0.92);
        }
        .cinema-wing-card:hover {
          filter: brightness(0.94) saturate(1);
          border-color: rgba(242, 239, 233, 0.34);
        }
        .cinema-wing-card.is-landscape {
          aspect-ratio: 4 / 3;
          height: min(360px, calc(100svh - 335px));
          min-height: 225px;
        }
        .cinema-shot-chip {
          position: absolute;
          top: 0.85rem;
          right: 0.85rem;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.42rem 0.72rem;
          background-color: rgba(7, 7, 6, 0.88);
          border: 1px solid rgba(242, 239, 233, 0.24);
          color: var(--ink-light);
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          pointer-events: none;
        }
        .cinema-minimal-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem 2rem;
          padding-top: 1.1rem;
          padding-bottom: 0.35rem;
          border-top: 1px solid var(--obsidian-rule);
          flex-wrap: wrap;
        }
        .cinema-minimal-left {
          min-width: 0;
        }
        .cinema-minimal-title-row {
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .cinema-client-title {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(1.25rem, 1.05rem + 0.75vw, 1.65rem);
          font-weight: 500;
          letter-spacing: -0.025em;
          line-height: 1.15;
          color: var(--ink-light);
        }
        .cinema-minimal-slash {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: rgba(242, 239, 233, 0.28);
        }
        .cinema-minimal-meta {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: var(--ink-light-muted);
        }
        .cinema-minimal-actions {
          display: flex;
          align-items: center;
          gap: 1.35rem;
        }
        .cinema-open-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: transparent;
          border: none;
          border-bottom: 1px solid rgba(242, 239, 233, 0.36);
          padding: 0.3rem 0;
          color: var(--ink-light);
          font-family: var(--font-mono);
          font-size: 0.76rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          cursor: pointer;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .cinema-open-link:hover {
          color: var(--accent-on-dark);
          border-bottom-color: var(--accent-on-dark);
        }
        .cinema-arrow-btn {
          width: 42px;
          height: 42px;
          border: 1px solid var(--obsidian-rule-strong);
          background: transparent;
          color: var(--ink-light);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .cinema-arrow-minimal {
          width: 36px;
          height: 36px;
          border-color: rgba(242, 239, 233, 0.16);
          color: rgba(242, 239, 233, 0.78);
        }
        .cinema-arrow-sm {
          width: 36px;
          height: 36px;
        }
        .cinema-arrow-btn:hover {
          background-color: var(--ink-light);
          border-color: var(--ink-light);
          color: var(--obsidian);
        }

        /* Opaque Split-Theater Dossier Drawer */
        .cinema-drawer-shell {
          width: min(96vw, 1220px);
          height: min(88vh, 780px);
          background-color: #09090B;
          border: 1px solid var(--obsidian-rule-strong);
          display: grid;
          grid-template-columns: minmax(0, 1.75fr) minmax(300px, 0.95fr);
          overflow: hidden;
        }
        .cinema-drawer-canvas {
          background-color: #09090B;
          padding: clamp(1.25rem, 3vw, 2.5rem);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .cinema-drawer-rail {
          border-left: 1px solid var(--obsidian-rule);
          padding: 1.35rem 1.5rem;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          background-color: #111113;
        }
        .cinema-drawer-thumbs {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0.55rem;
        }

        @media (max-height: 800px) and (min-width: 1025px) {
          .cinema-theater-frame {
            padding-top: 4.85rem;
            padding-bottom: 1.15rem;
            gap: 0.65rem;
          }
          .cinema-top-rail {
            padding-bottom: 0.65rem;
          }
          .cinema-stage-arena {
            min-height: 300px;
          }
          .cinema-hero-card {
            height: min(410px, calc(100svh - 265px));
            min-height: 260px;
          }
          .cinema-hero-card.is-landscape {
            height: min(375px, calc(100svh - 280px));
            min-height: 240px;
          }
          .cinema-wing-card {
            height: min(350px, calc(100svh - 310px));
            min-height: 220px;
          }
          .cinema-minimal-footer {
            padding-top: 0.85rem;
          }
        }

        @media (max-width: 1024px) {
          .cinema-wing-card {
            display: none;
          }
          .cinema-drawer-shell {
            grid-template-columns: 1fr;
            height: min(92vh, 840px);
          }
          .cinema-drawer-rail {
            border-left: none;
            border-top: 1px solid var(--obsidian-rule);
            padding: 1rem 1.15rem;
          }
        }

        @media (max-width: 680px) {
          .cinema-theater-frame {
            min-height: auto;
            padding-top: 1.5rem;
            padding-bottom: 5.75rem;
            gap: 0.9rem;
          }
          .cinema-top-rail {
            padding-bottom: 0.6rem;
            gap: 0.55rem;
            flex-direction: column;
            align-items: stretch;
          }
          .cinema-top-meta-row {
            width: 100%;
          }
          .cinema-archive-desktop {
            display: none;
          }
          .cinema-archive-mobile {
            display: inline-flex;
            font-size: 0.74rem;
          }
          .cinema-brand-tabs {
            width: 100%;
            gap: 1.05rem;
            padding-right: 2.25rem;
            -webkit-mask-image: linear-gradient(to right, #000 84%, transparent 100%);
            mask-image: linear-gradient(to right, #000 84%, transparent 100%);
          }
          .cinema-stage-arena {
            min-height: 315px;
            padding-block: 0.5rem;
          }
          .cinema-hero-card {
            height: min(345px, 42svh);
            min-height: 265px;
            max-width: 74vw;
          }
          .cinema-hero-card.is-landscape {
            height: auto;
            width: 84vw;
            min-height: 210px;
          }
          .cinema-wing-card {
            display: block;
            height: min(275px, 34svh);
            min-height: 210px;
            pointer-events: none;
            filter: brightness(0.42) saturate(0.82);
          }
          .cinema-wing-card.is-landscape {
            display: none;
          }
          .cinema-ghost-word {
            font-size: clamp(2.8rem, 15vw, 4.1rem) !important;
          }
          .cinema-minimal-footer {
            flex-direction: column;
            align-items: stretch;
            gap: 0.85rem;
            padding-top: 0.9rem;
          }
          .cinema-minimal-slash {
            display: none;
          }
          .cinema-minimal-title-row {
            flex-direction: column;
            gap: 0.25rem;
          }
          .cinema-minimal-actions {
            justify-content: space-between;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default Portfolio;
