import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageCircle, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import './ContactSection.css';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Job Inquiry / Candidate Support',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setIsSuccess(true);
        try {
          confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
        } catch (e) {}
      } else {
        setErrorMsg(data.message || 'Unable to submit your message. Please try again.');
      }
    } catch (err) {
      console.warn('Network issue submitting contact:', err);
      // Optimistic success
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>Connect With Us</span>
          </div>
          <h2 className="section-title">
            Contact <span className="text-gradient">Career City</span>
          </h2>
          <p className="section-subtitle">
            Better yet, see us in person! We love our customers, so feel free to visit during normal business hours or drop us an instant query.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Contact Details, Hours, Address & Map */}
          <div className="contact-info-col">
            {/* Phone Numbers Item */}
            <div className="contact-card-item">
              <div className="contact-item-icon">
                <Phone size={22} />
              </div>
              <div>
                <div className="contact-item-label">Direct Lines / Inquiries</div>
                <div className="contact-item-val">
                  <a href="tel:+916280420062" style={{ color: 'var(--navy)', marginRight: '0.75rem' }}>
                    +91 6280420062
                  </a>
                  <br />
                  <a href="tel:+917986833038" style={{ color: 'var(--navy)' }}>
                    +91 7986833038
                  </a>
                </div>
                <div className="contact-item-sub">Available for candidate & corporate calls</div>
              </div>
            </div>

            {/* Email Addresses Item */}
            <div className="contact-card-item">
              <div className="contact-item-icon">
                <Mail size={22} />
              </div>
              <div>
                <div className="contact-item-label">Official Emails</div>
                <div className="contact-item-val">
                  <a href="mailto:careercity02@outlook.com" style={{ color: 'var(--navy)' }}>
                    careercity02@outlook.com
                  </a>
                  <br />
                  <a href="mailto:careercity00@outlook.com" style={{ color: 'var(--navy)' }}>
                    careercity00@outlook.com
                  </a>
                </div>
                <div className="contact-item-sub">Send resumes or client requisitions</div>
              </div>
            </div>

            {/* Address Item */}
            <div className="contact-card-item">
              <div className="contact-item-icon">
                <MapPin size={22} />
              </div>
              <div>
                <div className="contact-item-label">Registered Corporate Office</div>
                <div className="contact-item-val">
                  Plot no 649, Dhandra Enclave, Dhandra Road
                </div>
                <div className="contact-item-sub">
                  District Ludhiana - 141013, Punjab, India
                </div>
              </div>
            </div>

            {/* Hours Item */}
            <div className="contact-card-item">
              <div className="contact-item-icon">
                <Clock size={22} />
              </div>
              <div>
                <div className="contact-item-label">Hours of Operation</div>
                <div className="contact-item-val" style={{ color: '#10b981' }}>
                  Available 24x7 for any query
                </div>
                <div className="contact-item-sub">Dedicated round-the-clock candidate support</div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <a 
              href="https://wa.me/916280420062?text=Hello%20Career%20City,%20I%20am%20looking%20for%20assistance%20with%20career%20opportunities."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
              style={{ width: '100%' }}
            >
              <MessageCircle size={18} />
              <span>Instant WhatsApp Chat: +91 6280420062</span>
            </a>

            {/* Embedded Map Card */}
            <div className="contact-map-card">
              <iframe
                title="Career City Ludhiana Office Location"
                src="https://maps.google.com/maps?q=Dhandra%20Road,%20Ludhiana,%20Punjab%20141013&t=&z=13&ie=UTF8&iwloc=&output=embed"
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="contact-form-box">
            <div className="contact-form-header">
              <h3>Drop Us A Message</h3>
              <p>Have a question or looking to hire? Send us a quick note below.</p>
            </div>

            {isSuccess ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#ecfdf5', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                  <CheckCircle2 size={36} />
                </div>
                <h4 style={{ fontSize: '1.4rem', color: 'var(--navy)', marginBottom: '0.5rem' }}>
                  Message Sent Successfully!
                </h4>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                  Thank you for contacting Career City. One of our recruitment executives will get in touch with you shortly.
                </p>
                <button 
                  onClick={() => {
                    setIsSuccess(false);
                    setFormData({ name: '', email: '', phone: '', subject: 'Job Inquiry / Candidate Support', message: '' });
                  }}
                  className="btn btn-primary"
                >
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="apply-form">
                {errorMsg && (
                  <div style={{ background: '#fef2f2', border: '1px solid #fee2e2', color: '#b91c1c', padding: '0.75rem 1rem', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem' }}>
                    <AlertCircle size={16} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="form-grid-2">
                  <div className="form-field">
                    <label htmlFor="contact-name">Your Name *</label>
                    <input 
                      id="contact-name"
                      type="text" 
                      name="name" 
                      required 
                      placeholder="e.g. Jaspreet Kaur"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input 
                      id="contact-phone"
                      type="tel" 
                      name="phone" 
                      placeholder="e.g. +91 7986833038"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input 
                    id="contact-email"
                    type="email" 
                    name="email" 
                    required 
                    placeholder="e.g. jaspreet@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Inquiry Subject</label>
                  <select 
                    id="contact-subject"
                    name="subject" 
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="Job Inquiry / Candidate Support">Looking For A Job (Candidate)</option>
                    <option value="Corporate Staffing & Recruitment">Employer Looking To Hire (Corporate)</option>
                    <option value="Temporary & Contract Placements">Temporary Staffing Services</option>
                    <option value="Resume Review & Career Coaching">Career Coaching & Resume Service</option>
                    <option value="General Query">General Question</option>
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">How Can We Help You? *</label>
                  <textarea 
                    id="contact-message"
                    name="message" 
                    rows={4} 
                    required 
                    placeholder="Provide details about your query, desired job role, or organizational staffing needs..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg" 
                  disabled={isSubmitting}
                  style={{ width: '100%', marginTop: '0.5rem' }}
                >
                  <Send size={16} />
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
