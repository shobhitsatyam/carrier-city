import React from 'react';
import { Clock, UserCheck, Building, Check, ArrowRight, Sparkles } from 'lucide-react';
import './ServicesSection.css';

export default function ServicesSection({ onOpenApply, onOpenAppointment }) {
  const services = [
    {
      icon: Clock,
      title: 'Pan-India Lateral & Branch Hiring',
      desc: 'Rapid, high-precision hiring for Private Sector Banks, Small Finance Banks, NBFCs, and Insurance distribution networks across India.',
      features: [
        'Branch Banking, CASA & Operations teams',
        'NBFC Sales, Credit & Collections talent',
        'Bancassurance & Agency Development',
        'Multi-city branch launch staffing'
      ],
      ctaText: 'Explore BFSI Openings',
      action: onOpenApply
    },
    {
      icon: UserCheck,
      title: 'Financial Career Coaching & CV Review',
      desc: 'Advance into senior Wealth Management, Priority Banking, or Asset Management roles. Our BFSI talent advisors refine your profile and prepare you for panel interviews.',
      features: [
        'BFSI-tailored resume & AUM positioning',
        'Mock interviews with domain specialists',
        'Compensation benchmarking & offer advisory',
        'NISM / certification career mapping'
      ],
      ctaText: 'Book Strategy Session',
      action: onOpenAppointment
    },
    {
      icon: Building,
      title: 'Wealth, Leadership & Franchise Hiring',
      desc: 'Dedicated talent acquisition for Wealth Managers, Affluent RMs, PMS/AIF Product Specialists, and B2B Franchise & Partner Acquisition leaders.',
      features: [
        'Curated network of Wealth & AMC talent',
        'B2B Franchise & Regional Leader mandates',
        'Confidential executive headhunting',
        'End-to-end Pan-India screening'
      ],
      ctaText: 'Hire Financial Talent',
      action: () => {
        const contactElem = document.getElementById('contact');
        if (contactElem) contactElem.scrollIntoView({ behavior: 'smooth' });
      }
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>What We Offer</span>
          </div>
          <h2 className="section-title">
            Tailored <span className="text-gradient">Recruitment Services</span>
          </h2>
          <p className="section-subtitle">
            Whether you are a job seeker pursuing accelerated career progress or an enterprise 
            looking to build top-performing departments, our dedicated programs are designed for you.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s, index) => {
            const Icon = s.icon;
            return (
              <div key={index} className="service-card">
                <div className="service-icon-wrap">
                  <Icon size={28} />
                </div>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.desc}</p>

                <ul className="service-features-list">
                  {s.features.map((f, i) => (
                    <li key={i} className="service-feature-row">
                      <Check size={15} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={s.action} 
                  className="btn btn-outline-primary"
                  style={{ width: '100%', marginTop: 'auto' }}
                >
                  <span>{s.ctaText}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
