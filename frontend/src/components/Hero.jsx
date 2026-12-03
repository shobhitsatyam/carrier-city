import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  Award, 
  Users, 
  Sparkles 
} from 'lucide-react';
import Logo from './Logo';
import './Hero.css';

export default function Hero({ onSearchSubmit, onOpenApply, onOpenAppointment }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedLoc, setSelectedLoc] = useState('All');

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit({ search: searchTerm, department: selectedDept, location: selectedLoc });
    }
    const jobsElem = document.getElementById('jobs');
    if (jobsElem) {
      jobsElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Text, Purple Callout & Search */}
          <div className="hero-content">
            <div className="hero-tag">
              <Sparkles size={14} />
              <span>Pan-India BFSI Recruitment Partner</span>
            </div>

            <h1 className="hero-title">
              Connecting Talent. <span className="highlight">Building Financial Careers.</span>
            </h1>

            <p className="hero-description">
              Pan-India Recruitment &amp; Talent Acquisition Partner for Banking, NBFC, Wealth Management and Financial Services.
            </p>

            {/* Signature Purple Hero Callout Box (from GoDaddy website) */}
            <div className="hero-purple-callout">
              <div className="hero-callout-header">
                WELCOME TO CAREER CITY
              </div>
              <div style={{ marginBottom: '0.75rem' }}>
                <Logo size="sm" variant="light" />
              </div>
              <h2 className="hero-callout-title">
                Building The Better Career
              </h2>
              <p className="hero-callout-sub">
                Specialized Pan-India hiring across Banking, NBFC, Wealth Management, Asset Management, Insurance &amp; Franchise Acquisition.
              </p>
              
              <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
                <a href="#jobs" className="btn btn-white btn-sm">
                  <Search size={15} />
                  <span>SEARCH JOBS</span>
                </a>
                <button onClick={onOpenAppointment} className="btn btn-outline-white btn-sm">
                  <span>BOOK CONSULTATION</span>
                </button>
              </div>
            </div>

            {/* Interactive Live Search Bar */}
            <form onSubmit={handleSearch} className="hero-search-box">
              <div className="search-input-wrap">
                <Search size={18} color="var(--primary)" />
                <input 
                  type="text" 
                  aria-label="Search jobs by title, skills, or keywords"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="search-divider"></div>

              <div className="search-input-wrap">
                <Briefcase size={18} color="var(--navy)" />
                <select 
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                >
                  <option value="All">All BFSI Sectors</option>
                  <option value="Banking Sector">Banking Sector</option>
                  <option value="NBFC & Financial Services">NBFC &amp; Financial Services</option>
                  <option value="Wealth Management & Broking">Wealth Management &amp; Broking</option>
                  <option value="B2B – Franchise Acquisition">B2B – Franchise Acquisition</option>
                  <option value="B2C – Retail & Affluent Business">B2C – Retail &amp; Affluent Business</option>
                  <option value="Asset Management">Asset Management</option>
                  <option value="Insurance Sector">Insurance Sector</option>
                </select>
              </div>

              <div className="search-divider"></div>

              <div className="search-input-wrap">
                <MapPin size={18} color="var(--navy)" />
                <select 
                  value={selectedLoc}
                  onChange={(e) => setSelectedLoc(e.target.value)}
                >
                  <option value="All">All Locations (Pan-India)</option>
                  <option value="Pan-India">Pan-India</option>
                  <option value="Ludhiana">Ludhiana, Punjab</option>
                  <option value="Chandigarh">Chandigarh / Delhi NCR</option>
                  <option value="Mumbai">Mumbai / Bengaluru</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary">
                <span>Find Jobs</span>
                <ArrowRight size={16} />
              </button>
            </form>

            {/* Quick Filter Tags */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Popular:</span>
              {['Branch Banking', 'Wealth Manager', 'NBFC Credit', 'Bancassurance', 'PMS / AIF', 'Franchise BD'].map((tag) => (
                <button 
                  key={tag}
                  type="button"
                  onClick={() => {
                    setSearchTerm(tag);
                    if (onSearchSubmit) onSearchSubmit({ search: tag, department: 'All', location: 'All' });
                    const jobsElem = document.getElementById('jobs');
                    if (jobsElem) jobsElem.scrollIntoView({ behavior: 'smooth' });
                  }}
                  style={{
                    background: '#f1f5f9',
                    border: '1px solid #e2e8f0',
                    borderRadius: '20px',
                    padding: '0.2rem 0.65rem',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Trust Stats Row */}
            <div className="hero-stats-row">
              <div className="hero-stat-card">
                <span className="hero-stat-val text-gradient">5+</span>
                <span className="hero-stat-lbl">Years Industry Experience</span>
              </div>
              <div className="hero-stat-card">
                <span className="hero-stat-val">1,200+</span>
                <span className="hero-stat-lbl">Candidates Placed</span>
              </div>
              <div className="hero-stat-card">
                <span className="hero-stat-val">350+</span>
                <span className="hero-stat-lbl">Partner Companies</span>
              </div>
              <div className="hero-stat-card">
                <span className="hero-stat-val" style={{ color: '#10b981' }}>98.5%</span>
                <span className="hero-stat-lbl">Client Satisfaction</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase & Floating Micro Cards */}
          <div className="hero-visual-wrap">
            <div className="hero-image-card">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80" 
                alt="Career City Professional in modern office" 
              />
            </div>

            {/* Floating Card 1: Offer Letter Received */}
            <div className="floating-badge badge-top-left">
              <div className="badge-icon-wrap" style={{ background: '#10b981' }}>
                <CheckCircle2 size={22} />
              </div>
              <div>
                <div className="badge-title">Offer Letter Released!</div>
                <div className="badge-sub">Wealth RM • Leading Private Bank</div>
              </div>
            </div>

            {/* Floating Card 2: Interview Scheduled */}
            <div className="floating-badge badge-bottom-right">
              <div className="badge-icon-wrap" style={{ background: 'var(--primary)' }}>
                <Building2 size={22} />
              </div>
              <div>
                <div className="badge-title">350+ Corporate Partners</div>
                <div className="badge-sub">Direct Interviews Scheduled</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
