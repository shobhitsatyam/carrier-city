import React, { useState, useEffect } from 'react';
import { X, Sparkles, ArrowRight, Phone, Search } from 'lucide-react';
import Logo from './Logo';
import './EntryModal.css';

export default function EntryModal({ isOpen, onClose, onLearnMore }) {
  const [dontShowAgain, setDontShowAgain] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    if (dontShowAgain) {
      sessionStorage.setItem('careerCity_entry_dismissed', 'true');
    }
    onClose();
  };

  const handleAction = () => {
    handleClose();
    if (onLearnMore) onLearnMore();
  };

  return (
    <div className="entry-modal-overlay" onClick={handleClose}>
      <div className="entry-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Banner with Logo */}
        <div className="entry-modal-banner">
          <button className="entry-close-btn" onClick={handleClose} aria-label="Close modal">
            <X size={18} />
          </button>
          <Logo size="md" variant="light" />
        </div>

        {/* Body matching original website popup exact wording */}
        <div className="entry-body">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--primary)', fontWeight: 700, marginBottom: '0.5rem' }}>
            <Sparkles size={13} />
            <span>Official Announcement</span>
          </div>

          <h3 className="entry-title">
            Career City : A World of Talent
          </h3>
          <h4 className="entry-subtitle">
            Reach Us For Best Career Options
          </h4>

          <p className="entry-text">
            Looking for your next promotion or building high-performing corporate teams? 
            Career City provides premier recruitment consulting across Ludhiana, Punjab & nationwide.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button onClick={handleAction} className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              <span>LEARN MORE & EXPLORE JOBS</span>
              <ArrowRight size={16} />
            </button>

            <a 
              href="tel:+916280420062" 
              className="btn btn-navy"
              style={{ width: '100%' }}
            >
              <Phone size={15} />
              <span>Call Headhunter: +91 6280420062</span>
            </a>
          </div>

          <div style={{ marginTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            <input 
              type="checkbox" 
              id="dontShowCheck"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              style={{ cursor: 'pointer' }}
            />
            <label htmlFor="dontShowCheck" style={{ cursor: 'pointer', userSelect: 'none' }}>
              Don't show this welcome message again
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
