import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  Menu,
  X,
  Briefcase,
  Calendar,
  Send,
  MessageCircle
} from 'lucide-react';
import Logo from './Logo';
import './Navbar.css';

export default function Navbar({ onOpenApply, onOpenAppointment }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className={`site-header ${isScrolled ? 'scrolled' : ''}`}>
      {/* Top Utility Contact Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-inner">
            <div className="top-bar-left">
              <span className="top-bar-badge">Pan-India BFSI Recruitment</span>
              <a href="tel:+916280420062" className="top-bar-item">
                <Phone size={13} color="#38bdf8" />
                <span>+91 6280420062</span>
              </a>
              <a href="mailto:careercity02@outlook.com" className="top-bar-item hide-mobile">
                <Mail size={13} color="#38bdf8" />
                <span>careercity02@outlook.com</span>
              </a>
            </div>

            <div className="top-bar-right">
              <span className="top-bar-item hide-mobile">
                <Clock size={13} color="#38bdf8" />
                <span>Available 24x7</span>
              </span>
              <a
                href="https://wa.me/916280420062?text=Hello%20Career%20City,%20I%20am%20looking%20for%20a%20job%20or%20recruitment%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="top-bar-item"
                style={{ color: '#4ade80', fontWeight: 600 }}
              >
                <MessageCircle size={13} />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="main-nav">
        <div className="container">
          <div className="main-nav-inner">
            {/* Logo */}
            <a href="#hero" style={{ flexShrink: 0 }}>
              <Logo size="md" />
            </a>

            {/* Desktop Navigation Links */}
            <nav>
              <ul className="nav-links">
                <li><a href="#hero" className="nav-link">Home</a></li>
                <li><a href="#about" className="nav-link">About Us</a></li>
                <li><a href="#expertise" className="nav-link">Expertise</a></li>
                <li><a href="#why-choose" className="nav-link">Why Choose Us</a></li>
                <li><a href="#services" className="nav-link">Services</a></li>
                <li><a href="#jobs" className="nav-link">Job Openings</a></li>
                <li><a href="#reviews" className="nav-link">Reviews</a></li>
                <li><a href="#contact" className="nav-link">Contact</a></li>
              </ul>
            </nav>

            {/* Action Buttons */}
            <div className="nav-actions">
              <button
                onClick={onOpenAppointment}
                className="btn btn-outline-primary btn-sm hide-mobile"
              >
                <Calendar size={15} />
                <span>Book Consultation</span>
              </button>

              <button
                onClick={onOpenApply}
                className="btn btn-primary btn-sm"
              >
                <Send size={15} />
                <span>Apply / Upload CV</span>
              </button>

              <button
                className="mobile-toggle"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
              >
                <Menu size={26} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="drawer-overlay" onClick={closeMenu}></div>
      )}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <Logo size="sm" />
          <button className="drawer-close" onClick={closeMenu} aria-label="Close menu">
            <X size={24} />
          </button>
        </div>

        <ul className="drawer-links">
          <li><a href="#hero" className="drawer-link" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" className="drawer-link" onClick={closeMenu}>About Us</a></li>
          <li><a href="#expertise" className="drawer-link" onClick={closeMenu}>Industry Expertise</a></li>
          <li><a href="#why-choose" className="drawer-link" onClick={closeMenu}>Why Choose Us</a></li>
          <li><a href="#services" className="drawer-link" onClick={closeMenu}>Our Services</a></li>
          <li><a href="#jobs" className="drawer-link" onClick={closeMenu}>Job Openings</a></li>
          <li><a href="#reviews" className="drawer-link" onClick={closeMenu}>Reviews</a></li>
          <li><a href="#contact" className="drawer-link" onClick={closeMenu}>Contact Us</a></li>
        </ul>

        <div className="drawer-actions">
          <button
            onClick={() => { closeMenu(); onOpenAppointment(); }}
            className="btn btn-outline-primary"
            style={{ width: '100%' }}
          >
            <Calendar size={16} />
            <span>Book Consultation</span>
          </button>
          <button
            onClick={() => { closeMenu(); onOpenApply(); }}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            <Send size={16} />
            <span>Apply Now</span>
          </button>
          <a
            href="tel:+916280420062"
            className="btn btn-navy"
            style={{ width: '100%', marginTop: '0.5rem' }}
          >
            <Phone size={16} />
            <span>Call: 6280420062</span>
          </a>
        </div>
      </div>
    </header>
  );
}
