import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Performance Ads',
  'Social & Reels',
  'Website',
  'Brand Identity',
  'Local SEO',
  'Product / AI Shoot',
];

const BUDGET_OPTIONS = ['Under ₹25k/mo', '₹25k–60k/mo', '₹60k+/mo', 'One-Time Project'];

const Contact = () => {
  const [selectedServices, setSelectedServices] = useState(['Performance Ads']);
  const [selectedBudget, setSelectedBudget] = useState('₹25k–60k/mo');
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
    <section id="contact" className="band-dark section-breather">
      <div className="container">
        <div style={{ paddingBottom: 'clamp(2.5rem, 5vw, 4rem)', borderBottom: '1px solid var(--obsidian-rule)', marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
          <span className="section-label">New Business</span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.6rem, 1.4rem + 5.2vw, 6.25rem)',
              fontWeight: 500,
              lineHeight: 0.96,
              letterSpacing: '-0.036em',
              margin: 0,
              maxWidth: '15ch',
            }}
          >
            Have a brand to scale?{' '}
            <span className="serif-italic text-accent">Let&apos;s talk.</span>
          </h2>
        </div>

        <div className="contact-editorial-split">
          {/* Left Column: Direct Hairline Channels (Zero Boxed Cards) */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2.5rem' }}>
            <p className="section-subcopy" style={{ margin: 0 }}>
              Book a free 30-minute audit. We will review your current website, ad funnel, and local search presence — and hand you an honest growth roadmap.
            </p>

            <div style={{ borderTop: '1px solid var(--obsidian-rule)' }}>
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
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-light-muted)', textTransform: 'uppercase' }}>
                    {c.label}
                  </span>
                  <span style={{ fontSize: '1.08rem', fontWeight: 500, color: 'var(--ink-light)', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    {c.value}
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Borderless Underline Agency Form */}
          <div>
            {isSubmitted ? (
              <div style={{ padding: '3rem 0', borderTop: '1px solid var(--obsidian-rule-strong)' }}>
                <CheckCircle2 size={36} color="#FF5626" style={{ marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.75rem', margin: '0 0 0.6rem' }}>Inquiry Received.</h3>
                <p className="section-subcopy" style={{ margin: '0 0 1.75rem' }}>
                  Thank you — we will review your brand details and reply within 24 hours.
                </p>
                <button type="button" className="btn-ghost" onClick={() => setIsSubmitted(false)}>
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

                {/* Minimal Editorial Scope Selector */}
                <div style={{ marginBottom: '1.75rem' }}>
                  <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>01 / Scope</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {SERVICE_OPTIONS.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(service)}
                          style={{
                            padding: '0.45rem 0.95rem',
                            borderRadius: '999px',
                            fontSize: '0.86rem',
                            fontWeight: 500,
                            cursor: 'pointer',
                            border: `1px solid ${active ? 'var(--ink-light)' : 'var(--obsidian-rule-strong)'}`,
                            backgroundColor: active ? 'var(--ink-light)' : 'transparent',
                            color: active ? 'var(--obsidian)' : 'var(--ink-light-muted)',
                            transition: 'all 0.18s ease',
                          }}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Minimal Budget Selector */}
                <div style={{ marginBottom: '2.25rem' }}>
                  <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>02 / Monthly or Project Budget</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {BUDGET_OPTIONS.map((budget) => {
                      const active = selectedBudget === budget;
                      return (
                        <button
                          key={budget}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedBudget(budget)}
                          style={{
                            padding: '0.45rem 0.95rem',
                            borderRadius: '999px',
                            fontSize: '0.86rem',
                            fontWeight: 500,
                            cursor: 'pointer',
                            border: `1px solid ${active ? 'var(--ink-light)' : 'var(--obsidian-rule-strong)'}`,
                            backgroundColor: active ? 'var(--ink-light)' : 'transparent',
                            color: active ? 'var(--obsidian)' : 'var(--ink-light-muted)',
                            transition: 'all 0.18s ease',
                          }}
                        >
                          {budget}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Borderless Underline Inputs */}
                <div className="editorial-form-grid" style={{ marginBottom: '1.5rem' }}>
                  <div>
                    <label htmlFor="contact-name" className="eyebrow" style={{ marginBottom: '0.25rem' }}>Name</label>
                    <input id="contact-name" name="name" type="text" autoComplete="name" required placeholder="Your full name" className="editorial-input" />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="eyebrow" style={{ marginBottom: '0.25rem' }}>Email</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" className="editorial-input" />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label htmlFor="contact-phone" className="eyebrow" style={{ marginBottom: '0.25rem' }}>Phone / WhatsApp</label>
                  <input id="contact-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" className="editorial-input" />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <label htmlFor="contact-message" className="eyebrow" style={{ marginBottom: '0.25rem' }}>Project Brief &amp; City</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    placeholder="Tell us about your brand, city, current website/Instagram, and growth goal..."
                    className="editorial-input"
                  />
                </div>

                {errorMsg && (
                  <div role="alert" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#FCA5A5', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                    <AlertCircle size={17} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button type="submit" className="btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending Inquiry…' : 'Send Inquiry'}
                  <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-editorial-split {
          display: grid;
          grid-template-columns: minmax(0, 4.5fr) minmax(0, 7.5fr);
          gap: clamp(2.5rem, 5vw, 5.5rem);
          align-items: start;
        }
        .editorial-form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.5rem;
        }
        .contact-channel-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem 0;
          border-bottom: 1px solid var(--obsidian-rule);
          text-decoration: none;
          transition: padding-left 0.2s ease;
        }
        .contact-channel-row:hover {
          padding-left: 0.5rem;
        }
        @media (max-width: 900px) {
          .contact-editorial-split,
          .editorial-form-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
