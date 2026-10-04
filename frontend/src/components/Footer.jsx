import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Heart, 
  Sparkles,
  ArrowUp,
  MessageCircle
} from 'lucide-react';
import Logo from './Logo';
import './Footer.css';

export default function Footer({ onOpenApply, onOpenAppointment }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          {/* Column 1: Brand & Bio */}
          <div className="footer-col">
            <Logo size="md" variant="light" />
            <p className="footer-about-text">
              Career City is an employment agency connecting ambitious job seekers with 
              leading corporate employers. For over 5+ years, we have been delivering excellence 
              in customized recruitment, career coaching, and executive staffing.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a 
                href="https://wa.me/916280420062" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={14} />
                <span>WhatsApp Us</span>
              </a>
              <button onClick={onOpenApply} className="btn btn-outline-white btn-sm">
                <span>Upload CV</span>
              </button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links-list">
              <li><a href="#hero" className="footer-link"><ChevronRight size={14} /> Home</a></li>
              <li><a href="#about" className="footer-link"><ChevronRight size={14} /> About Us</a></li>
              <li><a href="#why-choose" className="footer-link"><ChevronRight size={14} /> Why Choose Us</a></li>
              <li><a href="#services" className="footer-link"><ChevronRight size={14} /> Our Services</a></li>
              <li><a href="#jobs" className="footer-link"><ChevronRight size={14} /> Browse Job Openings</a></li>
              <li><a href="#contact" className="footer-link"><ChevronRight size={14} /> Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Hiring Verticals */}
          <div className="footer-col">
            <h4>Recruitment Areas</h4>
            <ul className="footer-links-list">
              <li><a href="#jobs" className="footer-link"><ChevronRight size={14} /> Information Technology</a></li>
              <li><a href="#jobs" className="footer-link"><ChevronRight size={14} /> HR & Talent Sourcing</a></li>
              <li><a href="#jobs" className="footer-link"><ChevronRight size={14} /> Sales & BD Executives</a></li>
              <li><a href="#jobs" className="footer-link"><ChevronRight size={14} /> Accounts, Tax & Finance</a></li>
              <li><a href="#jobs" className="footer-link"><ChevronRight size={14} /> Operations & Back-Office</a></li>
              <li><a href="#jobs" className="footer-link"><ChevronRight size={14} /> Temporary Staffing</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Office */}
          <div className="footer-col">
            <h4>Head Office</h4>
            <div className="footer-contact-item">
              <MapPin size={18} className="footer-contact-icon" />
              <span>Plot no 649, Dhandra Enclave, Dhandra Road, District Ludhiana - 141013, Punjab, India</span>
            </div>

            <div className="footer-contact-item">
              <Phone size={18} className="footer-contact-icon" />
              <div>
                <a href="tel:+916280420062" style={{ color: '#ffffff' }}>+91 6280420062</a>
                <span style={{ margin: '0 0.5rem', color: '#64748b' }}>/</span>
                <a href="tel:+917986833038" style={{ color: '#ffffff' }}>+91 7986833038</a>
              </div>
            </div>

            <div className="footer-contact-item">
              <Mail size={18} className="footer-contact-icon" />
              <div>
                <a href="mailto:careercity02@outlook.com" style={{ color: '#ffffff' }}>careercity02@outlook.com</a>
                <br />
                <a href="mailto:careercity00@outlook.com" style={{ color: '#94a3b8', fontSize: '0.85rem' }}>careercity00@outlook.com</a>
              </div>
            </div>

            <div className="footer-contact-item">
              <Clock size={18} className="footer-contact-icon" />
              <span style={{ color: '#4ade80', fontWeight: 600 }}>Available 24x7 For Any Query</span>
            </div>
          </div>
        </div>

        {/* Signature Notice from GoDaddy Website */}
        <div className="footer-thanks-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Sparkles size={22} color="#38bdf8" />
            <div className="footer-thanks-text">
              Thanks For Visiting Our Website!
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button onClick={onOpenAppointment} className="btn btn-white btn-sm">
              <span>Book Career Session</span>
            </button>
            <button onClick={scrollToTop} className="btn btn-outline-white btn-sm" aria-label="Back to top">
              <ArrowUp size={15} />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Footer Bottom Line */}
        <div className="footer-bottom">
          <div>
            Copyright © 2024 Career City - All Rights Reserved.
          </div>
          <div>
            Building The Better Career • Designed with Modern React, Vite & Express
          </div>
        </div>
      </div>
    </footer>
  );
}
