import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Briefcase, 
  Clock, 
  Calendar, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  Filter, 
  Sparkles,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import './JobBoard.css';

// Fallback initial jobs list
const initialFallbackJobs = [
  {
    id: "job-101",
    title: "Branch Banking & CASA Relationship Manager",
    department: "Banking Sector",
    location: "Ludhiana / Pan-India",
    type: "Full Time",
    experience: "2-5 Years",
    salary: "₹4,50,000 - ₹8,00,000 P.A.",
    description: "Drive retail banking growth, CASA acquisition, customer service excellence, and branch operations for leading Private Sector Banks and Small Finance Banks.",
    skills: ["Retail Banking", "Branch Banking", "CASA", "Relationship Management", "Branch Operations", "Customer Service"],
    requirements: [
      "2+ years experience in Private Sector Banks or Small Finance Banks",
      "Strong track record in CASA mobilization and client retention",
      "Sound knowledge of branch banking compliance and operations",
      "Graduate / MBA in Finance or Banking"
    ]
  },
  {
    id: "job-102",
    title: "NBFC Branch Manager – Credit & Business Development",
    department: "NBFC & Financial Services",
    location: "Ludhiana / Chandigarh / Pan-India",
    type: "Full Time",
    experience: "4-8 Years",
    salary: "₹6,50,000 - ₹12,00,000 P.A. + Incentives",
    description: "Lead branch profitability, sales & business development, credit appraisal, collections, and end-to-end NBFC branch operations.",
    skills: ["NBFC Sales", "Business Development", "Credit", "Collections", "Branch Management", "Leadership Hiring"],
    requirements: [
      "4+ years of NBFC or financial services branch leadership experience",
      "Proven expertise across secured/unsecured lending, credit underwriting, and collections",
      "Ability to build and mentor high-performing sales & operations teams"
    ]
  },
  {
    id: "job-103",
    title: "Senior Wealth Manager / Affluent Relationship Manager",
    department: "Wealth Management & Broking",
    location: "Mumbai / Delhi NCR / Pan-India",
    type: "Full Time",
    experience: "3-7 Years",
    salary: "₹8,00,000 - ₹18,00,000 P.A.",
    description: "Advise HNI and affluent clients on wealth creation across PMS, AIF, Mutual Funds, and equity broking solutions while growing AUM.",
    skills: ["Wealth Management", "Affluent RM", "Investment Advisory", "Equity Dealing", "PMS / AIF", "Mutual Funds"],
    requirements: [
      "3+ years managing HNI / affluent investment portfolios in wealth or broking",
      "NISM Series V-A / X-A / XXI-A certifications preferred",
      "Deep understanding of PMS, AIF, Mutual Funds, and equity markets"
    ]
  },
  {
    id: "job-104",
    title: "Regional Manager – B2B Franchise & Partner Acquisition",
    department: "B2B – Franchise Acquisition",
    location: "Pan-India / Ludhiana / Delhi NCR",
    type: "Full Time",
    experience: "3-6 Years",
    salary: "₹6,00,000 - ₹11,00,000 P.A.",
    description: "Drive franchise development, partner acquisition, and regional expansion by onboarding sub-brokers, IFAs, and financial distribution partners.",
    skills: ["Franchise Development", "Partner Acquisition", "B2B Sales", "Regional Management", "Team Leadership"],
    requirements: [
      "3+ years in B2B franchise acquisition or channel partner expansion in BFSI",
      "Experience managing Business Development Managers and Team Leaders",
      "Strong negotiation, onboarding, and territory scaling capabilities"
    ]
  },
  {
    id: "job-105",
    title: "Priority Banking & Retail Affluent Relationship Manager",
    department: "B2C – Retail & Affluent Business",
    location: "Chandigarh / Ludhiana / Mumbai",
    type: "Full Time",
    experience: "2-5 Years",
    salary: "₹5,00,000 - ₹9,50,000 P.A.",
    description: "Acquire and deepen retail and affluent client relationships through priority banking, investment products, and personalized financial planning.",
    skills: ["Retail RM", "Affluent RM", "Priority Banking", "Investment Products", "Customer Acquisition"],
    requirements: [
      "2+ years in retail / priority banking or B2C financial advisory",
      "Proven ability in new-to-bank customer acquisition and portfolio cross-sell",
      "Excellent client-facing and relationship management skills"
    ]
  },
  {
    id: "job-106",
    title: "Investment Product Specialist – PMS, AIF & Mutual Funds",
    department: "Asset Management",
    location: "Mumbai / Bengaluru / Pan-India",
    type: "Full Time",
    experience: "3-6 Years",
    salary: "₹7,50,000 - ₹15,00,000 P.A.",
    description: "Partner with institutional and retail distribution desks to position PMS, AIF, Mutual Funds, and portfolio management strategies.",
    skills: ["Asset Management", "Investment Advisory", "Portfolio Management", "PMS", "AIF", "Mutual Funds"],
    requirements: [
      "3+ years in an AMC, wealth product desk, or investment advisory role",
      "Strong command of equity/debt markets, PMS, AIF, and mutual fund structures",
      "MBA Finance / CFA / NISM certified candidates preferred"
    ]
  },
  {
    id: "job-107",
    title: "Bancassurance & Agency Development Manager",
    department: "Insurance Sector",
    location: "Ludhiana / Pan-India",
    type: "Full Time",
    experience: "1-4 Years",
    salary: "₹3,60,000 - ₹7,00,000 P.A. + Incentives",
    description: "Drive life and general insurance sales through bank partner branches, agency development, and distributor activation.",
    skills: ["Insurance Sales", "Bancassurance", "Agency Development", "Relationship Management", "Distribution"],
    requirements: [
      "1+ years in bancassurance, agency channel, or insurance distribution",
      "Strong partner bank coordination and advisor recruitment skills",
      "Goal-oriented approach with consistent target achievement"
    ]
  },
  {
    id: "job-108",
    title: "Equity Dealer & Product Champion",
    department: "Wealth Management & Broking",
    location: "Delhi NCR / Mumbai / Ludhiana",
    type: "Full Time",
    experience: "1-4 Years",
    salary: "₹4,00,000 - ₹7,50,000 P.A.",
    description: "Execute equity & derivatives trades for HNI and retail broking clients while supporting RMs as a product champion across broking and investment products.",
    skills: ["Equity Dealing", "Broking", "Product Champion", "NISM VIII", "Client Advisory"],
    requirements: [
      "1+ years as an Equity Dealer or Investment Advisor in a broking house",
      "Valid NISM Series VIII certification",
      "High accuracy in trade execution and market commentary"
    ]
  }
];

export default function JobBoard({ initialFilter, onQuickApply }) {
  const [jobs, setJobs] = useState(initialFallbackJobs);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(initialFilter?.search || '');
  const [selectedDept, setSelectedDept] = useState(initialFilter?.department || 'All');
  const [selectedLoc, setSelectedLoc] = useState(initialFilter?.location || 'All');
  const [selectedType, setSelectedType] = useState('All');
  const [expandedJobId, setExpandedJobId] = useState(null);

  // Sync external search updates from Hero
  useEffect(() => {
    if (initialFilter) {
      if (initialFilter.search !== undefined) setSearchTerm(initialFilter.search);
      if (initialFilter.department !== undefined) setSelectedDept(initialFilter.department);
      if (initialFilter.location !== undefined) setSelectedLoc(initialFilter.location);
    }
  }, [initialFilter]);

  // Fetch jobs from backend API
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (selectedDept !== 'All') params.append('department', selectedDept);
      if (selectedLoc !== 'All') params.append('location', selectedLoc);
      if (selectedType !== 'All') params.append('type', selectedType);

      const res = await fetch(`/api/jobs?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        if (data.jobs) {
          setJobs(data.jobs);
        }
      } else {
        // Fallback filter locally
        filterLocally();
      }
    } catch (err) {
      console.warn('API error, filtering locally:', err);
      filterLocally();
    } finally {
      setLoading(false);
    }
  };

  const filterLocally = () => {
    let filtered = initialFallbackJobs;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      filtered = filtered.filter(j => 
        j.title.toLowerCase().includes(q) || 
        j.description.toLowerCase().includes(q) ||
        j.skills.some(s => s.toLowerCase().includes(q))
      );
    }
    if (selectedDept !== 'All') {
      filtered = filtered.filter(j => j.department.toLowerCase().includes(selectedDept.toLowerCase()));
    }
    if (selectedLoc !== 'All') {
      filtered = filtered.filter(j => j.location.toLowerCase().includes(selectedLoc.toLowerCase()));
    }
    if (selectedType !== 'All') {
      filtered = filtered.filter(j => j.type.toLowerCase().includes(selectedType.toLowerCase()));
    }
    setJobs(filtered);
  };

  useEffect(() => {
    fetchJobs();
  }, [searchTerm, selectedDept, selectedLoc, selectedType]);

  const categories = [
    { label: 'All Sectors', value: 'All' },
    { label: 'Banking Sector', value: 'Banking Sector' },
    { label: 'NBFC & Financial Services', value: 'NBFC & Financial Services' },
    { label: 'Wealth Management & Broking', value: 'Wealth Management & Broking' },
    { label: 'B2B – Franchise Acquisition', value: 'B2B – Franchise Acquisition' },
    { label: 'B2C – Retail & Affluent Business', value: 'B2C – Retail & Affluent Business' },
    { label: 'Asset Management', value: 'Asset Management' },
    { label: 'Insurance Sector', value: 'Insurance Sector' }
  ];

  return (
    <section id="jobs" className="jobs-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>Live Opportunities</span>
          </div>
          <h2 className="section-title">
            Featured <span className="text-gradient">Career Openings</span>
          </h2>
          <p className="section-subtitle">
            Browse verified job vacancies directly managed by Career City. 
            Apply in seconds and get fast-tracked for employer interviews.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="job-filters-bar">
          <div className="job-search-row">
            <div className="job-input-group">
              <Search size={18} className="job-input-icon" />
              <input 
                type="text" 
                aria-label="Search jobs by role, skills, or keywords"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="job-input-group" style={{ maxWidth: '240px' }}>
              <MapPin size={18} className="job-input-icon" />
              <select value={selectedLoc} onChange={(e) => setSelectedLoc(e.target.value)}>
                <option value="All">All Locations (Pan-India)</option>
                <option value="Pan-India">Pan-India</option>
                <option value="Ludhiana">Ludhiana, Punjab</option>
                <option value="Chandigarh">Chandigarh / Delhi NCR</option>
                <option value="Mumbai">Mumbai / Bengaluru</option>
              </select>
            </div>

            <div className="job-input-group" style={{ maxWidth: '200px' }}>
              <Clock size={18} className="job-input-icon" />
              <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                <option value="All">All Job Types</option>
                <option value="Full Time">Full Time</option>
                <option value="Temporary">Temporary / Contract</option>
              </select>
            </div>

            {(searchTerm || selectedDept !== 'All' || selectedLoc !== 'All' || selectedType !== 'All') && (
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedDept('All');
                  setSelectedLoc('All');
                  setSelectedType('All');
                }}
                className="btn btn-outline-primary btn-sm"
              >
                <RefreshCw size={14} />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Department Pills */}
          <div className="dept-pills-row">
            {categories.map((c) => (
              <button
                key={c.value}
                className={`dept-pill ${selectedDept === c.value ? 'active' : ''}`}
                onClick={() => setSelectedDept(c.value)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Jobs List */}
        {loading ? (
          <div className="jobs-empty-state">
            <RefreshCw size={32} className="animate-float" color="var(--primary)" />
            <h4 style={{ marginTop: '1rem', color: 'var(--navy)' }}>Loading available vacancies...</h4>
          </div>
        ) : jobs.length === 0 ? (
          <div className="jobs-empty-state">
            <Briefcase size={42} color="var(--text-muted)" style={{ margin: '0 auto' }} />
            <h4 style={{ marginTop: '1rem', color: 'var(--navy)' }}>No vacancies matched your search criteria</h4>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.4rem', marginBottom: '1.25rem' }}>
              Don't worry! Submit your resume directly and our recruiters will match you with incoming jobs.
            </p>
            <button 
              onClick={() => onQuickApply({ title: 'Open Candidate Application' })}
              className="btn btn-primary"
            >
              <span>Submit General Resume</span>
            </button>
          </div>
        ) : (
          <div className="jobs-list">
            {jobs.map((job) => {
              const isExpanded = expandedJobId === job.id;
              return (
                <div key={job.id} className="job-card">
                  <div className="job-card-header">
                    <div>
                      <h3 className="job-title">{job.title}</h3>
                      <div className="job-meta-row">
                        <span className="job-meta-item">
                          <Briefcase size={14} color="var(--primary)" />
                          <span>{job.department}</span>
                        </span>
                        <span className="job-meta-item">
                          <MapPin size={14} color="var(--navy)" />
                          <span>{job.location}</span>
                        </span>
                        <span className="job-meta-item">
                          <Clock size={14} color="var(--navy)" />
                          <span>{job.experience}</span>
                        </span>
                        <span className={`badge ${job.type === 'Temporary' ? 'badge-purple' : 'badge-blue'}`}>
                          {job.type}
                        </span>
                      </div>
                    </div>

                    <div className="job-salary-badge">
                      {job.salary}
                    </div>
                  </div>

                  <p className="job-desc">{job.description}</p>

                  {/* Skills tags */}
                  {job.skills && (
                    <div className="job-skills-row">
                      {job.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="job-skill-tag">{skill}</span>
                      ))}
                    </div>
                  )}

                  {/* Expanded Requirements Details */}
                  {isExpanded && job.requirements && (
                    <div className="job-requirements-box">
                      <h5>Key Requirements & Candidate Profile:</h5>
                      <ul>
                        {job.requirements.map((req, rIdx) => (
                          <li key={rIdx}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="job-card-actions">
                    <button 
                      onClick={() => setExpandedJobId(isExpanded ? null : job.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary)',
                        fontWeight: 600,
                        fontSize: '0.86rem',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem'
                      }}
                    >
                      <span>{isExpanded ? 'Hide Requirements' : 'View Job Details'}</span>
                      {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>

                    <button 
                      onClick={() => onQuickApply(job)}
                      className="btn btn-primary btn-sm"
                    >
                      <Send size={14} />
                      <span>Apply For This Position</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
