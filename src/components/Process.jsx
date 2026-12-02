import React from 'react';

const steps = [
  {
    num: '01',
    timing: 'Days 1–3',
    title: 'Discovery Audit',
    desc: 'We inspect your existing ad accounts, website drop-offs, Google Maps visibility, and competitor positioning to locate immediate leaks.',
  },
  {
    num: '02',
    timing: 'Days 4–6',
    title: 'Growth Blueprint',
    desc: 'A channel plan mapped to your city, ticket size, and monthly budget — locking exact target cost-per-lead before spending a rupee.',
  },
  {
    num: '03',
    timing: 'Week 2',
    title: 'Production & Launch',
    desc: 'Scripts, visual creatives, landing page polish, and pixel tracking deployed together as one coherent launch.',
  },
  {
    num: '04',
    timing: 'Weekly Loop',
    title: 'Compound & Scale',
    desc: 'We cut losing creatives early, refresh winning angles every cycle, and concentrate spend on profitable acquisition.',
  },
];

const Process = () => (
  <section id="process" className="band-light section-standard">
    <div className="container">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '1.5rem',
          marginBottom: 'clamp(2.5rem, 4.5vw, 4rem)',
        }}
      >
        <div>
          <span className="section-label">Method</span>
          <h2 className="editorial-h2">
            From audit to scale in <span className="serif-italic text-accent">four beats.</span>
          </h2>
        </div>
        <p className="section-subcopy" style={{ margin: 0, maxWidth: '40ch' }}>
          Zero bloated retainers. Clear deliverables every single week.
        </p>
      </div>

      {/* Pure Editorial Serif-Numbered Grid — ZERO Boxes, ZERO Icons */}
      <div className="process-editorial-grid">
        {steps.map((s) => (
          <article
            key={s.num}
            style={{
              padding: '2rem 1.5rem 2rem 0',
              borderTop: '1px solid var(--bone-rule-strong)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span
                className="tabular-nums"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: 'clamp(2.6rem, 3.8vw, 3.6rem)',
                  lineHeight: 0.9,
                  color: 'var(--ink-dark)',
                }}
              >
                {s.num}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-dark-muted)' }}>
                {s.timing}
              </span>
            </div>

            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 500, color: 'var(--ink-dark)', margin: '0 0 0.65rem' }}>
                {s.title}
              </h3>
              <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.65, color: 'var(--ink-dark-muted)' }}>
                {s.desc}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>

    <style>{`
      .process-editorial-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: clamp(1.5rem, 3vw, 2.25rem);
      }
      @media (max-width: 1024px) {
        .process-editorial-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 600px) {
        .process-editorial-grid {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
  </section>
);

export default Process;
