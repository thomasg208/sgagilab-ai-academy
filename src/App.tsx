import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { StickyConversionBar } from './components/StickyConversionBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { YouTubeModal } from './components/YouTubeModal';
import { SocialProof } from './components/SocialProof';
import { ProblemComparison } from './components/ProblemComparison';
import { FounderSection } from './components/FounderSection';
import { MethodologyPillars } from './components/MethodologyPillars';
import { CurriculumTracks } from './components/CurriculumTracks';
import { FoundingPartner } from './components/FoundingPartner';
import { InteractivePricing } from './components/InteractivePricing';
import { EbitdaCalculator } from './components/EbitdaCalculator';
import { CalendarBookingModal } from './components/CalendarBookingModal';
import { Testimonials } from './components/Testimonials';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { DefenseContractorSection } from './components/DefenseContractorSection';
import { ExecutiveReality } from './components/ExecutiveReality';
import { AIEnablementPlatform } from './components/AIEnablementPlatform';
import { WhyWhiteLabelTable } from './components/WhyWhiteLabelTable';
import { WhoWeHelp } from './components/WhoWeHelp';
import { HowWeWorkTimeline } from './components/HowWeWorkTimeline';
import { StartSmallExpand } from './components/StartSmallExpand';
import { WhySgAiLab } from './components/WhySgAiLab';
import { ReframedCta } from './components/ReframedCta';
import { FaqAccordion } from './components/FaqAccordion';
import { Footer } from './components/Footer';

export const AppContent: React.FC = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState('F04sfMOOOBs');
  const [isBannerVisible, setIsBannerVisible] = useState(true);

  const handleOpenVideo = (youtubeId: string = 'F04sfMOOOBs') => {
    setActiveVideoId(youtubeId);
    setVideoOpen(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-zinc-950 text-stone-900 dark:text-zinc-100 font-sans selection:bg-sky-500 selection:text-white transition-colors duration-300">
      {/* Conversion Banner */}
      <StickyConversionBar 
        onOpenBooking={() => setBookingOpen(true)} 
        isVisible={isBannerVisible}
        onDismiss={() => setIsBannerVisible(false)}
      />

      {/* Navigation */}
      <Navbar 
        onOpenBooking={() => setBookingOpen(true)} 
        bannerVisible={isBannerVisible}
      />
      
      <main>
        {/* 1. Hero */}
        <Hero 
          onOpenBooking={() => setBookingOpen(true)} 
          onOpenVideo={() => handleOpenVideo('F04sfMOOOBs')} 
        />

        {/* 2. Executive Reality (Pain Point: Moving Beyond Pilots) */}
        <ExecutiveReality />

        {/* 3. AI Enablement Platform (One Platform, Multiple Capabilities) */}
        <AIEnablementPlatform />

        {/* 4. Why White-Label Table (Comparison) */}
        <WhyWhiteLabelTable />

        {/* 5. Platform Standards & Demo */}
        <SocialProof />
        <VideoShowcaseSection onOpenVideo={handleOpenVideo} />

        {/* 6. 320+ SaaS Portfolio Showcase */}
        <PortfolioShowcase onOpenBooking={() => setBookingOpen(true)} />

        {/* 7. DoD Procurement Accelerator */}
        <DefenseContractorSection onOpenBooking={() => setBookingOpen(true)} />

        {/* 8. Who We Help (Target Audiences) */}
        <WhoWeHelp />

        {/* 9. How We Work (Engagement Timeline) */}
        <HowWeWorkTimeline />

        {/* 10. Start Small, Expand Over Time (Phased Expansion) */}
        <StartSmallExpand />

        {/* 11. Framework & Enablement Tracks */}
        <MethodologyPillars onOpenBooking={() => setBookingOpen(true)} />
        <CurriculumTracks onOpenBooking={() => setBookingOpen(true)} />
        <InteractivePricing onOpenBooking={() => setBookingOpen(true)} />
        <EbitdaCalculator onOpenBooking={() => setBookingOpen(true)} />

        {/* 12. Industry Insights (Attributed Research) */}
        <Testimonials />

        {/* 13. Why S&G AI Lab (Modest Minneapolis Startup Story) */}
        <WhySgAiLab />

        {/* 14. Founder Section */}
        <FounderSection />

        {/* 15. FAQ */}
        <FaqAccordion />

        {/* 16. Reframed Call to Action */}
        <ReframedCta onOpenBooking={() => setBookingOpen(true)} />
      </main>

      <Footer onOpenBooking={() => setBookingOpen(true)} />

      {/* Interactive Modals */}
      <CalendarBookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <YouTubeModal 
        isOpen={videoOpen} 
        onClose={() => setVideoOpen(false)} 
        activeVideoId={activeVideoId}
      />
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
