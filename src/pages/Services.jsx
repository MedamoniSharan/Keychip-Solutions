import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import './Pages.css';

const serviceCatalog = [
  {
    id: 'dv',
    tag: '01 / Design Verification (DV)',
    title: 'Design Verification Services',
    desc: 'Comprehensive pre-silicon verification from IP-level blocks to full-chip SoC subsystems.',
    bullets: [
      'IP-level, subsystem and SoC-level verification support',
      'SystemVerilog and UVM testbench/environment development',
      'Test planning, test scenario development and regression execution',
      'Functional coverage analysis and coverage-closure support',
      'Assertion-based verification (SVA), debugging and sign-off support',
      'Protocol verification exposure: PCIe, AXI, AHB, APB, Ethernet, UART and SPI',
    ],
  },
  {
    id: 'pd',
    tag: '02 / Physical Design (PD)',
    title: 'Physical Design Services',
    desc: 'End-to-end physical implementation taking your RTL through clean GDSII sign-off.',
    bullets: [
      'RTL-to-GDSII implementation support',
      'Floorplanning and power-planning activities',
      'Placement, Clock Tree Synthesis (CTS) and routing support',
      'Timing optimization and Static Timing Analysis (STA)',
      'Physical verification and sign-off support',
    ],
  },
  {
    id: 'rtl',
    tag: '03 / RTL Design',
    title: 'RTL Design & Development',
    desc: 'Clean, synthesizable RTL design and subsystem integration tailored to your architecture.',
    bullets: [
      'Verilog and SystemVerilog RTL development',
      'IP integration and design optimization support',
      'Design debugging and functional analysis',
      'Low-power design support, based on project scope',
    ],
  },
  {
    id: 'automation',
    tag: '04 / Innovation',
    title: 'Verification Automation Initiatives',
    desc: 'Focused on exploring automation solutions that improve verification productivity and reduce repetitive engineering effort.',
    bullets: [
      'Automated testbench-generation workflows',
      'Verification planning assistance',
      'Automated test-scenario development',
      'Capabilities and deliverables tailored to product maturity and project scope',
    ],
  },
  {
    id: 'talent',
    tag: '05 / Staffing & Leadership',
    title: 'Talent Acquisition & Engineering Resource Solutions',
    desc: 'Connecting customer requirements with suitable, vetted VLSI engineering professionals.',
    bullets: [
      'Design Verification & SoC Verification specialists',
      'Physical Design & RTL Design engineers',
      'Protocol verification & VLSI technical leadership',
      'Flexible project-based and resource engagement models',
    ],
  },
];

export default function Services() {
  return (
    <main>
      <PageHero
        eyebrow="Our Services & Capabilities"
        title="Engineering expertise to support chip development"
        description="Specialized VLSI, ASIC, and SoC development support across Design Verification, Physical Design, RTL Design, Verification Automation, and Talent Solutions."
      />

      <section className="section section--white">
        <div className="container">
          <div className="page-grid-2">
            {serviceCatalog.map((srv) => (
              <div key={srv.id} id={srv.id} className="enterprise-card">
                <div className="enterprise-card__tag">{srv.tag}</div>
                <h3>{srv.title}</h3>
                <p>{srv.desc}</p>
                <ul>
                  {srv.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
            <Link to="/contact" className="btn-pill btn-pill--primary">
              Discuss your VLSI project requirements
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
