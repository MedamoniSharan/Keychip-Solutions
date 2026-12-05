import React from 'react';
import { motion } from 'framer-motion';

export default function PageHero({ eyebrow, title, description }) {
  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #071D40 0%, #114A9B 100%)',
        color: '#FFFFFF',
        paddingBlock: 'clamp(4rem, 7vw, 6rem)',
      }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ maxWidth: 780 }}
        >
          {eyebrow && (
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.85rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#6DB5E8',
                marginBottom: '0.9rem',
              }}
            >
              {eyebrow}
            </div>
          )}
          <h1
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.25rem)',
              lineHeight: 1.12,
              marginBottom: '1.25rem',
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: '1.125rem',
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.85)',
            }}
          >
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
