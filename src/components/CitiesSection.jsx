import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const cities = [
  {
    id: 'varanasi',
    num: '01',
    name: 'Varanasi',
    sub: 'वाराणसी · बनारस',
    role: 'Headquarters · Hospitality, Silk, Retail & Local SEO',
    img: '/images/cities/varanasi.webp',
    path: '/marketing-agency-varanasi',
  },
  {
    id: 'gonda',
    num: '02',
    name: 'Gonda',
    sub: 'गोंडा · 30+ Clients',
    role: 'School Admissions & Local Business Lead Funnels',
    img: '/images/cities/gonda.webp',
    path: '/marketing-agency-gonda',
  },
  {
    id: 'ayodhya',
    num: '03',
    name: 'Ayodhya',
    sub: 'अयोध्या · High-Growth Hub',
    role: 'Real Estate Developers & Hospitality Visibility',
    img: '/images/cities/ayodhya.webp',
    path: '/marketing-agency-ayodhya',
  },
  {
    id: 'delhi',
    num: '04',
    name: 'Delhi NCR',
    sub: 'दिल्ली एनसीआर · National',
    role: 'D2C E-Commerce, B2B & Multi-Channel Paid Media',
    img: '/images/cities/delhi.webp',
    path: '/marketing-agency-delhi',
  },
];

const CitiesSection = () => (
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

      {/* Sharp 0px Architectural 2x2 Grid */}
      <div className="cities-editorial-grid">
        {cities.map((c) => (
          <Link key={c.id} to={c.path} className="city-frame">
            <img
              src={c.img}
              alt={`Digital marketing agency in ${c.name}`}
              width="840"
              height="840"
              loading="lazy"
              decoding="async"
              className="city-frame-img"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'grayscale(26%) contrast(1.06)',
                transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s ease',
              }}
            />

            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(to bottom, rgba(9,9,11,0.56) 0%, rgba(9,9,11,0.22) 38%, rgba(9,9,11,0.82) 72%, rgba(9,9,11,0.96) 100%)',
              }}
            />

            <div style={{ position: 'relative', zIndex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 600, color: '#E4E4E7' }}>
                [{c.num} · {c.sub}]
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
                {c.name}
              </h3>
              <p style={{ margin: 0, fontSize: '0.94rem', color: '#D4D4D8', maxWidth: '38ch' }}>
                {c.role}
              </p>
            </div>
          </Link>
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
      .city-frame:hover .city-frame-img {
        transform: scale(1.045);
        filter: grayscale(0%) contrast(1.08);
      }
      .city-frame:hover .city-arrow {
        transform: translate(3px, -3px);
        color: #FF5938;
      }
      .city-arrow {
        transition: transform 0.25s ease, color 0.25s ease;
      }
      @media (max-width: 768px) {
        .cities-editorial-grid {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
  </section>
);

export default CitiesSection;
