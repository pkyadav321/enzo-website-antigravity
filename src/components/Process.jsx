import React from 'react';

const WEEKS = [
  {
    num: '01',
    weekTag: 'WEEK 01',
    daysTag: '[Days 01–07]',
    title: 'Planning & Audit',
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
    items: [
      'Cut non-performing creatives early',
      'Double down on winning offers & audiences',
      'Transparent monthly ROI & next-cycle roadmap',
    ],
    gate: 'GATE · ROI REPORT',
  },
];

const Process = () => (
  <section id="process" className="band-light" style={{ borderBottom: '1px solid #E4E4E7' }}>
    {/* Pure White Header Block */}
    <div className="container" style={{ paddingTop: 'clamp(4rem, 6vw, 6rem)', paddingBottom: 'clamp(2.25rem, 4vw, 3.25rem)' }}>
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
    </div>

    {/* Exact Slide 04 Full-Bleed Luminous Timeline Rail — Pixel-Aligned to the 4 Columns Below */}
    <div
      className="luminous-zone process-rail-band"
      aria-hidden="true"
      style={{
        borderTop: '1px solid #09090B',
        borderBottom: '1px solid #09090B',
        paddingBlock: 'clamp(1.65rem, 2.6vw, 2.25rem)',
      }}
    >
      <div className="container" style={{ position: 'relative' }}>
        {/* Horizontal Connecting Line across Desktop Nodes */}
        <div
          className="process-rail-line"
          style={{
            position: 'absolute',
            top: '50%',
            left: 'clamp(1.25rem, 0.6rem + 3vw, 3.75rem)',
            right: 'clamp(1.25rem, 0.6rem + 3vw, 3.75rem)',
            height: '1px',
            backgroundColor: 'rgba(255, 255, 255, 0.28)',
            transform: 'translateY(-50%)',
            zIndex: 0,
          }}
        />

        <div className="process-rail-nodes" style={{ position: 'relative', zIndex: 1 }}>
          {WEEKS.map((w, idx) => (
            <div
              key={w.num}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                paddingLeft: idx === 0 ? 0 : 'clamp(1.25rem, 2vw, 1.85rem)',
                paddingRight: 'clamp(1.25rem, 2vw, 1.85rem)',
              }}
            >
              <span
                className="tabular-nums"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  backgroundColor: '#FFFFFF',
                  color: '#09090B',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  border: '2px solid rgba(255, 255, 255, 0.45)',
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
                  backgroundColor: 'rgba(9, 9, 11, 0.52)',
                  padding: '0.28rem 0.65rem',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                }}
              >
                {w.weekTag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* 4 Crisp Pure-White Swiss Columns Divided by 1px Hairlines */}
    <div className="container" style={{ paddingBottom: 'clamp(4rem, 6vw, 6rem)' }}>
      <div className="process-editorial-grid">
        {WEEKS.map((w, idx) => (
          <article
            key={w.num}
            className="process-week-col"
            style={{
              padding: 'clamp(2rem, 3vw, 2.75rem) clamp(1.25rem, 2vw, 1.85rem)',
              paddingLeft: idx === 0 ? 0 : 'clamp(1.25rem, 2vw, 1.85rem)',
              borderLeft: idx === 0 ? 'none' : '1px solid #E4E4E7',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.75rem',
            }}
          >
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
                color: '#52525B',
              }}
            >
              {w.gate}
            </div>
          </article>
        ))}
      </div>
    </div>

    <style>{`
      .process-rail-nodes,
      .process-editorial-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
      @media (max-width: 1024px) {
        .process-rail-band {
          display: none;
        }
        .process-editorial-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          border-top: 1px solid #E4E4E7;
        }
        .process-week-col {
          border-left: none !important;
          border-bottom: 1px solid #E4E4E7;
          padding-left: 0 !important;
        }
        .process-week-col:nth-child(even) {
          border-left: 1px solid #E4E4E7 !important;
          padding-left: 1.5rem !important;
        }
      }
      @media (max-width: 640px) {
        .process-editorial-grid {
          grid-template-columns: 1fr;
        }
        .process-week-col:nth-child(even) {
          border-left: none !important;
          padding-left: 0 !important;
        }
      }
    `}</style>
  </section>
);

export default Process;
