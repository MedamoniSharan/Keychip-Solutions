import React from 'react';
import PageHero from '../components/PageHero';
import './Pages.css';

const focusAreas = [
  {
    id: 'semiconductors',
    tag: 'High-Speed Interfaces',
    title: 'PCIe & SerDes Subsystems',
    desc: 'Protocol verification and subsystem validation for PCIe Gen interfaces, ensuring compliance, throughput, and clean regression closure.',
  },
  {
    id: 'soc',
    tag: 'On-Chip Interconnects',
    title: 'AXI, AHB & APB Bus Fabrics',
    desc: 'SystemVerilog/UVM verification and RTL integration across AMBA AXI, AHB, and APB interconnects in complex multi-core SoCs.',
  },
  {
    id: 'networking',
    tag: 'Connectivity & Peripherals',
    title: 'Ethernet, UART & SPI',
    desc: 'IP-level and subsystem verification for Ethernet MAC/PHY interfaces along with UART and SPI peripheral controllers.',
  },
  {
    id: 'asic',
    tag: 'Full-Chip Implementation',
    title: 'ASIC & SoC Development',
    desc: 'Integrated support from RTL design and UVM verification through floorplanning, CTS, STA, and physical sign-off.',
  },
  {
    id: 'automation-domain',
    tag: 'Productivity',
    title: 'Verification Automation',
    desc: 'Workflow automation for testbench generation, verification planning, and test-scenario creation to reduce repetitive effort.',
  },
  {
    id: 'resource-domain',
    tag: 'Staffing',
    title: 'VLSI Technical Teams',
    desc: 'On-demand engineering talent across DV, PD, RTL, protocol verification, and VLSI technical leadership.',
  },
];

export default function Industries() {
  return (
    <main>
      <PageHero
        eyebrow="Domains & Protocol Exposure"
        title="Specialized VLSI capabilities for semiconductor product teams"
        description="Supporting semiconductor and product-development organizations with deep protocol exposure and end-to-end ASIC/SoC engineering."
      />

      <section className="section section--white">
        <div className="container">
          <div className="page-grid-3">
            {focusAreas.map((ind) => (
              <div key={ind.id} id={ind.id} className="enterprise-card enterprise-card--pale">
                <div className="enterprise-card__tag">{ind.tag}</div>
                <h3>{ind.title}</h3>
                <p>{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
