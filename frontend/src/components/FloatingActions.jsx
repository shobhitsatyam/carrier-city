import React from 'react';
import { MessageCircle, Calendar } from 'lucide-react';
import './FloatingActions.css';

export default function FloatingActions({ onOpenAppointment }) {
  return (
    <div className="floating-actions-container">
      {/* Consultation Booking Button */}
      <button 
        onClick={onOpenAppointment}
        className="floating-btn floating-appointment"
        aria-label="Book Free Career Consultation"
      >
        <Calendar size={22} />
        <span className="floating-tooltip">Book Career Consultation</span>
      </button>

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/916280420062?text=Hello%20Career%20City,%20I%20am%20looking%20for%20a%20job%20or%20recruitment%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn floating-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} />
        <span className="floating-tooltip">Chat with Recruiter on WhatsApp</span>
      </a>
    </div>
  );
}
