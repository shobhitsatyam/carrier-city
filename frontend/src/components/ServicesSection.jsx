import React from 'react';
import { Clock, UserCheck, Building, Check, ArrowRight, Sparkles } from 'lucide-react';
import './ServicesSection.css';

export default function ServicesSection({ onOpenApply, onOpenAppointment }) {
  const services = [
    {
      icon: Clock,
      title: 'Temporary & Contract Placements',
      desc: 'Looking for flexible work or rapid workforce scaling? We provide seamless temporary and contract staffing across retail, manufacturing, logistics, and tech sprints.',
      features: [
        'Rapid 24-48 hr candidate deployment',
        'Fully compliant payroll & labor handling',
        'Opportunity to convert into full-time roles',
        'Flexible project-based agreements'
      ],
      ctaText: 'Apply for Temporary Jobs',
      action: onOpenApply
    },
    {
      icon: UserCheck,
      title: 'Career Coaching & Resume Review',
      desc: 'Unlock higher compensation packages and clear your target interviews. Our senior talent strategists review your CV and conduct mock technical and behavioral interviews.',
      features: [
        'ATS-optimized resume structuring',
        '1-on-1 Mock interview sessions',
        'Salary benchmarking & negotiation coaching',
        'LinkedIn profile audit & optimization'
      ],
      ctaText: 'Book Strategy Session',
      action: onOpenAppointment
    },
    {
      icon: Building,
      title: 'Employer Job Posting & Talent Sourcing',
      desc: 'Partner with Career City to fill mission-critical vacancies with verified talent. From specialized technical developers to C-suite and plant operations managers.',
      features: [
        'Direct access to 15,000+ candidate database',
        'Rigorous technical & behavioral vetting',
        'Confidential executive headhunting',
        'Custom corporate talent pipeline'
      ],
      ctaText: 'Hire Top Talent',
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
