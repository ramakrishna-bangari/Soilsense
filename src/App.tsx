import React, { useState } from 'react';
import { StudentDisclaimerBanner } from './components/StudentDisclaimerBanner';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { SolutionSection } from './components/SolutionSection';
import { InteractiveReportDemo } from './components/InteractiveReportDemo';
import { HowItWorks } from './components/HowItWorks';
import { Features } from './components/Features';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FeedbackModal } from './components/FeedbackModal';

export const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const scrollToDemo = () => {
    const el = document.getElementById('interactive-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAF6] text-stone-800 antialiased selection:bg-emerald-200 selection:text-emerald-950 font-sans">
      {/* 1. Student Startup Prototype Banner */}
      <StudentDisclaimerBanner />

      {/* 2. Sticky Navbar */}
      <Navbar 
        onOpenWaitlist={handleOpenModal} 
        onNavigateToDemo={scrollToDemo} 
      />

      {/* 3. Hero Section */}
      <main className="flex-grow">
        <Hero 
          onExploreClick={scrollToDemo} 
          onHowItWorksClick={scrollToHowItWorks} 
        />

        {/* 4. Problem Section: "Good Farming Starts With Understanding Your Soil" */}
        <ProblemSection />

        {/* 5. Solution Section: "Introducing Soil Sense" */}
        <SolutionSection 
          onOpenDemo={scrollToDemo} 
        />

        {/* 6. Interactive Report Demo (Centerpiece Feature) */}
        <InteractiveReportDemo 
          onOpenFeedback={handleOpenModal} 
        />

        {/* 7. How It Works Section */}
        <HowItWorks 
          onExploreDemo={scrollToDemo} 
        />

        {/* 8. Features Section */}
        <Features />

        {/* 9. About Agritekh Story & Student Venture Mission */}
        <AboutSection 
          onOpenFeedback={handleOpenModal} 
        />

        {/* 10. Testimonials & Mentorship Voices */}
        <TestimonialsSection />

        {/* 11. Frequently Asked Questions */}
        <FAQSection />

        {/* 12. Contact & Community Pilot Registration */}
        <ContactSection 
          onOpenWaitlist={handleOpenModal} 
        />
      </main>

      {/* 13. Comprehensive Footer */}
      <Footer />

      {/* 14. Interactive Early Access & Feedback Modal */}
      <FeedbackModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
      />
    </div>
  );
};

export default App;
