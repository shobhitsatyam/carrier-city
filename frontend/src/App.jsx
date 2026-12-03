import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CarouselSection from './components/CarouselSection';
import AboutSection from './components/AboutSection';
import IndustryExpertise from './components/IndustryExpertise';
import WhyChooseSection from './components/WhyChooseSection';
import AgencyOverview from './components/AgencyOverview';
import ServicesSection from './components/ServicesSection';
import JobBoard from './components/JobBoard';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import EntryModal from './components/EntryModal';
import ApplyModal from './components/ApplyModal';
import AppointmentModal from './components/AppointmentModal';
import FloatingActions from './components/FloatingActions';

export default function App() {
  const [isEntryModalOpen, setIsEntryModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [selectedJobForApply, setSelectedJobForApply] = useState(null);
  const [jobSearchFilter, setJobSearchFilter] = useState(null);

  // Show Welcome Modal once per session after 1.5 seconds if not dismissed
  useEffect(() => {
    const isDismissed = sessionStorage.getItem('careerCity_entry_dismissed');
    if (!isDismissed) {
      const timer = setTimeout(() => {
        setIsEntryModalOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleOpenApply = (job = null) => {
    setSelectedJobForApply(job);
    setIsApplyModalOpen(true);
  };

  const handleCloseApply = () => {
    setIsApplyModalOpen(false);
    setSelectedJobForApply(null);
  };

  const handleOpenAppointment = () => {
    setIsAppointmentModalOpen(true);
  };

  const handleCloseAppointment = () => {
    setIsAppointmentModalOpen(false);
  };

  const handleHeroSearch = (filters) => {
    setJobSearchFilter(filters);
  };

  return (
    <div className="career-city-app">
      {/* 1. Header & Navigation */}
      <Navbar 
        onOpenApply={() => handleOpenApply(null)}
        onOpenAppointment={handleOpenAppointment}
      />

      <main>
        {/* 2. Hero Section */}
        <Hero 
          onSearchSubmit={handleHeroSearch}
          onOpenApply={() => handleOpenApply(null)}
          onOpenAppointment={handleOpenAppointment}
        />

        {/* 3. Visual Gallery Carousel */}
        <CarouselSection />

        {/* 4. About Career City (Who We Are & Mission) */}
        <AboutSection 
          onOpenApply={() => handleOpenApply(null)}
        />

        {/* 5. Industry Expertise – What We Recruit For */}
        <IndustryExpertise
          onSelectSector={handleHeroSearch}
          onOpenApply={() => handleOpenApply(null)}
        />

        {/* 6. Why To Choose Career City (6 Cards) */}
        <WhyChooseSection />

        {/* 6. Agency Overview (Welcome & 3 Pillars) */}
        <AgencyOverview 
          onOpenApply={() => handleOpenApply(null)}
          onOpenAppointment={handleOpenAppointment}
        />

        {/* 7. Specialized Services */}
        <ServicesSection 
          onOpenApply={() => handleOpenApply(null)}
          onOpenAppointment={handleOpenAppointment}
        />

        {/* 9. Live Interactive Job Board */}
        <JobBoard 
          initialFilter={jobSearchFilter}
          onQuickApply={(job) => handleOpenApply(job)}
        />

        {/* 10. Candidate & Client Reviews */}
        <ReviewsSection />

        {/* 11. Contact Us & Location */}
        <ContactSection />
      </main>

      {/* 10. Footer */}
      <Footer 
        onOpenApply={() => handleOpenApply(null)}
        onOpenAppointment={handleOpenAppointment}
      />

      {/* 11. Floating Quick Action Buttons */}
      <FloatingActions 
        onOpenAppointment={handleOpenAppointment}
      />

      {/* 12. Modals */}
      <EntryModal 
        isOpen={isEntryModalOpen}
        onClose={() => setIsEntryModalOpen(false)}
        onLearnMore={() => {
          setIsEntryModalOpen(false);
          const jobsElem = document.getElementById('jobs');
          if (jobsElem) jobsElem.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <ApplyModal 
        isOpen={isApplyModalOpen}
        onClose={handleCloseApply}
        preselectedJob={selectedJobForApply}
      />

      <AppointmentModal 
        isOpen={isAppointmentModalOpen}
        onClose={handleCloseAppointment}
      />
    </div>
  );
}
