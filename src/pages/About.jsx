import React from 'react';
import PageHero from '../components/PageHero';
import AnimatedCounter from '../components/AnimatedCounter';
import { statsData } from '../data/siteData';
import keychipChipletImg from '../assets/images/keychip-chiplet.jpg';
import './Pages.css';

const missionPoints = [
  {
    tag: '01 / Services',
    title: 'Quality-Focused Semiconductor Delivery',
    body: 'Deliver quality-focused semiconductor engineering services across Design Verification (DV), Physical Design (PD), and RTL Design.',
  },
  {
    tag: '02 / Partnerships',
    title: 'Dependable Long-Term Relationships',
    body: 'Build strong, collaborative relationships with customers and technology partners aligned with project milestones.',
  },
  {
    tag: '03 / Talent & Automation',
    title: 'VLSI Talent & Verification Automation',
    body: 'Connect organizations with capable VLSI engineering talent while encouraging automation and continuous improvement in verification workflows.',
  },
];

const whyWork = [
  'Semiconductor-focused service approach',
  'Technical talent across key VLSI domains',
  'Flexible project and resource engagement models',
  'Focus on quality, collaboration, and continuous improvement',
];

export default function About() {
  return (
    <main>
      <PageHero
        eyebrow="About Our Business • Established 19 October 2023"
        title="Keychip Technologys — Semiconductor Engineering & VLSI Solutions"
        description="Established on 19 October 2023, Keychip Technologys is a semiconductor engineering and technology services company focused on VLSI, ASIC, and SoC development support."
      />

      <section className="section section--white">
        <div className="container">
          <div className="page-grid-2" style={{ alignItems: 'center', gap: '3.5rem' }}>
            <div>
              <h2 style={{ fontSize: 'var(--text-h2)', color: 'var(--color-navy)', marginBottom: '1.25rem' }}>
                Practical technology solutions for complex chip development
              </h2>
              <p style={{ color: 'var(--color-secondary-text)', marginBottom: '1.25rem', lineHeight: 1.7 }}>
                We aim to help semiconductor and product-development organizations address engineering challenges through specialized services, skilled technical professionals, and practical technology solutions.
              </p>
              <p style={{ color: 'var(--color-secondary-text)', lineHeight: 1.7 }}>
                Our core business areas span Design Verification (DV), Physical Design (PD), RTL Design &amp; Development, and verification automation initiatives—delivered with a quality-focused and collaborative approach.
              </p>
            </div>
            <div style={{ borderRadius: 'var(--radius-card)', overflow: 'hidden', boxShadow: 'var(--shadow-card)' }}>
              <img src={keychipChipletImg} alt="Keychip Solutions multi-chiplet silicon architecture" style={{ width: '100%', height: 380, objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--pale" id="vision">
        <div className="container">
          <div className="enterprise-card" style={{ marginBottom: '2.5rem', backgroundColor: 'var(--color-navy)', color: '#FFFFFF', border: 'none' }}>
            <div className="enterprise-card__tag" style={{ color: 'var(--color-light-blue)' }}>Our Vision</div>
            <h3 style={{ color: '#FFFFFF', fontSize: 'clamp(1.4rem, 2.4vw, 2rem)', marginBottom: 0 }}>
              To become a trusted semiconductor engineering partner, recognized for reliable delivery, technical capability, and innovation in next-generation chip development.
            </h3>
          </div>

          <h2 style={{ fontSize: 'var(--text-h2)', color: 'var(--color-navy)', marginBottom: '1.75rem' }}>Our Mission</h2>
          <div className="page-grid-3">
            {missionPoints.map((p) => (
              <div key={p.tag} className="enterprise-card">
                <div className="enterprise-card__tag">{p.tag}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white" id="approach">
        <div className="container">
          <div className="page-grid-2" id="why">
            <div className="enterprise-card enterprise-card--pale">
              <div className="enterprise-card__tag">Our Business Approach</div>
              <h3>Aligned with customer project requirements</h3>
              <p>
                We support semiconductor organizations through engineering services, project-based delivery, technical resource deployment, and development of automation solutions. Engagement scope, deliverables, and staffing are aligned with each customer&apos;s project requirements.
              </p>
            </div>

            <div className="enterprise-card">
              <div className="enterprise-card__tag">Why Keychip Technologys</div>
              <h3>Built for semiconductor engineering</h3>
              <ul>
                {whyWork.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="stats-grid" style={{ paddingTop: '3.5rem', paddingBottom: 0 }}>
            {statsData.metrics.map((m) => (
              <div key={m.label}>
                <div className="stat-item__value" style={{ fontSize: '2.5rem' }}>
                  <AnimatedCounter from={m.from} to={m.to} prefix={m.prefix} suffix={m.suffix} />
                </div>
                <div className="stat-item__label">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
