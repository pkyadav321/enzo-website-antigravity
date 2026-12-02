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
      'Transparent fixed monthly retainers or project scopes for branding, shoots, and websites — your ad budget goes directly into your own Meta and Google accounts with zero hidden markups.',
  },
];

const FAQ = () => {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="band-light section-standard">
      <div className="container">
        <div className="faq-editorial-split">
          <div>
            <span className="section-label">Questions</span>
            <h2 className="editorial-h2" style={{ marginBottom: '1.25rem' }}>
              Before we <span className="serif-italic text-accent">begin.</span>
            </h2>
            <p className="section-subcopy" style={{ margin: 0 }}>
              Clear timelines, transparent billing, and direct communication.
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--bone-rule-strong)' }}>
            {faqData.map((item, idx) => {
              const isOpen = openIdx === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.question} style={{ borderBottom: '1px solid var(--bone-rule)' }}>
                  <h3 style={{ margin: 0 }}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      style={{
                        width: '100%',
                        padding: '1.5rem 0',
                        background: 'transparent',
                        border: 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '1.5rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.1rem, 1.6vw, 1.35rem)',
                        fontWeight: 500,
                        color: isOpen ? 'var(--accent-on-light)' : 'var(--ink-dark)',
                        transition: 'color 0.2s ease',
                      }}
                    >
                      <span>{item.question}</span>
                      <Plus
                        size={20}
                        aria-hidden="true"
                        style={{
                          flexShrink: 0,
                          color: isOpen ? 'var(--accent-on-light)' : 'var(--ink-dark-muted)',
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
                      <p style={{ margin: '0 0 1.5rem', color: 'var(--ink-dark-muted)', fontSize: '0.98rem', lineHeight: 1.68, maxWidth: '62ch' }}>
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
