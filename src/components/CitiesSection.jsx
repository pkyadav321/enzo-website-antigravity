import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const EASE_SWISS = [0.22, 1, 0.36, 1];

const cities = [
  {
    id: 'varanasi',
    num: '01',
    name: 'Varanasi',
    sub: 'वाराणसी · बनारस',
    role: 'Headquarters · Hospitality, Silk, Retail & Local SEO',
    img: '/images/editorial/city-varanasi.webp',
    path: '/marketing-agency-varanasi',
  },
  {
    id: 'gonda',
    num: '02',
    name: 'Gonda',
    sub: 'गोंडा · 30+ Clients',
    role: 'School Admissions & Local Business Lead Funnels',
    img: '/images/editorial/city-gonda.webp',
    path: '/marketing-agency-gonda',
  },
  {
    id: 'ayodhya',
    num: '03',
    name: 'Ayodhya',
    sub: 'अयोध्या · High-Growth Hub',
    role: 'Real Estate Developers & Hospitality Visibility',
    img: '/images/editorial/city-ayodhya.webp',
    path: '/marketing-agency-ayodhya',
  },
  {
    id: 'delhi',
    num: '04',
    name: 'Delhi NCR',
    sub: 'दिल्ली एनसीआर · National',
    role: 'D2C E-Commerce, B2B & Multi-Channel Paid Media',
    img: '/images/editorial/city-delhi.webp',
    path: '/marketing-agency-delhi',
  },
];

const CityParallaxFrame = ({ city, idx, prefersReduced }) => {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });

  // Smooth inner vertical depth parallax as each card crosses the viewport
  const imgY = useTransform(scrollYProgress, [0, 1], ['-9%', '9%']);

  return (
    <motion.div
      ref={frameRef}
      initial={
        prefersReduced
          ? false
          : { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.75 }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.72, delay: (idx % 2) * 0.08, ease: EASE_SWISS }}
      style={{ backgroundColor: '#09090B' }}
    >
      <Link to={city.path} className="city-frame">
        {/* Oversized Parallax Image Plane */}
        <motion.div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '-12%',
            height: '124%',
            y: prefersReduced ? 0 : imgY,
            willChange: 'transform',
          }}
        >
          <img
            src={city.img}
            alt={`Digital marketing agency in ${city.name}`}
            width="1000"
            height="750"
            loading="lazy"
            decoding="async"
            className="city-frame-img"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1), filter 0.45s ease',
            }}
          />
        </motion.div>

        {/* Crisp Architectural Dark Readability Scrim (keeps vermilion accent vivid) */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(9,9,11,0.58) 0%, rgba(9,9,11,0.14) 38%, rgba(9,9,11,0.74) 72%, rgba(9,9,11,0.94) 100%)',
          }}
        />

        {/* Subtle Vermilion Hover Edge Sweep */}
        <span aria-hidden="true" className="city-hover-bar" />

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: '#F4F4F5',
              backgroundColor: 'rgba(9,9,11,0.52)',
              padding: '0.26rem 0.58rem',
              border: '1px solid rgba(255,255,255,0.18)',
            }}
          >
            [{city.num} · {city.sub}]
          </span>
          <ArrowUpRight size={20} color="#FFFFFF" className="city-arrow" />
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <h3
            style={{
              margin: '0 0 0.45rem',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.05,
            }}
          >
            {city.name}
          </h3>
          <p style={{ margin: 0, fontSize: '0.94rem', color: '#E4E4E7', maxWidth: '38ch' }}>
            {city.role}
          </p>
        </div>
      </Link>
    </motion.div>
  );
};

const CitiesSection = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="cities" className="band-dark swiss-grid-dark section-breather">
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '1rem',
            marginBottom: 'clamp(1.75rem, 3vw, 2.5rem)',
            borderBottom: '1px solid var(--obsidian-rule)',
          }}
        >
          <span className="bracket-label" style={{ color: 'var(--accent-on-dark)' }}>
            [05 · Regional Presence]
          </span>
          <span className="swiss-corner-tri is-light" aria-hidden="true" />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.5rem',
            marginBottom: 'clamp(2.5rem, 4.5vw, 3.75rem)',
          }}
        >
          <h2 className="editorial-h2" style={{ color: '#FFFFFF' }}>
            Local Roots. <span style={{ color: '#FF5938' }}>National Reach.</span>
          </h2>
          <p className="section-subcopy" style={{ margin: 0, maxWidth: '42ch' }}>
            Deep ground context across Eastern UP paired with performance standards built for Delhi NCR competition.
          </p>
        </div>

        {/* Sharp 0px Architectural 2x2 Grid with Scroll-Scrubbed Inner Parallax */}
        <div className="cities-editorial-grid">
          {cities.map((c, idx) => (
            <CityParallaxFrame key={c.id} city={c} idx={idx} prefersReduced={prefersReduced} />
          ))}
        </div>
      </div>

      <style>{`
        .cities-editorial-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1px;
          background-color: var(--obsidian-rule-strong);
          border: 1px solid var(--obsidian-rule-strong);
        }
        .city-frame {
          position: relative;
          height: clamp(320px, 34vw, 440px);
          overflow: hidden;
          padding: clamp(1.5rem, 2.5vw, 2.25rem);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          text-decoration: none;
          background-color: #09090B;
        }
        .city-hover-bar {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 3px;
          background-color: #E52B1E;
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 2;
        }
        .city-frame:hover .city-hover-bar {
          transform: scaleX(1);
        }
        .city-frame:hover .city-frame-img {
          transform: scale(1.06);
        }
        .city-arrow {
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), color 0.3s ease;
        }
        .city-frame:hover .city-arrow {
          transform: translate(4px, -4px);
          color: #FF5938;
        }
        @media (max-width: 760px) {
          .cities-editorial-grid {
            grid-template-columns: 1fr;
          }
          .city-frame {
            height: 300px;
          }
        }
      `}</style>
    </section>
  );
};

export default CitiesSection;
