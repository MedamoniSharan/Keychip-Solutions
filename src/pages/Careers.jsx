import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import './Pages.css';

const openings = [
  {
    role: 'Design Verification Engineer (SystemVerilog / UVM)',
    location: 'Hyderabad | Bangalore | Noida',
    team: 'Design Verification (DV)',
  },
  {
    role: 'Physical Design Engineer (RTL-to-GDSII / CTS / STA)',
    location: 'Bangalore | Hyderabad',
    team: 'Physical Design (PD)',
  },
  {
    role: 'RTL Design Engineer (Verilog / SystemVerilog)',
    location: 'Bangalore | Noida',
    team: 'RTL Design & Development',
  },
  {
    role: 'SoC & Protocol Verification Specialist (PCIe / AXI / Ethernet)',
    location: 'Hyderabad | Bangalore | Noida',
    team: 'Protocol Verification',
  },
];

export default function Careers() {
  return (
    <main>
      <PageHero
        eyebrow="Talent Acquisition & Engineering Careers"
        title="Connecting organizations with capable VLSI engineering talent"
        description="Join Keychip Technologys across Hyderabad, Bangalore, and Noida—or partner with us to scale your Design Verification, Physical Design, and RTL teams."
      />

      <section className="section section--white" id="openings">
        <div className="container">
          <h2 style={{ fontSize: 'var(--text-h2)', color: 'var(--color-navy)', marginBottom: '2rem' }}>
            Current VLSI Opportunities &amp; Talent Focus
          </h2>
          <div className="page-grid-2">
            {openings.map((job) => (
              <div key={job.role} className="enterprise-card enterprise-card--pale">
                <div className="enterprise-card__tag">{job.team}</div>
                <h3>{job.role}</h3>
                <p style={{ marginBottom: '1.5rem' }}>Locations: {job.location}</p>
                <Link to="/contact" className="btn-pill btn-pill--primary">
                  Apply or inquire
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
