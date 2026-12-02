import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { portfolioCategories } from '../data/portfolio';

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const current = portfolioCategories.find((c) => c.id === category);

  useEffect(() => {
    if (!current) navigate('/gallery', { replace: true });
  }, [current, navigate]);

  if (!current) return null;

  return (
    <div className="sub-page">
      <section className="section-standard">
        <div className="container">
          <Link to="/gallery" className="back-link" style={{ marginTop: 0 }}>
            ← Back to Work Archive
          </Link>
          <span className="section-label">Portfolio Category</span>
          <h1 className="page-title">{current.name}</h1>
          <p className="page-description" style={{ marginBottom: '2.5rem' }}>
            Uncropped showcase of our {current.name.toLowerCase()} deliverables.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))', gap: '1.25rem' }}>
            {current.images.map((img, i) => (
              <div key={img} className="card" style={{ padding: '0.5rem', overflow: 'hidden', backgroundColor: '#09090B', aspectRatio: '4 / 5' }}>
                <img
                  src={img}
                  alt={`${current.name} ${i + 1}`}
                  width="560"
                  height="700"
                  loading="lazy"
                  decoding="async"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoryPage;
