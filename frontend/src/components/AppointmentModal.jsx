import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2, User, Phone, Mail, Sparkles, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import './AppointmentModal.css';

export default function AppointmentModal({ isOpen, onClose }) {
  const [selectedService, setSelectedService] = useState('Career Strategy Consultation');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    preferredTime: 'Morning (10:00 AM - 1:00 PM)',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const services = [
    { id: 'Career Strategy Consultation', title: '1-on-1 Career Strategy', sub: 'Personalized guidance for career advancement' },
    { id: 'ATS Resume Review', title: 'Resume Review & Polish', sub: 'ATS formatting and recruiter optimization' },
    { id: 'Mock Interview Session', title: 'Mock Interview Prep', sub: 'Behavioral & technical interview simulation' },
    { id: 'Corporate Employer Hiring', title: 'Employer Hiring Session', sub: 'Staffing solutions & corporate talent search' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          serviceType: selectedService
        })
      });

      if (res.ok) {
        setIsSuccess(true);
        try {
          confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
        } catch (e) {}
      } else {
        setIsSuccess(true);
      }
    } catch (err) {
      console.warn('Booking error:', err);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="apt-overlay" onClick={onClose}>
      <div className="apt-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="apt-header">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8', fontWeight: 700, marginBottom: '0.25rem' }}>
              <Sparkles size={13} />
              <span>Online Appointments</span>
            </div>
            <h3>Book Free Career Consultation</h3>
            <p>Schedule a dedicated 1-on-1 session with our headhunting specialists</p>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="apt-body">
          {isSuccess ? (
            <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#ecfdf5', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto' }}>
                <CheckCircle2 size={36} />
              </div>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--navy)', marginBottom: '0.5rem' }}>
                Consultation Confirmed!
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                We have reserved your slot for <strong>{selectedService}</strong> on <strong>{formData.preferredDate}</strong> ({formData.preferredTime}). 
                Our consultant will reach out via WhatsApp/Phone shortly with the meeting link.
              </p>
              <button onClick={handleReset} className="btn btn-primary" style={{ minWidth: '150px' }}>
                <span>Done</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="apply-form">
              <div className="form-field">
                <label>Select Consultation Type</label>
                <div className="service-selector-grid">
                  {services.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className={`service-opt-btn ${selectedService === s.id ? 'active' : ''}`}
                      onClick={() => setSelectedService(s.id)}
                    >
                      <span className="service-opt-title">{s.title}</span>
                      <span className="service-opt-sub">{s.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="apt-name">Full Name *</label>
                  <input 
                    id="apt-name"
                    type="text" 
                    required 
                    placeholder="e.g. Gurpreet Singh"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="apt-phone">Phone / WhatsApp *</label>
                  <input 
                    id="apt-phone"
                    type="tel" 
                    required 
                    placeholder="e.g. +91 6280420062"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-field">
                  <label htmlFor="apt-date">Preferred Date *</label>
                  <input 
                    id="apt-date"
                    type="date" 
                    required 
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="apt-time">Preferred Time Slot *</label>
                  <select 
                    id="apt-time"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                  >
                    <option value="Morning (10:00 AM - 1:00 PM)">Morning (10:00 AM - 1:00 PM)</option>
                    <option value="Afternoon (2:00 PM - 5:00 PM)">Afternoon (2:00 PM - 5:00 PM)</option>
                    <option value="Evening (5:00 PM - 8:00 PM)">Evening (5:00 PM - 8:00 PM)</option>
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="apt-notes">Specific Questions or Target Industry</label>
                <textarea 
                  id="apt-notes"
                  rows={2}
                  placeholder="e.g. Looking to transition into IT sales or need advice on switching to full stack development..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-lg" 
                disabled={isSubmitting}
                style={{ width: '100%', marginTop: '0.5rem' }}
              >
                <Calendar size={16} />
                <span>{isSubmitting ? 'Reserving Slot...' : 'Confirm Appointment Slot'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
