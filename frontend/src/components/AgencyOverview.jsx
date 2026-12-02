import React from 'react';
import { Search, Sparkles, UserCheck, ArrowRight, MessageSquareQuote } from 'lucide-react';
import './AgencyOverview.css';

export default function AgencyOverview({ onOpenApply, onOpenAppointment }) {
  return (
    <section className="agency-overview-section">
      <div className="container">
        {/* Navy Highlight Banner matching GoDaddy copy */}
        <div className="agency-hero-card">
          <div>
            <div className="agency-greeting">Hello & Welcome</div>
            <h2 className="agency-hero-title">
              Welcome to Career City Employment Agency
            </h2>
            <p className="agency-hero-desc">
              Connecting Talent. Building Financial Careers. As a Pan-India Recruitment &amp; Talent Acquisition Partner, 
              our placement engine connects professionals across Banking, NBFC, Wealth Management, Asset Management, 
              Insurance, B2B Franchise Acquisition, and B2C Retail &amp; Affluent Business.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#jobs" className="btn btn-white">
                <Search size={16} />
                <span>Explore Current Openings</span>
              </a>
              <button onClick={onOpenAppointment} className="btn btn-outline-white">
                <span>Book 1-on-1 Consultation</span>
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <img 
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80" 
              alt="Career City agency consultants" 
              style={{ borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-xl)', border: '3px solid rgba(255, 255, 255, 0.2)' }}
            />
          </div>
        </div>

        {/* 3 Core Pillars From Original Website */}
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>How We Empower You</span>
          </div>
          <h3 className="section-title">
            Our 3 Core <span className="text-gradient">Employment Pillars</span>
          </h3>
          <p className="section-subtitle">
            Seamlessly navigate your career trajectory or corporate hiring demands with our structured methodology.
          </p>
        </div>

        <div className="agency-pillars-grid">
          {/* Pillar 1 */}
          <div className="agency-pillar-card">
            <div className="pillar-icon-box">
              <Search size={26} />
            </div>
            <h4 className="pillar-title">Browse Job Listings</h4>
            <p className="pillar-desc">
              Search and apply for BFSI jobs across your domain and preferred city. 
              Filter through verified vacancies across Ludhiana, Punjab, and Pan-India financial hubs.
            </p>
            <a href="#jobs" className="pillar-link">
              <span>View Active Vacancies</span>
              <ArrowRight size={15} />
            </a>
          </div>

          {/* Pillar 2 */}
          <div className="agency-pillar-card">
            <div className="pillar-icon-box">
              <Sparkles size={26} />
            </div>
            <h4 className="pillar-title">Get Personalized Job Recommendations</h4>
            <p className="pillar-desc">
              Receive job alerts and recommendations tailored to your skills and preferences. 
              Our recruitment specialists proactively match your portfolio with verified vacancies.
            </p>
            <button onClick={onOpenApply} className="pillar-link" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
              <span>Submit Your Resume</span>
              <ArrowRight size={15} />
            </button>
          </div>

          {/* Pillar 3 */}
          <div className="agency-pillar-card">
            <div className="pillar-icon-box">
              <UserCheck size={26} />
            </div>
            <h4 className="pillar-title">Connect with Employers</h4>
            <p className="pillar-desc">
              Connect directly with hiring managers and recruiters to learn more about job openings and company culture. 
              Skip cold emails and access direct decision-makers.
            </p>
            <a href="#contact" className="pillar-link">
              <span>Talk to Our Consultants</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
