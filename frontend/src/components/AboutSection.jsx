import React from 'react';
import { Target, CheckCircle2, ShieldCheck, HeartHandshake, Award } from 'lucide-react';
import './AboutSection.css';

export default function AboutSection({ onOpenApply }) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Visual Composite */}
          <div className="about-images-cluster">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80" 
              alt="Career City modern workplace" 
              className="about-img-main"
            />
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" 
              alt="Recruiter consulting candidate" 
              className="about-img-secondary"
            />

            {/* Experience Badge */}
            <div className="about-experience-badge">
              <span className="badge-number">5+</span>
              <span className="badge-text">Years of<br />Excellence</span>
            </div>
          </div>

          {/* Right Column: About Copy & Mission */}
          <div className="about-content">
            <div className="section-tag">
              <Award size={14} />
              <span>Who We Are</span>
            </div>

            <h2 className="section-title">
              About <span className="text-gradient">Career City</span>
            </h2>

            <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              Career City is an employment agency that has been connecting job seekers with 
              top employers for over 5 years. Our team of experienced recruiters is dedicated to 
              helping individuals find their dream jobs and helping companies find the right talent 
              to grow their business.
            </p>

            <p style={{ color: 'var(--text-muted)', lineHeight: 1.65 }}>
              Headquartered at Dhandra Road, Ludhiana, we bridge the gap between human aspiration 
              and enterprise growth. We understand the specific pulse of regional and national markets, 
              ensuring every hire creates compounding value.
            </p>

            {/* Mission Card (From original text) */}
            <div className="mission-card">
              <h4>
                <Target size={20} color="var(--primary)" />
                <span>Our Mission</span>
              </h4>
              <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                At Career City, our mission is to match the right talent with the right companies. 
                We believe that finding the right job can change a person's life, and finding the 
                right employee can transform a business. We are committed to creating long-lasting 
                relationships between job seekers and employers.
              </p>
            </div>

            {/* 4 Core Pillars */}
            <div className="about-features-list">
              <div className="about-feature-item">
                <CheckCircle2 size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Precision Candidate Matching</span>
              </div>
              <div className="about-feature-item">
                <ShieldCheck size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>100% Verified Credentials</span>
              </div>
              <div className="about-feature-item">
                <HeartHandshake size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Long-Term Client Partnerships</span>
              </div>
              <div className="about-feature-item">
                <CheckCircle2 size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>Dedicated Career Mentorship</span>
              </div>
            </div>

            <div style={{ marginTop: '2.25rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={onOpenApply} className="btn btn-primary">
                <span>Join Our Talent Network</span>
              </button>
              <a href="#why-choose" className="btn btn-outline-primary">
                <span>Explore Why Choose Us</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
