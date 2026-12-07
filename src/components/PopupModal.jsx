import React, { useState, useEffect, useRef } from 'react';
import { X, CheckCircle2, AlertCircle } from 'lucide-react';

const STORAGE_KEY = 'enzo_audit_popup_seen_at';
const COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
const AUTO_CLOSE_MS = 4000; // 4 seconds

function hasSeenPopupRecently() {
  try {
    if (sessionStorage.getItem('popup_viewed') === 'true') return true;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const ts = Number(raw);
    return Number.isFinite(ts) && Date.now() - ts < COOLDOWN_MS;
  } catch {
    return false;
  }
}

function markPopupSeen() {
  try {
    sessionStorage.setItem('popup_viewed', 'true');
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

const PopupModal = () => {
  const [open, setOpen] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const triggeredRef = useRef(false);

  const dismissModal = () => {
    markPopupSeen();
    triggeredRef.current = true;
    setOpen(false);
  };

  useEffect(() => {
    if (triggeredRef.current || hasSeenPopupRecently()) return undefined;

    const onMouseLeave = (e) => {
      if (triggeredRef.current || hasSeenPopupRecently()) {
        document.removeEventListener('mouseleave', onMouseLeave);
        return;
      }

      if (e.relatedTarget === null && e.clientY <= 0 && window.innerWidth >= 1024 && window.scrollY > 1800) {
        triggeredRef.current = true;
        markPopupSeen();
        document.removeEventListener('mouseleave', onMouseLeave);
        setOpen(true);
      }
    };

    document.addEventListener('mouseleave', onMouseLeave);
    return () => document.removeEventListener('mouseleave', onMouseLeave);
  }, []);

  /* Escape key close */
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') dismissModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  /* Auto-close cleanly after 4 seconds unless user is filling out the form */
  useEffect(() => {
    if (!open || isInteracting || isSubmitting || isSubmitted) return undefined;
    const timer = window.setTimeout(() => {
      dismissModal();
    }, AUTO_CLOSE_MS);
    return () => window.clearTimeout(timer);
  }, [open, isInteracting, isSubmitting, isSubmitted]);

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
        setTimeout(() => dismissModal(), 2400);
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
      onClick={dismissModal}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        backgroundColor: 'rgba(9, 9, 11, 0.84)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onFocusCapture={() => setIsInteracting(true)}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '460px',
          backgroundColor: '#09090B',
          border: '1px solid rgba(255, 255, 255, 0.22)',
          color: '#FFFFFF',
        }}
      >
        {/* Top Signature Luminous Accent Header + 4s Auto-Close Countdown Bar */}
        <div
          className="luminous-zone"
          style={{
            position: 'relative',
            padding: '0.85rem 1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
          }}
        >
          <span className="bracket-label" style={{ color: '#FFFFFF', fontSize: '0.72rem' }}>
            [Before You Go]
          </span>
          <button
            type="button"
            onClick={dismissModal}
            aria-label="Close audit dialog"
            style={{
              width: '32px',
              height: '32px',
              backgroundColor: 'rgba(9, 9, 11, 0.5)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>

          {!isInteracting && !isSubmitted && !isSubmitting && (
            <span
              aria-hidden="true"
              className="popup-autoclose-bar"
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: '2px',
                backgroundColor: '#FFFFFF',
                transformOrigin: 'left center',
                animation: `popupDrain ${AUTO_CLOSE_MS}ms linear forwards`,
              }}
            />
          )}
        </div>

        <div style={{ padding: '2rem 1.75rem' }}>
          {isSubmitted ? (
            <div style={{ padding: '1rem 0' }}>
              <CheckCircle2 size={36} color="#FF5938" style={{ marginBottom: '1rem' }} />
              <h3 id="audit-modal-title" style={{ fontSize: '1.5rem', color: '#FFFFFF', margin: '0 0 0.5rem' }}>
                Request Received.
              </h3>
              <p className="section-subcopy" style={{ margin: 0 }}>
                We will review your brand and send your audit within 24 hours.
              </p>
            </div>
          ) : (
            <>
              <h3 id="audit-modal-title" style={{ fontSize: '1.85rem', fontWeight: 700, lineHeight: 1.08, color: '#FFFFFF', margin: '0 0 0.75rem' }}>
                Want a Free 30-Min <span style={{ color: '#FF5938' }}>Brand Audit?</span>
              </h3>
              <p className="section-subcopy" style={{ fontSize: '0.94rem', margin: '0 0 1.5rem' }}>
                We will pinpoint where your website, ads, or local search presence is leaving leads on the table.
              </p>

              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem' }}>
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_subject" value="Exit-Intent Audit Request — EnZo Media" />

                <input type="text" name="name" autoComplete="name" required placeholder="Full Name" aria-label="Full Name" className="editorial-input" />
                <input type="email" name="email" autoComplete="email" required placeholder="Work Email" aria-label="Work Email" className="editorial-input" />
                <input type="tel" name="phone" autoComplete="tel" inputMode="tel" required placeholder="WhatsApp or mobile" aria-label="Phone Number" className="editorial-input" />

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

      <style>{`
        @keyframes popupDrain {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
      `}</style>
    </div>
  );
};

export default PopupModal;
