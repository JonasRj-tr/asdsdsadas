import React, { useState } from 'react';
import { CinematicLoading } from './components/CinematicLoading';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { TransformationsShowcase } from './components/TransformationsShowcase';
import { FloorSimulator } from './components/FloorSimulator';
import { PortfolioGallery } from './components/PortfolioGallery';
import { WhyG8Section } from './components/WhyG8Section';
import { Trends2025Section } from './components/Trends2025Section';
import { ProcessTimeline } from './components/ProcessTimeline';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FinalCtaLeadForm } from './components/FinalCtaLeadForm';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { FloorRepair404Modal } from './components/FloorRepair404Modal';
import { AnimatePresence, motion } from 'motion/react';
import { X, Sparkles } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSimulatorModalOpen, setIsSimulatorModalOpen] = useState(false);
  const [isRepairModalOpen, setIsRepairModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 selection:bg-[#E30613] selection:text-white relative">
      {/* Cinematic Epoxy Loading Intro Screen */}
      <AnimatePresence>
        {isLoading && (
          <CinematicLoading onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Website View */}
      {!isLoading && (
        <div className="relative">
          {/* Fixed High-Tech Header */}
          <Header onOpenSimulator={() => setIsSimulatorModalOpen(true)} />

          {/* Main Content Sections */}
          <main>
            <HeroSection onOpenSimulator={() => setIsSimulatorModalOpen(true)} />
            <ServicesSection />
            <TransformationsShowcase />
            <FloorSimulator />
            <PortfolioGallery />
            <WhyG8Section />
            <Trends2025Section />
            <ProcessTimeline />
            <TestimonialsSection />
            <FinalCtaLeadForm />
          </main>

          {/* Footer */}
          <Footer />

          {/* Always Visible Floating WhatsApp Trigger */}
          <FloatingWhatsApp />

          {/* Standalone Simulator Modal (Triggerable from Header and Hero) */}
          <AnimatePresence>
            {isSimulatorModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  className="bg-[#0F1117] border border-white/20 rounded-3xl max-w-5xl w-full p-4 sm:p-8 my-auto relative shadow-2xl"
                >
                  <FloorSimulator isModal={true} onClose={() => setIsSimulatorModalOpen(false)} />
                </motion.div>
              </div>
            )}
          </AnimatePresence>

          {/* Cracked Floor Diagnostics Modal */}
          <FloorRepair404Modal
            isOpen={isRepairModalOpen}
            onClose={() => setIsRepairModalOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
