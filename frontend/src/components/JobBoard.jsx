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
    title: "Senior Talent Acquisition Specialist",
    department: "Human Resources & Recruitment",
    location: "Ludhiana, Punjab / Hybrid",
    type: "Full Time",
    experience: "3-5 Years",
    salary: "₹4,50,000 - ₹7,00,000 P.A.",
    description: "Lead end-to-end recruitment lifecycle for our top corporate partners, screening profiles, coordinating interviews, and ensuring optimal talent matching.",
    skills: ["Sourcing", "Candidate Screening", "Headhunting", "LinkedIn Recruiter", "Interview Coordination"],
    requirements: [
      "Minimum 3+ years experience in corporate or agency recruitment",
      "Proven track record of placing tech & non-tech talent",
      "Excellent communication and negotiation skills",
      "Bachelor's or Master's degree in HR or relevant field"
    ]
  },
  {
    id: "job-102",
    title: "Business Development & Client Relations Executive",
    department: "Sales & Business Development",
    location: "Ludhiana / Chandigarh Tricity",
    type: "Full Time",
    experience: "1-3 Years",
    salary: "₹3,00,000 - ₹5,50,000 P.A. + Incentives",
    description: "Establish partnerships with emerging startups and established enterprises needing customized talent solutions. Manage client portfolios and negotiate contracts.",
    skills: ["B2B Sales", "Client Acquisition", "Lead Generation", "CRM Management", "Pitching"],
    requirements: [
      "1-3 years of experience in B2B corporate sales or recruitment consulting",
      "Strong relationship-building and presentation skills",
      "Target-oriented mindset with high energy"
    ]
  },
  {
    id: "job-103",
    title: "Full Stack MERN Developer",
    department: "Information Technology",
    location: "Remote / Ludhiana",
    type: "Full Time",
    experience: "2-4 Years",
    salary: "₹6,00,000 - ₹10,00,000 P.A.",
    description: "Build high-performance web applications, responsive customer portals, and RESTful microservices for our enterprise clients.",
    skills: ["React", "Node.js", "Express", "MongoDB / PostgreSQL", "REST APIs", "Tailwind / CSS3"],
    requirements: [
      "2+ years of hands-on experience building full-stack production apps",
      "Solid understanding of async programming, state management, and API design",
      "Familiarity with cloud deployments and Git workflows"
    ]
  },
  {
    id: "job-104",
    title: "Customer Relationship & Support Associate",
    department: "Customer Support & Operations",
    location: "Ludhiana, Punjab",
    type: "Full Time",
    experience: "0-2 Years (Freshers Welcome)",
    salary: "₹2,40,000 - ₹3,60,000 P.A.",
    description: "Assist job seekers and candidate inquiries via phone, email, and live WhatsApp chat. Guide candidates through the onboarding and verification process.",
    skills: ["Customer Support", "Verbal & Written Communication", "MS Office", "Problem Solving", "CRM"],
    requirements: [
      "Freshers or graduates with excellent communication skills in English, Hindi & Punjabi",
      "Customer-first attitude and empathy",
      "Basic computer literacy and email drafting skills"
    ]
  },
  {
    id: "job-105",
    title: "Accounts & Finance Executive",
    department: "Finance & Accounting",
    location: "Dhandra Road, Ludhiana",
    type: "Full Time",
    experience: "2-4 Years",
    salary: "₹3,20,000 - ₹4,80,000 P.A.",
    description: "Manage day-to-day accounts, GST filing, payroll processing for placed candidates, invoicing corporate clients, and preparing balance sheets.",
    skills: ["Tally Prime", "GST Filing", "TDS", "Bank Reconciliation", "Payroll Management", "Excel"],
    requirements: [
      "B.Com / M.Com / MBA in Finance",
      "2+ years experience handling bookkeeping and compliance",
      "Proficient in Tally and Advanced Excel"
    ]
  },
  {
    id: "job-106",
    title: "Digital Marketing & Brand Specialist",
    department: "Marketing & Communications",
    location: "Ludhiana / Remote",
    type: "Full Time / Temporary",
    experience: "1-3 Years",
    salary: "₹3,00,000 - ₹5,00,000 P.A.",
    description: "Drive organic and paid recruitment marketing campaigns across LinkedIn, Instagram, Google Ads, and job boards to attract top-tier job applicants.",
    skills: ["Social Media Marketing", "SEO / SEM", "Meta Ads", "Content Creation", "Canva / Figma"],
    requirements: [
      "Demonstrated experience in digital campaigns and lead generation",
      "Creative mindset with strong copywriting skills",
      "Knowledge of analytics and campaign ROI tracking"
    ]
  },
  {
    id: "job-107",
    title: "Operations & Back-Office Coordinator",
    department: "Operations",
    location: "Ludhiana, Punjab",
    type: "Full Time",
    experience: "1-3 Years",
    salary: "₹2,60,000 - ₹3,80,000 P.A.",
    description: "Coordinate candidate interview schedules, document verification, client feedbacks, database upkeep, and daily reporting.",
    skills: ["Documentation", "Data Entry", "Scheduling", "Google Workspace", "Coordination"],
    requirements: [
      "Any graduate with strong organizational abilities",
      "Speed and accuracy in data entry and record maintenance",
      "Multitasking capability in a fast-paced agency environment"
    ]
  },
  {
    id: "job-108",
    title: "Temporary Staffing Consultant (Short-term Placement)",
    department: "Temporary & Contract Placements",
    location: "Ludhiana / On-site",
    type: "Temporary",
    experience: "1+ Years",
    salary: "₹25,000 - ₹35,000 / Month",
    description: "Manage temporary and contract staffing deployments across manufacturing, retail, logistics, and tech clients requiring immediate workforce support.",
    skills: ["Contract Staffing", "Payroll", "Labor Compliance", "Workforce Mobilization"],
    requirements: [
      "Knowledge of contract staffing dynamics and turnaround timelines",
      "Strong coordination with blue-collar and white-collar personnel"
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
    { label: 'All Categories', value: 'All' },
    { label: 'IT & Software', value: 'Information Technology' },
    { label: 'HR & Recruitment', value: 'Human Resources' },
    { label: 'Sales & BD', value: 'Sales' },
    { label: 'Accounts & Finance', value: 'Finance' },
    { label: 'Operations & Support', value: 'Operations' },
    { label: 'Temporary Staffing', value: 'Temporary' }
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
                placeholder="Search by role, skills, keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="job-input-group" style={{ maxWidth: '240px' }}>
              <MapPin size={18} className="job-input-icon" />
              <select value={selectedLoc} onChange={(e) => setSelectedLoc(e.target.value)}>
                <option value="All">All Locations</option>
                <option value="Ludhiana">Ludhiana, Punjab</option>
                <option value="Chandigarh">Chandigarh / Mohali</option>
                <option value="Remote">Remote</option>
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
