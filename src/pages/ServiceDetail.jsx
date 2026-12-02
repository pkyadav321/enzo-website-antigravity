import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { servicesData } from '../data/servicesData';

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = servicesData[serviceId];

  if (!service) {
    return (
      <div className="sub-page" style={{ display: 'flex', alignItems: 'center', minHeight: '75vh' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <span className="section-label">404 · Service</span>
          <h1 className="page-title">Service Not Found</h1>
          <p className="page-description" style={{ marginBottom: '2rem' }}>
            This service URL does not match an active offering. Browse our full directory of all 10 services instead.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/services" className="btn-primary">View All 10 Services →</Link>
            <Link to="/" className="btn-ghost">Back to Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sub-page">
      {/* Hero */}
      <section className="section-standard" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <Link to="/services" className="back-link" style={{ marginTop: 0 }}>
            ← All Services
          </Link>
          <span className="section-label">Service {service.num} · {service.tagline}</span>
          <h1 className="page-title" style={{ maxWidth: '18ch' }}>
            {service.title}
          </h1>
          <p className="page-description" style={{ marginBottom: '2rem' }}>
            {service.what}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
            <Link to="/#contact" className="btn-primary">
              Get a Free Consultation
              <ArrowUpRight size={16} />
            </Link>
            <Link to="/gallery" className="btn-ghost">
              Inspect Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Metrics Strip */}
      <section className="section-tight" style={{ backgroundColor: 'var(--section-bg)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem' }}>
          {[
            { val: '95%', label: 'Client Retention' },
            { val: '3×', label: 'Avg ROI Target' },
            { val: '7–10d', label: 'Typical Launch Time' },
            { val: '50+', label: 'Brands Served' },
          ].map((s) => (
            <div key={s.label} className="stat-card">
              <div className="stat-value">{s.val}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Rationale & Framework */}
      <section className="section-standard" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="service-detail-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 5fr) minmax(0, 7fr)', gap: '4rem', alignItems: 'start' }}>
            <div>
              <span className="section-label">Why It Matters</span>
              <h2 className="section-heading">
                The <span className="text-accent">Rationale.</span>
              </h2>
              <p className="section-subcopy" style={{ marginBottom: '2rem' }}>
                {service.why}
              </p>

              <h3 style={{ fontSize: '0.875rem', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', margin: '0 0 1rem' }}>
                Key Deliverables
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.75rem' }}>
                {service.deliverables.map((d) => (
                  <li key={d} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-primary)', fontSize: '0.96rem', fontWeight: 500 }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '6px',
                        backgroundColor: 'rgba(255, 77, 0, 0.14)',
                        color: 'var(--primary-light)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Check size={14} />
                    </span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="section-label">Execution Model</span>
              <h2 className="section-heading">
                Our <span className="text-accent">Framework.</span>
              </h2>
              <p className="section-subcopy" style={{ marginBottom: '2rem' }}>
                {service.how}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                {service.steps.map((step, i) => (
                  <div key={step.title} className="card" style={{ padding: '1.5rem' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary-light)', marginBottom: '0.6rem' }}>
                      0{i + 1}
                    </div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.5rem' }}>
                      {step.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-standard" style={{ textAlign: 'center', backgroundColor: 'var(--section-bg)' }}>
        <div className="container" style={{ maxWidth: '680px' }}>
          <h2 className="section-heading">
            Ready to scale with <span className="text-accent">{service.title}?</span>
          </h2>
          <p className="section-subcopy" style={{ margin: '0 auto 2rem' }}>
            Book a free 30-minute strategy session to review scope, timelines, and expected ROI.
          </p>
          <Link to="/#contact" className="btn-primary">
            Book a Strategy Call
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;
