import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ClientLogos from '../components/ClientLogos';
import Testimonials from '../components/Testimonials';

const About = () => (
  <div className="about-page">
    <section className="about-hero">
      <div className="container">
        <span className="section-label">Our Identity</span>
        <h1 className="about-title">
          Welcome to <span className="text-accent">The Enzo Media.</span>
        </h1>
        <p className="about-description">
          We are a Varanasi-headquartered creative performance agency built for brands that measure marketing in booked revenue — combining sharp visual craft with disciplined paid media and local SEO.
        </p>
      </div>
    </section>

    <section className="about-section">
      <div className="container">
        <div className="about-grid">
          <div>
            <h2 className="about-sub-title">
              The Enzo <span className="text-accent">Methodology.</span>
            </h2>
            <p className="about-text">
              Creative and performance data should never sit in separate silos. An ad with weak messaging fails even with perfect targeting; great creative fails without clean conversion tracking.
            </p>
            <p className="about-text">
              We bring strategy, production, web engineering, and paid media under one roof for ambitious brands across Varanasi, Gonda, Ayodhya, Prayagraj, and Delhi NCR.
            </p>
          </div>

          <div className="stats-grid">
            {[
              { value: '100K+', label: 'Leads Generated' },
              { value: '50+', label: 'Clients Served' },
              { value: '3+', label: 'Years in Market' },
              { value: '3×', label: 'Avg ROI Target' },
            ].map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="quote-section">
      <div className="container">
        <h2 className="big-quote">
          “WE DON&apos;T JUST MANAGE AD SPEND. WE ENGINEER <span className="text-accent">MARKET DOMINANCE.</span>”
        </h2>
        <div className="quote-footer">
          <div className="quote-line" />
          <span className="quote-tag">ENZO STRATEGY CORE</span>
          <div className="quote-line" />
        </div>
      </div>
    </section>

    <ClientLogos />

    <section className="about-section">
      <div className="container">
        <div className="section-header-centered">
          <span className="section-label">Core Values</span>
          <h2 className="about-sub-title">
            What We Stand <span className="text-accent">For.</span>
          </h2>
        </div>

        <div className="values-grid">
          {[
            { title: 'Radical Transparency', desc: 'Your ad account stays in your name. Weekly reporting covers real leads and cost-per-acquisition — zero fluff.' },
            { title: 'Launch Velocity', desc: 'Speed compounds results. We ship first campaigns in 7–10 days and iterate weekly on real audience data.' },
            { title: 'Obsessive Craft', desc: 'From 3-second video hooks to sub-2s websites, every touchpoint is built to elevate your brand positioning.' },
          ].map((v) => (
            <div key={v.title} className="value-item">
              <h3 className="value-title">{v.title}</h3>
              <p className="value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="about-section">
      <div className="container">
        <div className="mission-grid">
          <div className="mission-card">
            <h3 className="mission-title">The Mission.</h3>
            <p className="mission-text">
              Eliminate guesswork in digital marketing and give regional and national brands a clear, accountable system for repeatable customer acquisition.
            </p>
          </div>
          <div className="mission-card">
            <h3 className="mission-title">The Vision.</h3>
            <p className="mission-text">
              Become North India&apos;s benchmark creative performance partner — where editorial-grade storytelling meets rigorous revenue engineering.
            </p>
          </div>
        </div>
      </div>
    </section>

    <Testimonials />

    <section className="about-cta-section">
      <div className="container">
        <h2 className="about-cta-title">
          Ready to build a <span className="text-accent">scalable growth engine?</span>
        </h2>
        <Link to="/#contact" className="btn-primary">
          Let&apos;s Start Your Project
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  </div>
);

export default About;
