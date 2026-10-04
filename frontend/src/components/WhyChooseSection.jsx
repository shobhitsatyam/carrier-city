import React from 'react';
import { 
  Sparkles, 
  Sliders, 
  UserCheck, 
  TrendingUp, 
  Handshake, 
  Compass, 
  Briefcase, 
  Check 
} from 'lucide-react';
import './WhyChooseSection.css';

const reasons = [
  {
    num: '01',
    title: 'Customized Solutions',
    desc: 'Every business has distinct operational rhythms. We formulate tailored recruitment blueprints designed around your project scales, specific tech stacks, and team dynamics.',
    icon: Sliders,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80',
    bullets: ['Flexible engagement models', 'Startup to enterprise scaling', 'Role-specific assessments']
  },
  {
    num: '02',
    title: 'Quality Candidates Approach',
    desc: 'Our recruiters conduct thorough multistage interviews, verifying skill proficiencies, historical track records, and culture alignment before presenting candidates to you.',
    icon: UserCheck,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80',
    bullets: ['Strict technical screening', 'Comprehensive background check', 'Soft-skill evaluations']
  },
  {
    num: '03',
    title: 'Cost Effective',
    desc: 'Hiring mistakes cost businesses dearly. We cut down recruitment cycles by 60%, delivering pre-screened talent that reduces vacancy overhead and boosts your bottom line.',
    icon: TrendingUp,
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=700&q=80',
    bullets: ['High ROI talent acquisition', 'Zero hidden placement fees', 'Rapid time-to-hire turnaround']
  },
  {
    num: '04',
    title: 'Long Term Partnerships With Best Clients',
    desc: 'We are proud to serve as an enduring workforce ally for over 350+ enterprises. Our partners rely on us year-round for key hires, leadership replacements, and seasonal expansions.',
    icon: Handshake,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80',
    bullets: ['Dedicated account managers', '98.5% Client retention rate', 'Priority talent reservation']
  },
  {
    num: '05',
    title: 'Providing Best Career Opportunities',
    desc: 'Job seekers deserve roles that fulfill their ambitions and provide upward mobility. We connect aspirants to verified employers offering competitive compensation and transparent growth ladders.',
    icon: Compass,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=700&q=80',
    bullets: ['Top-tier industry salaries', 'Transparent offer terms', 'Pan-India verified employers']
  },
  {
    num: '06',
    title: 'We Find Your Dream JOB',
    desc: 'We treat candidates as individuals with unique dreams, not numbers on a spreadsheet. From resume optimization to salary negotiation coaching, we walk with you at every step.',
    icon: Briefcase,
    image: 'https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=700&q=80',
    bullets: ['Free career strategy session', 'Interview preparation support', 'Salary benchmarking advice']
  }
];

export default function WhyChooseSection() {
  return (
    <section id="why-choose" className="why-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>Our Competitive Advantage</span>
          </div>
          <h2 className="section-title">
            Why To Choose <span className="text-gradient">CAREER CITY</span>
          </h2>
          <p className="section-subtitle">
            Engineered around trust, responsiveness, and genuine human connection. 
            Discover why candidates and employers consider Career City their first-choice talent firm.
          </p>
        </div>

        <div className="why-grid">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.num} className="why-card">
                <div className="why-card-img-wrap">
                  <img src={item.image} alt={item.title} />
                  <span className="why-card-num">{item.num}</span>
                </div>

                <div className="why-card-body">
                  <div className="why-card-icon-title">
                    <div className="why-card-icon">
                      <Icon size={22} />
                    </div>
                    <h3 className="why-card-title">{item.title}</h3>
                  </div>

                  <p className="why-card-desc">{item.desc}</p>

                  <ul className="why-card-feature-list">
                    {item.bullets.map((b, i) => (
                      <li key={i} className="why-card-feature-item">
                        <Check size={14} color="#10b981" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
