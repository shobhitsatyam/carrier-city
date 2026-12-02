import React from 'react';
import {
  Landmark,
  Building2,
  TrendingUp,
  Handshake,
  Users,
  PieChart,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  MapPin
} from 'lucide-react';
import './IndustryExpertise.css';

const industries = [
  {
    num: '01',
    title: 'Banking Sector',
    departmentFilter: 'Banking Sector',
    icon: Landmark,
    desc: 'Private Sector Banks, Small Finance Banks and major banking institutions. Retail Banking, Branch Banking, CASA, Relationship Management, Customer Service and Branch Operations.',
    tags: ['Private Sector Banks', 'Small Finance Banks', 'Retail & Branch Banking', 'CASA', 'Relationship Management', 'Branch Operations']
  },
  {
    num: '02',
    title: 'NBFC & Financial Services',
    departmentFilter: 'NBFC & Financial Services',
    icon: Building2,
    desc: 'Sales, Business Development, Credit, Collections, Operations, Branch Management and Leadership Hiring.',
    tags: ['Sales & BD', 'Credit & Underwriting', 'Collections', 'Operations', 'Branch Management', 'Leadership Hiring']
  },
  {
    num: '03',
    title: 'Wealth Management & Broking',
    departmentFilter: 'Wealth Management & Broking',
    icon: TrendingUp,
    desc: 'Wealth Managers, Affluent Relationship Managers, Investment Advisors, Equity Dealers, Product Champions, PMS, AIF and Mutual Fund professionals.',
    tags: ['Wealth Managers', 'Affluent RMs', 'Investment Advisors', 'Equity Dealers', 'Product Champions', 'PMS / AIF / Mutual Funds']
  },
  {
    num: '04',
    title: 'B2B – Franchise Acquisition',
    departmentFilter: 'B2B – Franchise Acquisition',
    icon: Handshake,
    desc: 'Franchise Development, Partner Acquisition, Business Development Managers, Regional Managers and Team Leaders.',
    tags: ['Franchise Development', 'Partner Acquisition', 'BDMs', 'Regional Managers', 'Team Leaders']
  },
  {
    num: '05',
    title: 'B2C – Retail & Affluent Business',
    departmentFilter: 'B2C – Retail & Affluent Business',
    icon: Users,
    desc: 'Retail Relationship Managers, Affluent RMs, Priority Banking, Investment Products and Customer Acquisition.',
    tags: ['Retail RMs', 'Affluent RMs', 'Priority Banking', 'Investment Products', 'Customer Acquisition']
  },
  {
    num: '06',
    title: 'Asset Management',
    departmentFilter: 'Asset Management',
    icon: PieChart,
    desc: 'Asset Management, Investment Advisory, Portfolio Management, PMS, AIF, Mutual Funds and Investment Product Specialists.',
    tags: ['Asset Management', 'Investment Advisory', 'Portfolio Management', 'PMS & AIF', 'Mutual Funds', 'Product Specialists']
  },
  {
    num: '07',
    title: 'Insurance Sector',
    departmentFilter: 'Insurance Sector',
    icon: ShieldCheck,
    desc: 'Insurance Sales, Relationship Management, Bancassurance, Agency Development and Distribution.',
    tags: ['Insurance Sales', 'Relationship Management', 'Bancassurance', 'Agency Development', 'Distribution']
  }
];

export default function IndustryExpertise({ onSelectSector, onOpenApply }) {
  const handleExplore = (sector) => {
    if (onSelectSector) {
      onSelectSector({ search: '', department: sector.departmentFilter, location: 'All' });
    }
    const jobsElem = document.getElementById('jobs');
    if (jobsElem) {
      jobsElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="expertise" className="expertise-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>Pan-India BFSI &amp; Financial Hiring</span>
          </div>
          <h2 className="section-title">
            Industry Expertise – <span className="text-gradient">What We Recruit For</span>
          </h2>
          <p className="section-subtitle">
            Pan-India Recruitment &amp; Talent Acquisition Partner for Banking, NBFC, Wealth Management and Financial Services.
          </p>
        </div>

        <div className="expertise-grid">
          {industries.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.num} className="expertise-card">
                <div className="expertise-card-top">
                  <div className="expertise-icon-wrap">
                    <Icon size={24} />
                  </div>
                  <span className="expertise-num">{item.num}</span>
                </div>

                <h3 className="expertise-title">{item.title}</h3>
                <p className="expertise-desc">{item.desc}</p>

                <div className="expertise-tags">
                  {item.tags.map((tag, idx) => (
                    <span key={idx} className="expertise-tag">{tag}</span>
                  ))}
                </div>

                <div className="expertise-card-footer">
                  <button
                    type="button"
                    onClick={() => handleExplore(item)}
                    className="expertise-link-btn"
                  >
                    <span>View Openings</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            );
          })}

          {/* Pan-India Hiring Summary Card to balance the 8-slot 2x4 / 4-col or 3-col grid */}
          <div className="expertise-card expertise-cta-card">
            <div className="expertise-card-top">
              <div className="expertise-icon-wrap expertise-icon-light">
                <MapPin size={24} />
              </div>
              <span className="expertise-num expertise-num-light">PAN-INDIA</span>
            </div>

            <h3 className="expertise-title" style={{ color: '#ffffff' }}>
              Connecting Talent. Building Financial Careers.
            </h3>
            <p className="expertise-desc" style={{ color: 'rgba(255, 255, 255, 0.88)' }}>
              Hiring across Private Banks, Small Finance Banks, NBFCs, AMCs, Broking Houses, and Insurers nationwide — from frontline RMs to regional and leadership roles.
            </p>

            <div className="expertise-card-footer" style={{ marginTop: 'auto', borderTopColor: 'rgba(255,255,255,0.18)' }}>
              <button
                type="button"
                onClick={onOpenApply}
                className="btn btn-white btn-sm"
                style={{ width: '100%' }}
              >
                <span>Submit CV / Partner With Us</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
