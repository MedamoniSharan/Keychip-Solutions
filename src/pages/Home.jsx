import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import keychipLogoImg from '../assets/logos/keychip-logo.jpg';
import {
  heroData,
  statsData,
  solutionsStrip,
  caseStudies,
  insightsData,
  partnersData,
  thinkingCards,
} from '../data/siteData';
import './Home.css';

const revealProps = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

export default function Home() {
  const [slideIdx, setSlideIdx] = useState(0);
  const maxSlide = caseStudies.length - 1;

  const handlePrev = () => setSlideIdx((prev) => (prev <= 0 ? maxSlide : prev - 1));
  const handleNext = () => setSlideIdx((prev) => (prev >= maxSlide ? 0 : prev + 1));

  return (
    <main>
      {/* 1. Asymmetric Bento Hero */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-bento">
            <motion.div
              className="hero-main-card"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={heroData.image}
                alt="Keychip Solutions AI silicon microchip architecture"
                className="hero-main-card__bg"
              />
              <div className="hero-chip-die-logo" aria-hidden="true">
                <img src={keychipLogoImg} alt="" />
              </div>
              <div className="hero-main-card__scrim" />
              <div className="hero-main-card__content">
                <h1 className="hero-main-card__title">{heroData.headline}</h1>
                <p className="hero-main-card__subtitle">{heroData.subheadline}</p>
                <Link to={heroData.ctaTo} className="btn-pill btn-pill--light">
                  <span>{heroData.ctaLabel}</span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="hero-side-stack"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {heroData.sideCards.map((card) => (
                <Link
                  key={card.id}
                  to={card.to}
                  className={`hero-side-card hero-side-card--${card.variant}`}
                >
                  <div>
                    <div className="hero-side-card__badge">{card.badge}</div>
                    <h2 className="hero-side-card__title">{card.title}</h2>
                  </div>
                  <div className="hero-side-card__footer">
                    <span
                      className={`circle-arrow ${
                        card.variant === 'primary' ? 'circle-arrow--light-blue' : 'circle-arrow--primary'
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Intro Statement */}
      <motion.section className="section section--white" {...revealProps}>
        <div className="container">
          <p className="intro-stats__lead" style={{ marginBottom: '2rem' }}>{statsData.lead}</p>
          <Link to={statsData.ctaTo} className="btn-pill btn-pill--outline-navy">
            <span>{statsData.ctaLabel}</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </motion.section>

      {/* 3. End-to-End Engineering Solutions Strip */}
      <motion.section className="section section--pale" {...revealProps}>
        <div className="container">
          <div className="section-header-block">
            <h2>Providing end-to-end silicon &amp; engineering solutions</h2>
            <p>
              We deliver full-lifecycle chip design, verification, embedded software, and hardware systems that power global technology leaders.
            </p>
          </div>

          <div className="solutions-grid">
            {solutionsStrip.map((sol) => (
              <Link key={sol.id} to={sol.to} className="solution-card">
                <div className="solution-card__media">
                  <img src={sol.image} alt={sol.title} loading="lazy" />
                  {sol.brandedChip === 'center' && (
                    <div className="solution-chip-die-logo--center" aria-hidden="true">
                      <img src={keychipLogoImg} alt="" />
                    </div>
                  )}
                  {sol.brandedChip === 'corner' && (
                    <div className="solution-chip-die-logo--corner" aria-hidden="true">
                      <img src={keychipLogoImg} alt="" />
                    </div>
                  )}
                </div>
                <div className="solution-card__body">
                  <div>
                    <h3 className="solution-card__title">{sol.title}</h3>
                    <p className="solution-card__desc">{sol.summary}</p>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <span className="circle-arrow circle-arrow--outline">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 4. Case Studies Carousel (Deep Navy) */}
      <motion.section className="section section--navy" {...revealProps}>
        <div className="container">
          <div className="carousel-header">
            <p className="carousel-header__text">
              Over the last 15+ years, we&apos;ve partnered with industry pioneers to deliver groundbreaking silicon innovations, one tape-out at a time.
            </p>
            <div className="carousel-controls">
              <button
                type="button"
                className="carousel-btn"
                onClick={handlePrev}
                aria-label="Previous case study"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="carousel-btn"
                onClick={handleNext}
                aria-label="Next case study"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(calc(-${slideIdx} * (50% + 0.75rem)))`,
              }}
            >
              {caseStudies.map((cs) => (
                <Link key={cs.id} to={cs.to} className={`case-card case-card--${cs.variant}`}>
                  <div>
                    <div className="case-card__industry">{cs.industry}</div>
                    <h3 className="case-card__title">{cs.title}</h3>
                    <p className="case-card__desc">{cs.description}</p>
                  </div>
                  <div className="case-card__footer">
                    <span
                      className={`circle-arrow ${
                        cs.variant === 'pale' ? 'circle-arrow--primary' : 'circle-arrow--light-blue'
                      }`}
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="carousel-dots" aria-label="Carousel pagination">
            {caseStudies.map((cs, i) => (
              <button
                key={cs.id}
                type="button"
                className={`carousel-dot ${slideIdx === i ? 'carousel-dot--active' : ''}`}
                onClick={() => setSlideIdx(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </motion.section>

      {/* 5. Our Insights Bento Grid */}
      <motion.section className="section section--white" {...revealProps}>
        <div className="container">
          <div className="insights-header">
            <h2>Our insights</h2>
            <Link to="/insights" className="btn-pill btn-pill--outline-navy">
              View all
            </Link>
          </div>

          <div className="insights-bento">
            <Link to={insightsData.featured.to} className="insights-featured">
              <img
                src={insightsData.featured.image}
                alt={insightsData.featured.title}
                className="insights-featured__bg"
                loading="lazy"
              />
              <div className="insights-featured__scrim" />
              <div className="insights-featured__content">
                <div className="insights-featured__badge">{insightsData.featured.badge}</div>
                <h3 className="insights-featured__title">{insightsData.featured.title}</h3>
              </div>
            </Link>

            <div className="insights-right">
              <Link to={insightsData.topRight.to} className="insight-card insight-card--primary">
                <div>
                  <div className="insight-card__badge">{insightsData.topRight.badge}</div>
                  <h3 className="insight-card__title">{insightsData.topRight.title}</h3>
                </div>
                <div className="insight-card__footer">
                  <span className="circle-arrow circle-arrow--light-blue">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>

              <div className="insights-right-bottom">
                <Link to={insightsData.bottomLeft.to} className="insight-card insight-card--pale">
                  <div>
                    <div className="insight-card__badge">{insightsData.bottomLeft.badge}</div>
                    <h3 className="insight-card__title">{insightsData.bottomLeft.title}</h3>
                  </div>
                  <div className="insight-card__footer">
                    <span className="circle-arrow circle-arrow--primary">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>

                <Link to={insightsData.bottomRight.to} className="insight-card insight-card--white">
                  <div>
                    <div className="insight-card__badge">{insightsData.bottomRight.badge}</div>
                    <h3 className="insight-card__title">{insightsData.bottomRight.title}</h3>
                  </div>
                  <div className="insight-card__footer">
                    <span className="circle-arrow circle-arrow--outline">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* 6. Ecosystem & EDA Partners */}
      <motion.section className="section section--pale" {...revealProps}>
        <div className="container">
          <div className="partners-header">
            <h2>Technology &amp; Ecosystem Alliances</h2>
            <p>Collaborating with leading EDA, IP, and silicon foundry ecosystems worldwide.</p>
          </div>
          <div className="partners-grid">
            {partnersData.map((partner) => (
              <div key={partner.name} className="partner-card">
                <div>
                  <div className="partner-card__name">{partner.name}</div>
                  <div className="partner-card__cat">{partner.category}</div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
                  <span className="circle-arrow circle-arrow--outline" style={{ width: 36, height: 36 }}>
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* 7. Shaping the Future Split Section */}
      <motion.section className="section section--navy" {...revealProps}>
        <div className="container">
          <div className="thinking-split">
            <div>
              <h2 className="thinking-split__title">
                Shaping the future with innovative thinking
              </h2>
              <Link to="/insights" className="btn-pill btn-pill--outline-white">
                <span>Explore insights</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="thinking-cards">
              {thinkingCards.map((card, idx) => (
                <Link
                  key={card.id}
                  to={card.to}
                  className={`thinking-card ${
                    idx === 0 ? 'thinking-card--light-blue' : 'thinking-card--pale'
                  }`}
                >
                  <h3 className="thinking-card__title">{card.title}</h3>
                  <div>
                    <div className="thinking-card__author">— {card.author}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 8. Key Metrics Strip (Moved to Bottom) */}
      <motion.section className="section section--white" {...revealProps}>
        <div className="container">
          <div className="stats-grid" style={{ paddingBottom: 0 }}>
            {statsData.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="stat-item__value">
                  <AnimatedCounter
                    from={metric.from}
                    to={metric.to}
                    prefix={metric.prefix}
                    suffix={metric.suffix}
                  />
                </div>
                <div className="stat-item__label">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </main>
  );
}
