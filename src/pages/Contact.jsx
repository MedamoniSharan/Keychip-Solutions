import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import { companyInfo } from '../data/siteData';
import './Pages.css';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <PageHero
        eyebrow="Contact & Connect"
        title="Let's connect, collaborate and innovate together"
        description={`Reach out to Keychip Technologys at ${companyInfo.email} or connect with our engineering teams in Hyderabad, Bangalore, and Noida.`}
      />

      <section className="section section--pale">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-form">
              <h2 style={{ fontSize: '1.75rem', color: 'var(--color-navy)', marginBottom: '1.5rem' }}>
                Send us an inquiry
              </h2>

              {submitted ? (
                <div
                  style={{
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: 'var(--color-pale-blue)',
                    color: 'var(--color-navy)',
                    fontWeight: 500,
                  }}
                >
                  Thank you for contacting Keychip Technologys. Our team will respond via {companyInfo.email} shortly.
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input id="name" type="text" required className="form-control" placeholder="Your full name" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Work Email *</label>
                    <input id="email" type="email" required className="form-control" placeholder="you@company.com" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="topic">Service Area</label>
                    <select id="topic" className="form-control">
                      <option>Design Verification Services (DV)</option>
                      <option>Physical Design Services (PD)</option>
                      <option>RTL Design &amp; Development</option>
                      <option>Verification Automation Initiatives</option>
                      <option>Talent Acquisition &amp; Resource Solutions</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Project or Staffing Requirements *</label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      className="form-control"
                      placeholder="Share your VLSI project scope, protocol requirements, or staffing timeline..."
                    />
                  </div>
                  <button type="submit" className="btn-pill btn-pill--primary" style={{ width: '100%' }}>
                    Submit inquiry
                  </button>
                </form>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} id="locations">
              <div className="enterprise-card">
                <div className="enterprise-card__tag">Phone &amp; Direct Email</div>
                <h3>
                  <a href="tel:08885307117" style={{ color: 'var(--color-navy)' }}>
                    {companyInfo.phone}
                  </a>
                </h3>
                <p style={{ marginBottom: '0.5rem' }}>
                  Email:{' '}
                  <a href={`mailto:${companyInfo.email}`} style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
                    {companyInfo.email}
                  </a>
                </p>
                <p>For project inquiries, VLSI consulting, and engineering resource engagements.</p>
              </div>
              <div className="enterprise-card">
                <div className="enterprise-card__tag">Registered Office — Hyderabad</div>
                <h3>Kavuri Hills, Hyderabad</h3>
                <p style={{ marginBottom: '0.75rem' }}>{companyInfo.address}</p>
                <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                  Business Locations: Hyderabad | Bangalore | Noida
                </p>
              </div>
              <div className="enterprise-card">
                <div className="enterprise-card__tag">LinkedIn</div>
                <h3>Keychip Solutions</h3>
                <p style={{ marginBottom: '1rem' }}>Follow our latest company updates and VLSI engineering opportunities.</p>
                <a
                  href={companyInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill btn-pill--outline-navy"
                >
                  Visit LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
