import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Pause, Play } from 'lucide-react';
import './CarouselSection.css';

const slides = [
  {
    id: 1,
    tag: 'We Find Your Dream Job',
    title: 'Connecting Ambition With Industry Leaders',
    desc: 'Empowering ambitious talent with personalized career matchmaking, transparent guidance, and exceptional corporate placements.',
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 2,
    tag: 'Executive Collaboration',
    title: 'High-Impact Corporate Client Strategy',
    desc: 'Partnering directly with leading employers across Ludhiana, Punjab, and Delhi NCR to build resilient, high-performing teams.',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 3,
    tag: 'Candidate Success',
    title: 'Celebrating Career Milestones',
    desc: 'Over 1,200+ candidates placed in top roles across Information Technology, Sales, Finance, HR, and Operations.',
    image: 'https://images.unsplash.com/photo-1531497865144-0464ef8fb9a9?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 4,
    tag: 'Custom Solutions',
    title: 'Precision Candidate Screening & Vetting',
    desc: 'Rigorous multi-tier assessment ensuring every professional matches your technical requirements and cultural ethos.',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 5,
    tag: 'Cost Effective Hiring',
    title: 'Accelerated Time-to-Hire, Maximum ROI',
    desc: 'Eliminating hiring bottlenecks and lowering recruitment overhead with pre-qualified, interview-ready candidate pools.',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 6,
    tag: 'Long Term Partnerships',
    title: 'Enduring Relationships With Top Clients',
    desc: 'Our 98.5% client retention speaks volumes about our dedication to quality, integrity, and proactive recruitment service.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 7,
    tag: 'Career Mentorship',
    title: 'Personalized Coaching & Resume Polish',
    desc: 'One-on-one consultation, interview simulation, and compensation negotiation strategies for modern job seekers.',
    image: 'https://images.unsplash.com/photo-1573496799652-408c2ac9fe98?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 8,
    tag: 'Diverse Opportunities',
    title: 'Staffing Solutions Across Multiple Verticals',
    desc: 'From fast-growth tech startups to manufacturing powerhouses and corporate finance hubs.',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 9,
    tag: 'Building The Better Career',
    title: 'Career City: Your Lifelong Talent Partner',
    desc: 'Your journey towards professional excellence starts right here with our experienced recruitment consultants.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80'
  }
];

export default function CarouselSection() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="carousel-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>Visual Showcase</span>
          </div>
          <h2 className="section-title">
            Incredible Career City <span className="text-gradient">Professionals in Action</span>
          </h2>
          <p className="section-subtitle">
            Explore glimpses of our candidates, executive hiring sessions, team workshops, 
            and successful placements across dynamic Indian enterprises.
          </p>
        </div>

        <div className="carousel-container">
          {/* Main Slide Display */}
          <div className="carousel-main-slide">
            <img 
              src={slides[current].image} 
              alt={slides[current].title} 
            />
            <div className="carousel-overlay">
              <span className="carousel-slide-tag">{slides[current].tag}</span>
              <h3 className="carousel-slide-title">{slides[current].title}</h3>
              <p className="carousel-slide-desc">{slides[current].desc}</p>
            </div>

            {/* Left / Right Buttons */}
            <button 
              className="carousel-arrow carousel-prev" 
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              className="carousel-arrow carousel-next" 
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Thumbnails Navigation Row */}
          <div className="carousel-thumbs">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                className={`carousel-thumb-btn ${idx === current ? 'active' : ''}`}
                onClick={() => { setCurrent(idx); setIsPlaying(false); }}
                aria-label={`Slide ${idx + 1}`}
              >
                <img src={s.image} alt={s.title} />
              </button>
            ))}
          </div>
        </div>

        {/* Autoplay & Counter Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: '1.25rem' }}>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            style={{
              background: 'transparent',
              border: '1px solid var(--border-light)',
              borderRadius: '20px',
              padding: '0.35rem 0.85rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer'
            }}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            <span>{isPlaying ? 'Pause Autoplay' : 'Resume Autoplay'}</span>
          </button>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            {current + 1} of {slides.length}
          </span>
        </div>
      </div>
    </section>
  );
}
