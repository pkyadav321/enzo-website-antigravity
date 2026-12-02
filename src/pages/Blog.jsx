import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const blogPosts = [
  {
    id: 'best-digital-marketing-varanasi-2026',
    title: 'How to Find the Best Digital Marketing Agency in Varanasi in 2026',
    date: 'May 14, 2026',
    excerpt: 'Stop wasting ad spend on vanity impressions. Here is how to evaluate performance marketing and local SEO agencies in UP.',
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0db?q=75&w=800&auto=format&fit=crop',
  },
  {
    id: 'facebook-ads-failing-2026',
    title: 'Why Facebook Ads Are Failing in 2026 (And What to Do Instead)',
    date: 'May 13, 2026',
    excerpt: 'Why boosted posts stopped converting in India — and the creative testing & pixel signals required to recover ROAS.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=75&w=800&auto=format&fit=crop',
  },
  {
    id: 'real-estate-marketing-strategy-2026',
    title: 'Digital Marketing Strategy for Real Estate Businesses: The 2026 Playbook',
    date: 'May 12, 2026',
    excerpt: 'The exact paid search, local SEO, and video funnel top developers in Delhi NCR and Ayodhya use to book qualified site visits.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=75&w=800&auto=format&fit=crop',
  },
  {
    id: 'website-performance-seo-2026',
    title: 'Why Website Speed is the Ultimate SEO Ranking Factor in 2026',
    date: 'May 11, 2026',
    excerpt: 'Heavy pages bleed paid clicks and search rankings. Learn how Core Web Vitals directly improve lead volume.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=75&w=800&auto=format&fit=crop',
  },
  {
    id: 'brand-identity-scaling-business',
    title: 'Beyond Logos: How to Build a Brand Identity That Scales',
    date: 'May 10, 2026',
    excerpt: 'How cohesive typography, packaging, and visual systems let businesses charge stronger margins and win instant trust.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=75&w=800&auto=format&fit=crop',
  },
  {
    id: 'b2b-lead-generation-strategies',
    title: 'B2B Lead Generation: Outreach & Search Strategies That Convert',
    date: 'May 9, 2026',
    excerpt: 'Move past cold spam. A practical blueprint for capturing high-ticket B2B inquiries via Google Search and LinkedIn.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=75&w=800&auto=format&fit=crop',
  },
  {
    id: 'local-seo-ai-trends-2026',
    title: 'Top Digital Marketing & Local SEO Trends for Indian Businesses in 2026',
    date: 'May 8, 2026',
    excerpt: 'How Google Maps 3-Pack dominance and regional Hinglish creative hooks outperform generic metro-agency templates.',
    image: 'https://images.unsplash.com/photo-1596495577886-d925f1b75389?q=75&w=800&auto=format&fit=crop',
  },
  {
    id: 'ai-importance-2026',
    title: 'Why AI is the Backbone of Creative Strategy in 2026',
    date: 'May 4, 2026',
    excerpt: 'How product-locked AI visuals and rapid hook testing slash production costs while increasing campaign output.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=75&w=800&auto=format&fit=crop',
  },
  {
    id: 'performance-creative',
    title: 'The Death of "Vanilla" Ad Creative',
    date: 'April 20, 2026',
    excerpt: 'Why editorial visual craft beats generic discount templates across Meta and YouTube feeds.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=75&w=800&auto=format&fit=crop',
  },
];

const Blog = () => {
  return (
    <div className="sub-page">
      <section className="section-standard" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <Link to="/" className="back-link" style={{ marginTop: 0 }}>
            ← Back to Home
          </Link>
          <span className="section-label">Editorial Insights</span>
          <h1 className="page-title">
            Playbooks on <span className="text-accent">Growth.</span>
          </h1>
          <p className="page-description">
            Actionable breakdowns on paid ads, local SEO, website speed, and brand positioning tailored for Indian businesses.
          </p>
        </div>
      </section>

      <section className="section-standard">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.5rem' }}>
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="card"
                style={{ overflow: 'hidden', textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ aspectRatio: '16 / 10', width: '100%', overflow: 'hidden', backgroundColor: '#0E0E11' }}>
                  <img
                    src={post.image}
                    alt={post.title}
                    width="800"
                    height="500"
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', gap: '1rem' }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-tertiary)', marginBottom: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {post.date}
                    </div>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 0.75rem', lineHeight: 1.25 }}>
                      {post.title}
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65, margin: 0 }}>
                      {post.excerpt}
                    </p>
                  </div>
                  <span style={{ color: 'var(--primary-light)', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.8125rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    Read Article <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
