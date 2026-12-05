import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import './Pages.css';

const articles = [
  {
    id: 1,
    category: 'Whitepaper',
    title: 'Overcoming IR-drop and thermal bottlenecks in 3nm Gate-All-Around (GAA) chiplet architectures',
    summary: 'Architectural guidelines for power grid optimization, thermal-aware floorplanning, and multi-die signoff.',
  },
  {
    id: 2,
    category: 'Case study',
    title: '4nm AI inference SoC physical design & timing closure across 120M+ gates',
    summary: 'How Keychip delivered 15% lower dynamic power and first-pass silicon for a hyperscale AI partner.',
  },
  {
    id: 3,
    category: 'Thought leadership',
    title: 'Why shift-left formal verification is redefining first-pass silicon economics',
    summary: 'Dr. Arvind Nair explores how early formal property checking eliminates late-stage RTL respins.',
  },
  {
    id: 4,
    category: 'Case study',
    title: 'ISO 26262 ASIL-D verification for next-gen automotive ADAS controller',
    summary: 'Building automated fault-injection UVM environments that cut regression cycles by 40%.',
  },
  {
    id: 5,
    category: 'Thought leadership',
    title: 'The heterogeneous chiplet equation: UCIe interconnect challenges',
    summary: 'Solving die-to-die latency, packaging yield, and testability in multi-vendor chiplet ecosystems.',
  },
  {
    id: 6,
    category: 'Whitepaper',
    title: 'Shift-left emulation strategies for complex automotive and 5G SoCs',
    summary: 'Enabling firmware and Linux BSP bring-up four months ahead of physical tape-out.',
  },
];

const categories = ['All', 'Whitepaper', 'Case study', 'Thought leadership'];

export default function Insights() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? articles : articles.filter((a) => a.category === filter);

  return (
    <main>
      <PageHero
        eyebrow="Insights"
        title="Engineering perspectives, whitepapers & case studies"
        description="Explore technical deep dives from Keychip Solutions' silicon architects, verification leads, and embedded systems experts."
      />

      <section className="section section--white">
        <div className="container">
          <div className="filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${filter === cat ? 'filter-pill--active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="page-grid-3">
            {filtered.map((item) => (
              <div key={item.id} className="enterprise-card">
                <div className="enterprise-card__tag">{item.category}</div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
