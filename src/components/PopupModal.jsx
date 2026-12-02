import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';

const PopupModal = () => {
  const [open, setOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (sessionStorage.getItem('popup_viewed')) return;

    const onMouseLeave = (e) => {
      if (e.relatedTarget === null && e.clientY <= 0 && window.innerWidth >= 1024 && window.scrollY > 1800) {
        sessionStorage.setItem('popup_viewed', 'true');
        setOpen(true);
      }
    };

    document.addEventListener('mouseleave', onMouseLeave);
    return () => document.removeEventListener('mouseleave', onMouseLeave);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) return null;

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
        setTimeout(() => setOpen(false), 2600);
      } else {
        setErrorMsg('Could not submit. Call or WhatsApp +91 9220797941.');
      }
    } catch {
      setErrorMsg('Network error. Reach us on WhatsApp +91 9220797941.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      onClick={() => setOpen(false)}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        backgroundColor: 'rgba(10, 10, 9, 0.82)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '460px',
          backgroundColor: 'var(--obsidian)',
          border: '1px solid var(--obsidian-rule-strong)',
          padding: '2.25rem',
        }}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close audit dialog"
          style={{
            position: 'absolute',
            top: '1.15rem',
            right: '1.15rem',
            width: '36px',
            height: '36px',
            backgroundColor: 'transparent',
            border: '1px solid var(--obsidian-rule-strong)',
            color: 'var(--ink-light)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {isSubmitted ? (
          <div style={{ padding: '1.5rem 0' }}>
            <CheckCircle2 size={36} color="#FF5626" style={{ marginBottom: '1rem' }} />
            <h3 id="audit-modal-title" style={{ fontSize: '1.5rem', margin: '0 0 0.5rem' }}>
              Request Received.
            </h3>
            <p className="section-subcopy" style={{ margin: 0 }}>
              We will review your brand and send your audit within 24 hours.
            </p>
          </div>
        ) : (
          <>
            <span className="section-label">Before you go</span>
            <h3 id="audit-modal-title" style={{ fontSize: '1.85rem', lineHeight: 1.08, margin: '0 0 0.75rem' }}>
              Want a free 30-min <span className="serif-italic text-accent">brand audit?</span>
            </h3>
            <p className="section-subcopy" style={{ fontSize: '0.94rem', margin: '0 0 1.5rem' }}>
              We will pinpoint where your website, ads, or local search presence is leaving leads on the table.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="Exit-Intent Audit Request — EnZo Media" />

              <input type="text" name="name" autoComplete="name" required placeholder="Full Name" aria-label="Full Name" className="editorial-input" />
              <input type="email" name="email" autoComplete="email" required placeholder="Work Email" aria-label="Work Email" className="editorial-input" />
              <input type="tel" name="phone" autoComplete="tel" inputMode="tel" required placeholder="Phone / WhatsApp" aria-label="Phone Number" className="editorial-input" />

              {errorMsg && (
                <div role="alert" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FCA5A5', fontSize: '0.86rem' }}>
                  <AlertCircle size={16} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button type="submit" disabled={isSubmitting} className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                {isSubmitting ? 'Submitting…' : 'Send My Free Audit ↗'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default PopupModal;
