import React from 'react';

export default function Logo({ size = 'md', variant = 'default', showTagline = true, className = '' }) {
  // Sizes: sm, md, lg
  const iconSizes = {
    sm: { w: 32, h: 32 },
    md: { w: 42, h: 42 },
    lg: { w: 56, h: 56 }
  };

  const isLight = variant === 'light'; // for dark/purple backgrounds
  const currentSize = iconSizes[size] || iconSizes.md;

  return (
    <div 
      className={`career-city-logo ${className}`} 
      style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        gap: size === 'lg' ? '0.85rem' : '0.65rem',
        textDecoration: 'none',
        userSelect: 'none'
      }}
    >
      {/* Abstract 3 People Interconnected Waveform Emblem */}
      <svg 
        width={currentSize.w} 
        height={currentSize.h} 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        {/* Background rounded squircle */}
        <rect 
          width="100" 
          height="100" 
          rx="22" 
          fill={isLight ? 'rgba(255, 255, 255, 0.16)' : '#4300FF'} 
          stroke={isLight ? 'rgba(255, 255, 255, 0.4)' : 'transparent'}
          strokeWidth="2"
        />

        {/* 3 People Dots (Heads) */}
        {/* Left Person Head */}
        <circle cx="28" cy="34" r="8" fill={isLight ? '#FFFFFF' : '#09265E'} />
        {/* Center Person Head (Higher & larger - Leadership/Growth) */}
        <circle cx="50" cy="24" r="10" fill={isLight ? '#38BDF8' : '#38BDF8'} />
        {/* Right Person Head */}
        <circle cx="72" cy="34" r="8" fill={isLight ? '#FFFFFF' : '#09265E'} />

        {/* Interconnecting Smooth Waveform Bridge (Network & Career Bridge) */}
        <path 
          d="M 16 68 C 24 50, 36 60, 48 50 C 60 40, 72 56, 84 68" 
          stroke={isLight ? '#FFFFFF' : '#38BDF8'} 
          strokeWidth="6" 
          strokeLinecap="round" 
        />
        {/* Inner secondary wave pulse */}
        <path 
          d="M 28 76 C 38 68, 48 74, 60 66 C 68 60, 74 72, 80 76" 
          stroke={isLight ? 'rgba(255,255,255,0.6)' : '#4300FF'} 
          strokeWidth="3.5" 
          strokeLinecap="round" 
        />
      </svg>

      {/* Brand Text */}
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <span 
          style={{ 
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            letterSpacing: '0.04em',
            fontSize: size === 'lg' ? '1.55rem' : size === 'sm' ? '1.1rem' : '1.3rem',
            color: isLight ? '#FFFFFF' : '#09265E',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem'
          }}
        >
          CAREER <span style={{ color: isLight ? '#38BDF8' : '#4300FF' }}>CITY</span>
        </span>
        {showTagline && (
          <span 
            style={{ 
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: size === 'lg' ? '0.75rem' : '0.65rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              color: isLight ? 'rgba(255, 255, 255, 0.8)' : '#64748B',
              textTransform: 'uppercase',
              marginTop: '0.15rem'
            }}
          >
            Building The Better Career
          </span>
        )}
      </div>
    </div>
  );
}
