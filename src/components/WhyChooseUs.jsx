import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/* Featured Brand Identity Editorial Spread + Studio Ethos on Warm Bone Paper */
const WhyChooseUs = () => (
  <section id="why-us" className="band-light section-breather" style={{ borderBottom: '1px solid var(--bone-rule)' }}>
    <div className="container">
      {/* Featured Case Study Magazine Spread */}
      <div className="case-spread" style={{ marginBottom: 'clamp(4rem, 7vw, 6.5rem)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2rem' }}>
          <div>
            <span className="section-label">Featured Case Study · Brand Identity</span>
            <h2 className="editorial-h2" style={{ marginBottom: '1.5rem' }}>
              Sambhala <span className="serif-italic text-accent">Orchard &amp; Agro.</span>
            </h2>
            <p className="section-subcopy" style={{ margin: 0 }}>
              Transforming a legacy organic agricultural venture into an unmistakable retail identity — spanning custom bilingual emblem geometry, packaging direction, and brand guidelines.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.25rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--bone-rule)',
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--ink-dark-muted)' }}>
              LOGO SYSTEM · PACKAGING · GUIDELINES
            </span>
            <Link to="/casestudy/sambhala-orchard" className="btn-primary">
              Read Case Study
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <Link
          to="/casestudy/sambhala-orchard"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'var(--stone)',
            padding: 'clamp(2.5rem, 6vw, 5rem)',
            minHeight: '360px',
          }}
        >
          <img
            src="/branding/SAMBHALAORCHARD&AGROENGLISHFinal.png"
            alt="Sambhala Orchard & Agro brand identity mark designed by EnZo Media"
            width="420"
            height="240"
            loading="lazy"
            decoding="async"
            style={{ width: '82%', maxWidth: '380px', height: 'auto', objectFit: 'contain' }}
          />
        </Link>
      </div>

      {/* Studio Ethos — Pure Typographic Columns (ZERO Boxed Cards!) */}
      <div style={{ paddingTop: 'clamp(3rem, 5vw, 4.5rem)', borderTop: '1px solid var(--bone-rule)' }}>
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="section-label">Our Standard</span>
          <h2 className="editorial-h2" style={{ maxWidth: '22ch' }}>
            Why founders stay <span className="serif-italic text-accent">beyond month three.</span>
          </h2>
        </div>

        <div className="ethos-columns">
          {[
            { num: '01', title: 'Pipeline Over Vanity', desc: 'We report on booked inquiries, WhatsApp conversations, and cost-per-lead — never inflated reach slides.' },
            { num: '02', title: '10-Day Launch Rhythm', desc: 'Tracking, scripts, shoots, and initial campaign variants go live in days rather than month-long kickoff loops.' },
            { num: '03', title: 'One In-House Team', desc: 'Strategy, art direction, web engineering, and media buying sit together so creative never disconnects from conversion.' },
            { num: '04', title: 'Your Accounts, Full Clarity', desc: 'Ad spend stays in your own Meta & Google accounts with honest weekly reviews on what scales and what gets cut.' },
          ].map((item) => (
            <article key={item.num} style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--bone-rule)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-dark-muted)', marginBottom: '0.85rem' }}>
                {item.num}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 500, color: 'var(--ink-dark)', margin: '0 0 0.65rem' }}>
                {item.title}
              </h3>
              <p style={{ margin: 0, color: 'var(--ink-dark-muted)', fontSize: '0.95rem', lineHeight: 1.65 }}>
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>

    <style>{`
      .case-spread {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: clamp(2rem, 5vw, 4.5rem);
        align-items: stretch;
      }
      .ethos-columns {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: clamp(1.5rem, 3vw, 2.5rem);
      }
      @media (max-width: 980px) {
        .case-spread {
          grid-template-columns: 1fr;
        }
        .ethos-columns {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 580px) {
        .ethos-columns {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
  </section>
);

export default WhyChooseUs;
