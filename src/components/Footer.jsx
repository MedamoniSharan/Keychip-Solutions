import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Linkedin, Globe, Mail, MapPin, Phone } from 'lucide-react';
import KeychipLogo from './KeychipLogo';
import { footerColumns, companyInfo } from '../data/siteData';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Pre-Footer Let's Connect Band */}
      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2 className="cta-banner__title">Let&apos;s connect, collaborate and innovate together</h2>
            <p className="cta-banner__desc">
              Partner with Keychip Technologys across Hyderabad, Bangalore, and Noida for Design Verification, Physical Design, RTL Design, and VLSI talent solutions.
            </p>
          </div>
          <Link to="/contact" className="btn-pill btn-pill--primary">
            <span>Start a conversation</span>
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          {/* Newsletter */}
          <div className="footer-newsletter">
            <p className="footer-newsletter__heading">
              Keep updated with Keychip Technologys VLSI &amp; semiconductor updates
            </p>
            <form className="footer-newsletter__form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                className="footer-newsletter__input"
                placeholder="Work Email*"
                aria-label="Work Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="footer-newsletter__btn">
                Submit
              </button>
            </form>
            {subscribed && (
              <p className="footer-newsletter__feedback">
                Thank you for subscribing to Keychip Technologys updates.
              </p>
            )}
          </div>

          {/* Social & Culture Hashtag Strip */}
          <div className="footer-social-row">
            <div>
              <div className="footer-social__label">Connect with us</div>
              <div className="footer-social__icons">
                <a
                  href={companyInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social__icon"
                  aria-label="Keychip Solutions LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="footer-social__icon"
                  aria-label="Email Keychip Technologys"
                >
                  <Mail size={18} />
                </a>
                <a
                  href="tel:08885307117"
                  className="footer-social__icon"
                  aria-label="Call Keychip Technologys"
                >
                  <Phone size={18} />
                </a>
                <Link to="/contact#locations" className="footer-social__icon" aria-label="Locations">
                  <MapPin size={18} />
                </Link>
                <Link to="/services" className="footer-social__icon" aria-label="Services">
                  <Globe size={18} />
                </Link>
              </div>
            </div>

            <div className="footer-hashtags">
              <a
                href={companyInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-hashtag-card"
              >
                <div className="footer-hashtag-card__tag">#KeychipSolutions</div>
                <div className="footer-hashtag-card__net">LinkedIn Profile &rarr;</div>
              </a>
              <div className="footer-hashtag-card">
                <div className="footer-hashtag-card__tag">Hyderabad | Bangalore | Noida</div>
                <div className="footer-hashtag-card__net">Business Locations</div>
              </div>
              <a href={`mailto:${companyInfo.email}`} className="footer-hashtag-card">
                <div className="footer-hashtag-card__tag">{companyInfo.email}</div>
                <div className="footer-hashtag-card__net">Direct Engineering Inquiry</div>
              </a>
            </div>
          </div>

          {/* 5-Column Directory */}
          <div className="footer-directory">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="footer-directory__title">{col.title}</h3>
                <ul className="footer-directory__list">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="footer-directory__link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <KeychipLogo variant="light" height={42} />
            <div>
              Established {companyInfo.established} &bull; &copy; {new Date().getFullYear()} Keychip Technologys (Keychip Solutions). All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
