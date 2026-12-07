import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, X } from 'lucide-react';

const TYPICAL_ITEMS = [
  { title: 'Vanity Reach Over Pipeline', desc: 'Boosted posts & inflated impressions with zero verified lead attribution.' },
  { title: 'Slow Month-Long Onboarding', desc: 'Endless kickoff decks and revision loops before a single campaign goes live.' },
  { title: 'Disconnected Freelancers', desc: 'Ads, landing pages, packaging & shoots run in silos and never match.' },
  { title: 'Hidden Ad-Spend Markups', desc: 'Commission skimming on ad spend and locked agency-owned accounts.' },
];

const ENZO_ITEMS = [
  { title: 'Pipeline Over Vanity', desc: 'Tracked WhatsApp leads, calls, booked visits & verified cost-per-lead.' },
  { title: '7-Day Launch Rhythm', desc: 'Tracking, scripts, shoots & live variants deployed without kickoff drag.' },
  { title: 'One In-House Creative Team', desc: 'Strategy, art direction, web engineering & media buying under one roof.' },
  { title: '100% Transparent Ownership', desc: 'Your Meta & Google accounts stay yours — 0% commission on ad spend.' },
];

const WhyChooseUs = () => (
  <section id="why-us" style={{ borderBottom: '1px solid #E4E4E7' }}>
    {/* PART 1: Flagship Case Study Spread on Soft Zinc Surface */}
    <div className="band-zinc section-standard" style={{ borderBottom: '1px solid #E4E4E7' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '1rem',
            marginBottom: 'clamp(2rem, 3.5vw, 3rem)',
            borderBottom: '1px solid #D4D4D8',
          }}
        >
          <span className="bracket-label" style={{ color: '#D12216' }}>
            [Featured Case Study · Brand Identity]
          </span>
          <span className="swiss-corner-tri" aria-hidden="true" />
        </div>

        <div className="case-spread">
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2rem' }}>
            <div>
              <h2 className="editorial-h2" style={{ marginBottom: '1.25rem', color: '#09090B' }}>
                Sambhala <span style={{ color: '#E52B1E' }}>Orchard &amp; Agro.</span>
              </h2>
              <p className="section-subcopy" style={{ margin: 0, color: '#27272A' }}>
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
                borderTop: '1px solid #D4D4D8',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 600, color: '#52525B', letterSpacing: '0.06em' }}>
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
              backgroundColor: '#FFFFFF',
              border: '1px solid #E4E4E7',
              padding: 'clamp(2.5rem, 6vw, 4.5rem)',
              minHeight: '340px',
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
      </div>
    </div>

    {/* PART 2: Exact Slide 08 Balanced 50/50 Split — Pure White vs Luminous Obsidian-to-Vermilion */}
    <div className="why-split-50">
      {/* Left Half: Pure White Architectural Panel */}
      <div
        className="why-split-left"
        style={{
          backgroundColor: '#FFFFFF',
          color: '#09090B',
          padding: 'clamp(3.25rem, 5vw, 5.25rem) clamp(1.25rem, 4vw, 4.5rem)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '2.25rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
            <span className="bracket-label" style={{ color: '#D12216' }}>
              [03 · Why EnZo Media · Typical Agencies]
            </span>
          </div>

          <h2 className="editorial-h2" style={{ color: '#09090B', maxWidth: '16ch', marginBottom: '2rem' }}>
            Why Brands Choose <span style={{ color: '#E52B1E' }}>The EnZo Media.</span>
          </h2>

          <ul style={{ listStyle: 'none', padding: 0, margin: 0, borderTop: '1px solid #E4E4E7' }}>
            {TYPICAL_ITEMS.map((item) => (
              <li
                key={item.title}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.9rem',
                  paddingBlock: '1rem',
                  borderBottom: '1px solid #E4E4E7',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '22px',
                    height: '22px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #D4D4D8',
                    color: '#71717A',
                    flexShrink: 0,
                    marginTop: '0.12rem',
                  }}
                >
                  <X size={13} strokeWidth={2.4} />
                </span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1.02rem', color: '#09090B', marginBottom: '0.2rem' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: '#52525B', lineHeight: 1.55 }}>
                    {item.desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.75rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid #E4E4E7',
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 600, color: '#52525B', letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Varanasi · Gonda · Ayodhya · Delhi NCR
          </span>
          <span className="swiss-corner-tri" aria-hidden="true" />
        </div>
      </div>

      {/* Right Half: Full-Bleed Signature Luminous Obsidian-to-Vermilion Zone */}
      <div
        className="luminous-zone why-split-right"
        style={{
          padding: 'clamp(3.25rem, 5vw, 5.25rem) clamp(1.25rem, 4vw, 4.5rem)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '2.25rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.15rem' }}>
            <span className="bracket-label" style={{ color: '#FFFFFF' }}>
              [The EnZo Advantage]
            </span>
            <span className="swiss-corner-tri is-light" aria-hidden="true" />
          </div>

          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.1rem, 1.25rem + 3vw, 3.85rem)',
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: '-0.035em',
              color: '#FFFFFF',
              margin: '0 0 2rem',
              maxWidth: '16ch',
            }}
          >
            Built for Measurable Growth.
          </h3>

          <ul style={{ listStyle: 'none', padding: 0, margin: 0, borderTop: '1px solid rgba(255, 255, 255, 0.2)' }}>
            {ENZO_ITEMS.map((item) => (
              <li
                key={item.title}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.9rem',
                  paddingBlock: '1rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '22px',
                    height: '22px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#FFFFFF',
                    color: '#09090B',
                    flexShrink: 0,
                    marginTop: '0.12rem',
                  }}
                >
                  <Check size={14} strokeWidth={2.6} />
                </span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1.02rem', color: '#FFFFFF', marginBottom: '0.2rem' }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: '0.92rem', color: 'rgba(255, 255, 255, 0.88)', lineHeight: 1.55 }}>
                    {item.desc}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Swiss Stat Trio (Matches Slide 08 Footer) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '1rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.24)',
          }}
        >
          {[
            { val: '0%', label: 'Ad Commission' },
            { val: '7D', label: 'Fast Launch' },
            { val: '100%', label: 'Account Ownership' },
          ].map((m) => (
            <div key={m.label}>
              <div
                className="tabular-nums"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.65rem, 2.2vw, 2.35rem)',
                  fontWeight: 700,
                  lineHeight: 1,
                  color: '#FFFFFF',
                }}
              >
                {m.val}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: 'rgba(255, 255, 255, 0.88)',
                  marginTop: '0.35rem',
                }}
              >
                {m.label}
              </div>
            </div>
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
      .why-split-50 {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      @media (max-width: 980px) {
        .case-spread,
        .why-split-50 {
          grid-template-columns: 1fr;
        }
      }
    `}</style>
  </section>
);

export default WhyChooseUs;
