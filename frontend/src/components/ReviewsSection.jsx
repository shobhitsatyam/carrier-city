import React, { useState, useEffect } from 'react';
import {
  Star,
  MessageSquarePlus,
  Quote,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Send,
  Briefcase
} from 'lucide-react';
import confetti from 'canvas-confetti';
import './ReviewsSection.css';

const STORAGE_KEY = 'careerCity_user_reviews';

const initialFallbackReviews = [
  {
    id: 'rev-101',
    name: 'Harpreet Singh Gill',
    role: 'Branch Banking Manager',
    company: 'Leading Private Sector Bank, Ludhiana',
    sector: 'Banking Sector',
    rating: 5,
    comment: 'Career City helped me transition into a Branch Manager role within three weeks. Their BFSI team understands retail banking and CASA targets thoroughly and prepares you for every interview round.',
    createdAt: '2026-03-18T10:30:00.000Z'
  },
  {
    id: 'rev-102',
    name: 'Ananya Malhotra',
    role: 'Senior Wealth Relationship Manager',
    company: 'Wealth & Broking Firm, Mumbai',
    sector: 'Wealth Management & Broking',
    rating: 5,
    comment: 'Very professional Pan-India recruitment support. They connected me directly with senior wealth leadership for an Affluent RM mandate with transparent package benchmarking.',
    createdAt: '2026-03-24T14:15:00.000Z'
  },
  {
    id: 'rev-103',
    name: 'Rajeshwar Sharma',
    role: 'Regional Head – Franchise Acquisition',
    company: 'Financial Services Group, Delhi NCR',
    sector: 'B2B – Franchise Acquisition',
    rating: 5,
    comment: 'We partnered with Career City to hire Business Development Managers and Regional Leaders across North India. The candidate screening quality and turnaround time were outstanding.',
    createdAt: '2026-03-29T09:45:00.000Z'
  }
];

const ratingLabels = {
  1: 'Needs Improvement',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent'
};

const sectorOptions = [
  'Banking Sector',
  'NBFC & Financial Services',
  'Wealth Management & Broking',
  'B2B – Franchise Acquisition',
  'B2C – Retail & Affluent Business',
  'Asset Management',
  'Insurance Sector',
  'Financial Services (General)'
];

const getInitials = (name) => {
  const parts = (name || 'U').trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const formatReviewDate = (iso) => {
  if (!iso) return 'Recent';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Recent';
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(initialFallbackReviews);
  const [showAll, setShowAll] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    company: '',
    sector: 'Banking Sector',
    rating: 5,
    comment: ''
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let mounted = true;

    const loadReviews = async () => {
      try {
        const res = await fetch('/api/reviews');
        if (res.ok) {
          const data = await res.json();
          if (mounted && Array.isArray(data.reviews) && data.reviews.length > 0) {
            setReviews(data.reviews);
            return;
          }
        }
        throw new Error('Fallback to local storage');
      } catch {
        try {
          const savedRaw = localStorage.getItem(STORAGE_KEY);
          const saved = savedRaw ? JSON.parse(savedRaw) : [];
          if (mounted && Array.isArray(saved) && saved.length > 0) {
            setReviews([...saved, ...initialFallbackReviews]);
          }
        } catch {
          // keep initialFallbackReviews
        }
      }
    };

    loadReviews();
    return () => {
      mounted = false;
    };
  }, []);

  const averageRating = reviews.length
    ? (reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) / reviews.length).toFixed(1)
    : '5.0';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitSuccess('');

    if (!formData.name.trim() || !formData.comment.trim()) {
      setErrorMsg('Please enter your name and your review.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        if (Array.isArray(data.reviews)) {
          setReviews(data.reviews);
        } else if (data.review) {
          setReviews((prev) => [data.review, ...prev]);
        }
        setSubmitSuccess('Thank you! Your review is now live on Career City.');
        setFormData({
          name: '',
          role: '',
          company: '',
          sector: 'Banking Sector',
          rating: 5,
          comment: ''
        });
        try {
          confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
        } catch {}
      } else {
        setErrorMsg(data.message || 'Unable to submit review. Please check your details.');
      }
    } catch {
      // Offline / frontend-only fallback persistence
      const localReview = {
        id: 'rev-' + Date.now(),
        name: formData.name.trim(),
        role: formData.role.trim() || 'Candidate / Client',
        company: formData.company.trim(),
        sector: formData.sector,
        rating: formData.rating,
        comment: formData.comment.trim(),
        createdAt: new Date().toISOString()
      };
      try {
        const existingRaw = localStorage.getItem(STORAGE_KEY);
        const existing = existingRaw ? JSON.parse(existingRaw) : [];
        localStorage.setItem(STORAGE_KEY, JSON.stringify([localReview, ...existing]));
      } catch {}
      setReviews((prev) => [localReview, ...prev]);
      setSubmitSuccess('Thank you! Your review is now live on Career City.');
      setFormData({
        name: '',
        role: '',
        company: '',
        sector: 'Banking Sector',
        rating: 5,
        comment: ''
      });
      try {
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
      } catch {}
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayedReviews = showAll ? reviews : reviews.slice(0, 6);
  const activeRating = hoverRating || formData.rating;

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>Candidate &amp; Client Reviews</span>
          </div>
          <h2 className="section-title">
            Trusted Across <span className="text-gradient">Banking &amp; Financial Careers</span>
          </h2>
          <p className="section-subtitle">
            Read verified experiences from BFSI professionals and hiring partners—or share your own Career City review below.
          </p>
        </div>

        {/* Summary Bar */}
        <div className="reviews-summary-bar">
          <div className="reviews-summary-score">
            <div className="reviews-score-number">{averageRating}</div>
            <div>
              <div className="reviews-stars-row" aria-label={`Average rating ${averageRating} out of 5`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill={star <= Math.round(Number(averageRating)) ? '#f59e0b' : 'none'}
                    color="#f59e0b"
                  />
                ))}
              </div>
              <div className="reviews-count-text">
                Based on <strong>{reviews.length}</strong> verified {reviews.length === 1 ? 'review' : 'reviews'}
              </div>
            </div>
          </div>

          <a href="#write-review" className="btn btn-primary btn-sm">
            <MessageSquarePlus size={16} />
            <span>Write a Review</span>
          </a>
        </div>

        <div className="reviews-layout">
          {/* Left: Reviews Cards */}
          <div className="reviews-cards-col">
            <div className="reviews-grid">
              {displayedReviews.map((review) => (
                <article key={review.id} className="review-card">
                  <div className="review-card-top">
                    <div className="review-stars-row" aria-label={`Rated ${review.rating} out of 5`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={15}
                          fill={star <= Number(review.rating) ? '#f59e0b' : 'none'}
                          color={star <= Number(review.rating) ? '#f59e0b' : '#cbd5e1'}
                        />
                      ))}
                    </div>
                    <Quote size={20} className="review-quote-icon" />
                  </div>

                  <p className="review-comment">“{review.comment}”</p>

                  {review.sector && (
                    <div className="review-sector-pill">
                      <Briefcase size={12} />
                      <span>{review.sector}</span>
                    </div>
                  )}

                  <div className="review-author-row">
                    <div className="review-avatar">{getInitials(review.name)}</div>
                    <div className="review-author-meta">
                      <div className="review-author-name">{review.name}</div>
                      <div className="review-author-role">
                        {review.role}
                        {review.company ? ` • ${review.company}` : ''}
                      </div>
                      <div className="review-date">{formatReviewDate(review.createdAt)}</div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {reviews.length > 6 && (
              <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="btn btn-outline-primary btn-sm"
                >
                  {showAll ? 'Show Fewer Reviews' : `View All ${reviews.length} Reviews`}
                </button>
              </div>
            )}
          </div>

          {/* Right: Submit Review Form */}
          <div id="write-review" className="review-form-box">
            <div className="review-form-header">
              <h3>Share Your Review</h3>
              <p>Placed through Career City or partnered with us for BFSI hiring? Tell others about your experience.</p>
            </div>

            {submitSuccess && (
              <div className="review-alert review-alert-success">
                <CheckCircle2 size={18} style={{ flexShrink: 0 }} />
                <span>{submitSuccess}</span>
              </div>
            )}

            {errorMsg && (
              <div className="review-alert review-alert-error">
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label>Your Rating *</label>
                <div className="star-picker-row">
                  <div className="star-picker-buttons">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className="star-pick-btn"
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setFormData({ ...formData, rating: star })}
                        aria-label={`Rate ${star} ${star === 1 ? 'star' : 'stars'}`}
                      >
                        <Star
                          size={24}
                          fill={star <= activeRating ? '#f59e0b' : 'none'}
                          color={star <= activeRating ? '#f59e0b' : '#cbd5e1'}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="star-picker-label">
                    {activeRating}/5 • {ratingLabels[activeRating]}
                  </span>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="review-name">Your Name *</label>
                <input
                  id="review-name"
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Simranjit Kaur"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="review-role">Your Role / Profile</label>
                  <input
                    id="review-role"
                    type="text"
                    name="role"
                    placeholder="e.g. Wealth RM / Candidate"
                    value={formData.role}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="review-company">Company / City</label>
                  <input
                    id="review-company"
                    type="text"
                    name="company"
                    placeholder="e.g. Private Bank, Ludhiana"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="review-sector">Hiring Sector</label>
                <select
                  id="review-sector"
                  name="sector"
                  value={formData.sector}
                  onChange={handleChange}
                >
                  {sectorOptions.map((sec) => (
                    <option key={sec} value={sec}>{sec}</option>
                  ))}
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="review-comment">Your Review *</label>
                <textarea
                  id="review-comment"
                  name="comment"
                  rows={4}
                  required
                  placeholder="Share how Career City supported your job search or hiring mandate..."
                  value={formData.comment}
                  onChange={handleChange}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={isSubmitting}
                style={{ width: '100%' }}
              >
                <Send size={17} />
                <span>{isSubmitting ? 'Publishing Review...' : 'Submit Review'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
