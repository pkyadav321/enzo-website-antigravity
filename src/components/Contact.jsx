import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Performance Ads',
  'Social & Reels',
  'E-Commerce & A+',
  'Brand Identity',
  'Website',
  'Product / AI Shoot',
];

const BUDGET_OPTIONS = ['₹8k–15k/mo', '₹15k–30k/mo', '₹30k+/mo', 'One-Time Project'];

const Contact = () => {
  const [selectedServices, setSelectedServices] = useState(['Performance Ads']);
  const [selectedBudget, setSelectedBudget] = useState('₹15k–30k/mo');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const toggleService = (service) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? (prev.length > 1 ? prev.filter((s) => s !== service) : prev) : [...prev, service]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);
    const formData = new FormData(e.target);

    try {
      const response = await fetch('https://formsubmit.co/ajax/bdf9c292d04fc668855983e246d52259', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        setIsSubmitted(true);
      } else {
        setErrorMsg('Could not submit right now. Call or WhatsApp +91 9220797941.');
      }
    } catch {
      setErrorMsg('Network issue. Reach us directly on WhatsApp at +91 9220797941.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="band-light"
      style={{
        paddingBlock: 'clamp(3rem, 4.5vw, 4.75rem)',
        borderBottom: '1px solid #E4E4E7',
      }}
    >
      <div className="container">
        {/* Top Swiss Bracket Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '0.85rem',
            marginBottom: 'clamp(1.5rem, 2.8vw, 2.25rem)',
            borderBottom: '1px solid #E4E4E7',
          }}
        >
          <span className="bracket-label" style={{ color: '#D12216' }}>
            [08 · New Business]
          </span>
          <span className="swiss-corner-tri" aria-hidden="true" />
        </div>

        <div className="contact-editorial-split">
          {/* Left Pure White Column: Headline + Direct Hairline Channels */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2rem' }}>
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.35rem, 1.35rem + 3.1vw, 4rem)',
                  fontWeight: 700,
                  lineHeight: 0.98,
                  letterSpacing: '-0.038em',
                  color: '#09090B',
                  margin: '0 0 1.25rem',
                  maxWidth: '13ch',
                }}
              >
                Have a Brand to Scale?{' '}
                <span style={{ color: '#E52B1E' }}>Let&apos;s Talk.</span>
              </h2>

              <p className="section-subcopy" style={{ margin: 0, color: '#52525B' }}>
                Book a free 30-minute audit. We review your current website, ad funnel, Amazon/Flipkart listings, and local search presence — and hand you an honest growth roadmap.
              </p>
            </div>

            <div style={{ borderTop: '1px solid #09090B' }}>
              {[
                { label: 'Phone', value: '+91 9220797941', href: 'tel:+919220797941' },
                {
                  label: 'WhatsApp',
                  value: 'Direct Studio Desk',
                  href: 'https://wa.me/919220797941?text=Hi%20EnZo%20Media%2C%20I%20would%20like%20to%20discuss%20a%20project.',
                },
                { label: 'Email', value: 'theenzomedia@gmail.com', href: 'mailto:theenzomedia@gmail.com' },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="contact-channel-row"
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 600, color: '#52525B', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                    {c.label}
                  </span>
                  <span style={{ fontSize: '1.02rem', fontWeight: 600, color: '#09090B', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    {c.value}
                    <ArrowUpRight size={16} style={{ color: '#D12216' }} />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Compact Obsidian Form Sheet (Fits Cleanly Inside 1440x900) */}
          <div style={{ backgroundColor: '#09090B', color: '#FFFFFF', border: '1px solid #09090B' }}>
            {/* Luminous Invoice-Style Accent Header */}
            <div
              className="luminous-zone"
              style={{
                padding: '0.95rem clamp(1.25rem, 2.5vw, 2.25rem)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
              }}
            >
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#FFFFFF' }}>
                [Project Brief · Free 30-Min Audit]
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', color: 'rgba(255, 255, 255, 0.92)' }}>
                24H RESPONSE
              </span>
            </div>

            <div style={{ padding: 'clamp(1.35rem, 2.5vw, 2.1rem)' }}>
              {isSubmitted ? (
                <div style={{ padding: '2rem 0' }}>
                  <CheckCircle2 size={36} color="#FF5938" style={{ marginBottom: '1rem' }} />
                  <h3 style={{ fontSize: '1.75rem', color: '#FFFFFF', margin: '0 0 0.6rem' }}>Inquiry Received.</h3>
                  <p style={{ margin: '0 0 1.75rem', color: '#A1A1AA', lineHeight: 1.6 }}>
                    Thank you — we will review your brand details and reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ color: '#FFFFFF', borderColor: 'rgba(255, 255, 255, 0.32)' }}
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_subject" value="New Qualified Inquiry — The Enzo Media" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="services_needed" value={selectedServices.join(', ')} />
                  <input type="hidden" name="budget_range" value={selectedBudget} />

                  {/* Sharp 0px Swiss Scope Toggle Grid (3x2 Balanced Grid, WCAG AA #D12216 Active) */}
                  <div style={{ marginBottom: '1.25rem' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#A1A1AA', marginBottom: '0.65rem' }}>
                      [01 · Scope]
                    </div>
                    <div className="contact-scope-grid">
                      {SERVICE_OPTIONS.map((service) => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            aria-pressed={active}
                            onClick={() => toggleService(service)}
                            style={{
                              padding: '0.48rem 0.75rem',
                              borderRadius: '0px',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.76rem',
                              fontWeight: 600,
                              letterSpacing: '0.03em',
                              cursor: 'pointer',
                              textAlign: 'center',
                              border: `1px solid ${active ? '#D12216' : 'rgba(255, 255, 255, 0.24)'}`,
                              backgroundColor: active ? '#D12216' : 'transparent',
                              color: active ? '#FFFFFF' : '#D4D4D8',
                              transition: 'all 0.18s ease',
                            }}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sharp 0px PPT-Aligned Budget Selector */}
                  <div style={{ marginBottom: '1.35rem' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#A1A1AA', marginBottom: '0.65rem' }}>
                      [02 · Monthly or Project Budget]
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                      {BUDGET_OPTIONS.map((budget) => {
                        const active = selectedBudget === budget;
                        return (
                          <button
                            key={budget}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedBudget(budget)}
                            style={{
                              padding: '0.48rem 0.85rem',
                              borderRadius: '0px',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.76rem',
                              fontWeight: 600,
                              letterSpacing: '0.03em',
                              cursor: 'pointer',
                              border: `1px solid ${active ? '#FFFFFF' : 'rgba(255, 255, 255, 0.24)'}`,
                              backgroundColor: active ? '#FFFFFF' : 'transparent',
                              color: active ? '#09090B' : '#D4D4D8',
                              transition: 'all 0.18s ease',
                            }}
                          >
                            {budget}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Compact 3-Column Contact Row on Desktop */}
                  <div className="editorial-form-grid-3" style={{ marginBottom: '1.15rem' }}>
                    <div>
                      <label htmlFor="contact-name" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#A1A1AA', marginBottom: '0.15rem' }}>
                        Name
                      </label>
                      <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder="Your full name" className="editorial-input" style={{ padding: '0.62rem 0' }} />
                    </div>
                    <div>
                      <label htmlFor="contact-email" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#A1A1AA', marginBottom: '0.15rem' }}>
                        Email
                      </label>
                      <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@brand.com" className="editorial-input" style={{ padding: '0.62rem 0' }} />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#A1A1AA', marginBottom: '0.15rem' }}>
                        Phone / WhatsApp
                      </label>
                      <input id="contact-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="WhatsApp or mobile" className="editorial-input" style={{ padding: '0.62rem 0' }} />
                    </div>
                  </div>

                  <div style={{ marginBottom: '1.4rem' }}>
                    <label htmlFor="contact-message" style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#A1A1AA', marginBottom: '0.15rem' }}>
                      Project Brief &amp; City
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={2}
                      placeholder="Tell us about your brand, city, current website/Instagram, and growth goal..."
                      className="editorial-input"
                      style={{ minHeight: '64px', padding: '0.55rem 0' }}
                    />
                  </div>

                  {errorMsg && (
                    <div role="alert" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#FCA5A5', fontSize: '0.88rem', marginBottom: '1rem' }}>
                      <AlertCircle size={17} />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary contact-submit-btn"
                    disabled={isSubmitting}
                    style={{
                      width: '100%',
                      backgroundColor: '#FFFFFF',
                      borderColor: '#FFFFFF',
                      color: '#09090B',
                    }}
                  >
                    {isSubmitting ? 'Sending Inquiry…' : 'Send Inquiry'}
                    <ArrowUpRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-editorial-split {
          display: grid;
          grid-template-columns: minmax(0, 4.4fr) minmax(0, 7.6fr);
          gap: clamp(2rem, 4.5vw, 4.25rem);
          align-items: stretch;
        }
        .contact-scope-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 0.45rem;
        }
        .editorial-form-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem;
        }
        .contact-channel-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 1.05rem 0;
          border-bottom: 1px solid #E4E4E7;
          text-decoration: none;
          transition: padding-left 0.2s ease, background-color 0.2s ease;
        }
        .contact-channel-row:hover {
          padding-left: 0.5rem;
          background-color: #FAFAFB;
        }
        .contact-submit-btn:hover {
          background-color: #D12216 !important;
          border-color: #D12216 !important;
          color: #FFFFFF !important;
        }
        @media (max-width: 960px) {
          .contact-editorial-split,
          .editorial-form-grid-3 {
            grid-template-columns: 1fr;
          }
          .contact-scope-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
