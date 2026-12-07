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
  <section id="testimonials" className="band-light section-standard" style={{ borderBottom: '1px solid #E4E4E7' }}>
    <div className="container">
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
          [06 · Client Voices]
        </span>
        <span className="swiss-corner-tri" aria-hidden="true" />
      </div>

      <div style={{ marginBottom: 'clamp(2.5rem, 4.5vw, 3.75rem)' }}>
        <h2 className="editorial-h2" style={{ color: '#09090B' }}>
          In Their <span style={{ color: '#E52B1E' }}>Own Words.</span>
        </h2>
      </div>

      {/* Crisp Swiss Typographic Pull-Quotes — Zero Serif, Zero 5-Star SaaS Cards */}
      <div className="quotes-editorial-grid">
        {quotes.map((q, idx) => (
          <figure
            key={q.name}
            style={{
              margin: 0,
              padding: '2rem 1.5rem 2rem 1.5rem',
              borderTop: '1px solid #D4D4D8',
              borderLeft: '3px solid #E52B1E',
              backgroundColor: '#FAFAFB',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.75rem',
            }}
          >
            <blockquote
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.18rem, 1.05rem + 0.65vw, 1.48rem)',
                fontWeight: 500,
                letterSpacing: '-0.02em',
                lineHeight: 1.42,
                color: '#09090B',
              }}
            >
              “{q.quote}”
            </blockquote>

            <figcaption
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                gap: '1rem',
                flexWrap: 'wrap',
                paddingTop: '1rem',
                borderTop: '1px solid #E4E4E7',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#09090B' }}>
                  {q.name}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#52525B', marginTop: '0.15rem' }}>
                  {q.role}
                </div>
              </div>
              <span className="tabular-nums" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 600, color: '#D12216' }}>
                [0{idx + 1}]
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
        gap: clamp(1.5rem, 3vw, 2.5rem);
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
