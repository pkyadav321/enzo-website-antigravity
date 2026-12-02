import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { portfolioCategories } from '../data/portfolio';

export default function GalleryPage() {
  const [selectedCat, setSelectedCat] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const allImages = portfolioCategories.flatMap((category) =>
    category.images.map((img, i) => ({
      src: img,
      categoryId: category.id,
      category: category.name,
      label: `${category.name} — ${String(i + 1).padStart(2, '0')}`,
    }))
  );

  const visibleImages =
    selectedCat === 'all' ? allImages : allImages.filter((item) => item.categoryId === selectedCat);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  return (
    <div style={{ paddingTop: '76px' }}>
      <section className="band-dark section-standard" style={{ borderBottom: '1px solid var(--obsidian-rule)' }}>
        <div className="container">
          <Link to="/" className="back-link">← Back to Home</Link>
          <span className="section-label">Archive ({allImages.length} Works)</span>
          <h1 className="page-title">
            Work <span className="serif-italic text-accent">Archive.</span>
          </h1>
          <p className="page-description" style={{ marginBottom: '2.25rem' }}>
            Every social campaign, print ad, and brochure shown uncropped. Select a category or click any plate to inspect full resolution.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }} role="tablist" aria-label="Filter portfolio">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCat === 'all'}
              onClick={() => setSelectedCat('all')}
              style={{
                padding: '0.5rem 1.1rem',
                borderRadius: '999px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                cursor: 'pointer',
                border: `1px solid ${selectedCat === 'all' ? 'var(--ink-light)' : 'var(--obsidian-rule-strong)'}`,
                backgroundColor: selectedCat === 'all' ? 'var(--ink-light)' : 'transparent',
                color: selectedCat === 'all' ? 'var(--obsidian)' : 'var(--ink-light-muted)',
              }}
            >
              All ({allImages.length})
            </button>
            {portfolioCategories.map((cat) => {
              const active = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCat(cat.id)}
                  style={{
                    padding: '0.5rem 1.1rem',
                    borderRadius: '999px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    cursor: 'pointer',
                    border: `1px solid ${active ? 'var(--ink-light)' : 'var(--obsidian-rule-strong)'}`,
                    backgroundColor: active ? 'var(--ink-light)' : 'transparent',
                    color: active ? 'var(--obsidian)' : 'var(--ink-light-muted)',
                  }}
                >
                  {cat.name} ({cat.images.length})
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band-light section-standard">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 310px), 1fr))', gap: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
            {visibleImages.map((item) => (
              <article key={item.src} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => setLightbox(item)}
                  style={{
                    padding: '1rem',
                    backgroundColor: 'var(--stone)',
                    border: 'none',
                    borderRadius: 0,
                    aspectRatio: '4 / 5',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    width="560"
                    height="700"
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </button>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.45rem', borderTop: '1px solid var(--bone-rule)', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-dark-muted)' }}>
                  <span>{item.label}</span>
                  <span>Inspect ↗</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.label}
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 2000,
            backgroundColor: 'rgba(10, 10, 9, 0.92)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 'min(94vw, 860px)',
              maxHeight: '92vh',
              backgroundColor: 'var(--obsidian)',
              border: '1px solid var(--obsidian-rule-strong)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.9rem 1.25rem', borderBottom: '1px solid var(--obsidian-rule)', color: 'var(--ink-light)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>{lightbox.label}</span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                style={{
                  width: '36px',
                  height: '36px',
                  background: 'transparent',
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
            </div>
            <div style={{ padding: '1.25rem', overflow: 'auto', display: 'flex', justifyContent: 'center' }}>
              <img src={lightbox.src} alt={lightbox.label} style={{ maxHeight: '78vh', width: 'auto', objectFit: 'contain' }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
