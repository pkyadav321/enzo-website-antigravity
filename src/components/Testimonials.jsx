import React from 'react';

const quotes = [
  {
    quote: 'The Enzo Media understands the local market and buyer psychology better than metro agencies we tried earlier. Our inquiry quality changed within the first quarter.',
    name: 'Rajesh Sharma',
    role: 'Owner, Sharma Electronics · Varanasi',
  },
  {
    quote: 'Detail-oriented and responsive. They rebuilt our digital presence and admission landing pages with clear weekly reporting.',
    name: 'Priya Agarwal',
    role: 'Director, Agarwal Institute · Ghaziabad',
  },
  {
    quote: 'Clean branding and disciplined campaigns. Knowing exactly where every rupee went made them easy to partner with long-term.',
    name: 'Mohit Verma',
    role: 'Founder, Verma Buildtech · Ayodhya',
  },
  {
    quote: 'Thoughtful, unmistakable brand identity work — captured our personality without relying on recycled agency templates.',
    name: 'Varsha',
    role: 'Founder, Digital PromoBuddy',
  },
];

const Testimonials = () => (
  <section id="testimonials" className="band-light section-standard" style={{ borderBottom: '1px solid var(--bone-rule)' }}>
    <div className="container">
      <div style={{ marginBottom: 'clamp(2.5rem, 4.5vw, 4rem)' }}>
        <span className="section-label">Client Voices</span>
        <h2 className="editorial-h2">
          In their <span className="serif-italic text-accent">own words.</span>
        </h2>
      </div>

      {/* Pure Editorial Pull-Quotes — ZERO 5-Star SaaS Cards, ZERO Colored Letter Avatars */}
      <div className="quotes-editorial-grid">
        {quotes.map((q, idx) => (
          <figure
            key={q.name}
            style={{
              margin: 0,
              padding: '2rem 1.75rem 2rem 0',
              borderTop: '1px solid var(--bone-rule-strong)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.75rem',
            }}
          >
            <blockquote
              style={{
                margin: 0,
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.35rem, 1.1rem + 1vw, 1.8rem)',
                lineHeight: 1.32,
                color: 'var(--ink-dark)',
              }}
            >
              “{q.quote}”
            </blockquote>

            <figcaption style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.96rem', color: 'var(--ink-dark)' }}>
                  {q.name}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--ink-dark-muted)', marginTop: '0.15rem' }}>
                  {q.role}
                </div>
              </div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-dark-muted)' }}>
                0{idx + 1}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>

    <style>{`
      .quotes-editorial-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: clamp(1.75rem, 4vw, 3.5rem);
      }
      @media (max-width: 820px) {
        .quotes-editorial-grid {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
  </section>
);

export default Testimonials;
