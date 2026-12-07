import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const faqData = [
  {
    question: 'What measurable results can I expect?',
    answer:
      'We track qualified phone calls, WhatsApp inquiries, booked visits, and cost per acquisition rather than likes. Most performance accounts stabilize and show clear lead lift within the first 45–90 days.',
  },
  {
    question: 'Which cities and regions do you serve?',
    answer:
      'We are headquartered in Varanasi (Banaras) and partner closely with brands across Gonda, Ayodhya, Prayagraj, Ghaziabad, and Delhi NCR — plus remote retainers across India.',
  },
  {
    question: 'How fast can campaigns go live?',
    answer:
      'Once the discovery audit and scope are locked, tracking setup, first creative angles, and live campaigns typically launch within 7–10 business days.',
  },
  {
    question: 'Do you work with local and growing businesses?',
    answer:
      'Yes. Whether you run a school, jewellery showroom, clinic, real estate development, or D2C store, we structure retainers around realistic regional budgets and clear acquisition goals.',
  },
  {
    question: 'How does your pricing work?',
    answer:
      'Transparent fixed monthly retainers or project scopes for branding, shoots, and websites — your ad budget goes directly into your own Meta and Google accounts with 0% commission or hidden markups.',
  },
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="band-zinc section-standard" style={{ borderBottom: '1px solid #E4E4E7' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '1rem',
            marginBottom: 'clamp(1.75rem, 3vw, 2.5rem)',
            borderBottom: '1px solid #D4D4D8',
          }}
        >
          <span className="bracket-label" style={{ color: '#D12216' }}>
            [07 · Questions]
          </span>
          <span className="swiss-corner-tri" aria-hidden="true" />
        </div>

        <div className="faq-editorial-split">
          <div>
            <h2 className="editorial-h2" style={{ marginBottom: '1.25rem', color: '#09090B' }}>
              Before We <span style={{ color: '#E52B1E' }}>Begin.</span>
            </h2>
            <p className="section-subcopy" style={{ margin: 0, color: '#52525B' }}>
              Clear timelines, transparent billing, and direct studio communication.
            </p>
          </div>

          <div style={{ borderTop: '1px solid #09090B' }}>
            {faqData.map((item, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.question} style={{ borderBottom: '1px solid #D4D4D8' }}>
                  <h3 style={{ margin: 0 }}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      style={{
                        width: '100%',
                        padding: '1.4rem 0',
                        background: 'transparent',
                        border: 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1.5rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.08rem, 1.5vw, 1.3rem)',
                        fontWeight: 600,
                        color: isOpen ? '#D12216' : '#09090B',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      <span>{item.question}</span>
                      <Plus
                        size={20}
                        aria-hidden="true"
                        style={{
                          flexShrink: 0,
                          color: isOpen ? '#D12216' : '#52525B',
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0)',
                          transition: 'transform 0.25s ease',
                        }}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    style={{
                      display: 'grid',
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      transition: 'grid-template-rows 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <div style={{ overflow: 'hidden' }}>
                      <p style={{ margin: '0 0 1.45rem', color: '#27272A', fontSize: '0.97rem', lineHeight: 1.66, maxWidth: '62ch' }}>
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .faq-editorial-split {
          display: grid;
          grid-template-columns: minmax(0, 4.5fr) minmax(0, 7.5fr);
          gap: clamp(2rem, 5vw, 4.5rem);
          align-items: start;
        }
        @media (max-width: 900px) {
          .faq-editorial-split {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default FAQ;
