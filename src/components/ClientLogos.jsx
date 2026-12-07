import React from 'react';

const clients = [
  { src: '/images/client/client1.webp', alt: 'NextGen Movers' },
  { src: '/images/client/client2.webp', alt: 'Birla Open Minds International School Buxar' },
  { src: '/images/client/client3.webp', alt: 'DRK Jewels' },
  { src: '/images/client/client4.webp', alt: 'House of Rehya' },
  { src: '/images/client/client5.webp', alt: 'Trueso Kanhaiya Lal Sarraf Jewellers' },
  { src: '/images/client/client6.webp', alt: 'Shambhala Orchard & Agro' },
];

const ClientLogos = () => (
  <section
    aria-label="Selected Client Partners"
    className="band-dark"
    style={{
      paddingBlock: 'clamp(2.25rem, 3.8vw, 3.5rem)',
      borderTop: '1px solid var(--obsidian-rule)',
      borderBottom: '1px solid var(--obsidian-rule)',
    }}
  >
    <div className="container">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1.75rem',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        <span className="bracket-label" style={{ color: 'var(--accent-on-dark)' }}>
          [Selected Partners]
        </span>
        <span className="bracket-label" style={{ color: 'var(--ink-light-muted)' }}>
          Education · Jewellery · Real Estate · Retail · Agro
        </span>
      </div>

      {/* Zero boxed cards — logos breathe directly on obsidian canvas */}
      <div style={{ overflow: 'hidden', position: 'relative' }}>
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '64px',
            height: '100%',
            background: 'linear-gradient(to right, #09090B, transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: '64px',
            height: '100%',
            background: 'linear-gradient(to left, #09090B, transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        <div className="marquee-track" style={{ gap: 'clamp(3rem, 6vw, 5.5rem)' }}>
          {[...clients, ...clients, ...clients].map((c, i) => (
            <img
              key={`${c.alt}-${i}`}
              src={c.src}
              alt={i < clients.length ? c.alt : ''}
              aria-hidden={i >= clients.length ? 'true' : undefined}
              width="126"
              height="44"
              decoding="async"
              style={{
                height: '44px',
                width: '126px',
                objectFit: 'contain',
                opacity: 0.9,
                flexShrink: 0,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default ClientLogos;
