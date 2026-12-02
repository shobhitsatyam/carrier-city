import React from 'react';
import logoImg from '../assets/career-city-logo.jpg';

export default function Logo({ size = 'md', variant = 'default', className = '' }) {
  const heights = {
    sm: 44,
    md: 56,
    lg: 72
  };

  const isLight = variant === 'light';
  const height = heights[size] || heights.md;

  return (
    <div
      className={`career-city-logo ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        textDecoration: 'none',
        userSelect: 'none',
        backgroundColor: '#ffffff',
        padding: isLight ? (size === 'sm' ? '0.35rem 0.65rem' : '0.45rem 0.85rem') : '0.15rem 0.25rem',
        borderRadius: isLight ? '10px' : '6px',
        boxShadow: isLight ? '0 4px 14px rgba(0, 0, 0, 0.15)' : 'none'
      }}
    >
      <img
        src={logoImg}
        alt="Career City — Building The Better Career"
        style={{
          height: `${height}px`,
          width: 'auto',
          display: 'block',
          objectFit: 'contain'
        }}
      />
    </div>
  );
}
