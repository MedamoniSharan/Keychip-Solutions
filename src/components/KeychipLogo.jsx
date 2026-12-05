import React from 'react';
import keychipLogoImg from '../assets/logos/keychip-logo.jpg';

/**
 * Keychip Solutions / Keychip Technologys Official Brand Logo.
 * Uses the actual provided logo asset while preserving original proportions and colors.
 */
export default function KeychipLogo({ variant = 'dark', height = 56 }) {
  const isLight = variant === 'light';

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.65rem',
        userSelect: 'none',
      }}
      aria-label="Keychip Solutions"
    >
      <div
        style={{
          width: `${height}px`,
          height: `${height}px`,
          borderRadius: '50%',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          padding: isLight ? '2px' : '0px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <img
          src={keychipLogoImg}
          alt="Keychip Solutions Logo"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: 'scale(1.18)',
          }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.08 }}>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: `${Math.round(height * 0.34)}px`,
            letterSpacing: '-0.02em',
            color: isLight ? '#FFFFFF' : '#114A9B',
          }}
        >
          KEYCHIP
        </span>
        <span
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            fontSize: `${Math.round(height * 0.17)}px`,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: isLight ? '#6DB5E8' : '#1D66BA',
          }}
        >
          TECHNOLOGYS
        </span>
      </div>
    </div>
  );
}
