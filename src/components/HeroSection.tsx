import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  ChevronRight, 
  ShieldCheck, 
  Layers, 
  Sparkles, 
  Clock, 
  Award,
  Flame,
  CheckCircle2,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';
import { openWhatsApp, getHeroWhatsAppMessage, G8_PHONE_DISPLAY } from '../utils/whatsapp';

interface HeroSectionProps {
  onOpenSimulator: () => void;
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1920&auto=format&fit=crop',
    tag: 'INDÚSTRIAS & LOGÍSTICA',
    title: 'Pisos Industriais de Alta Performance',
    subtitle: 'Epóxi autonivelante, multicamadas e demarcações técnicas para tráfego pesado ininterrupto.',
  },
  {
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1920&auto=format&fit=crop',
    tag: 'GARAGENS & ESTACIONAMENTOS',
    title: 'Acabamentos Que Impressionam',
    subtitle: 'Pisos vitrificados sem pó, imunes a manchas de óleo, combustíveis e ruído de pneus.',
  },
  {
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1920&auto=format&fit=crop',
    tag: 'QUADRAS POLIESPORTIVAS',
    title: 'Precisão Milimétrica & Grip Perfeito',
    subtitle: 'Sistemas esportivos com amortecimento biomecânico e demarcações oficiais de alta durabilidade.',
  },
  {
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=1920&auto=format&fit=crop',
    tag: 'CLÍNICAS & AMBIENTES ASSÉPTICOS',
    title: 'A Força do Epóxi. A Precisão da G8.',
    subtitle: 'Revestimentos monolíticos 100% contínuos e bactericidas certificados para saúde e tecnologia.',
  }
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSimulator }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-[#07080B]">
      {/* Background Slides with Parallax & Dark Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 0.38, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${HERO_SLIDES[currentSlide].image})` }}
          />
        </AnimatePresence>

        {/* Multi-Layer Gradients for Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080B] via-[#07080B]/60 to-transparent" />
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#E30613]/15 rounded-full blur-3xl pointer-events-none" />

        {/* High-Tech Grid Flooring Overlay */}
        <div 
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.08) 1px, transparent 1px),
                              linear-gradient(to bottom, rgba(255, 255, 255, 0.08) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            transform: 'perspective(600px) rotateX(45deg) translateY(20%)',
            transformOrigin: 'bottom center',
          }}
        />

        {/* Laser Sweep line */}
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E30613] to-transparent animate-laser pointer-events-none opacity-60" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-auto w-full">
        <div className="max-w-3xl">
          {/* Live High-Tech Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E30613] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E30613]"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-300">
              {HERO_SLIDES[currentSlide].tag}
            </span>
            <span className="text-xs text-slate-500 font-mono">|</span>
            <span className="text-xs text-[#E30613] font-semibold flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              100% Sólidos
            </span>
          </motion.div>

          {/* Impactful Main Headline */}
          <motion.h1
            key={`title-${currentSlide}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black text-white tracking-tight leading-[1.06] font-display"
          >
            Pisos que <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">resistem.</span>
            <br />
            Acabamentos que <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2A36] via-[#E30613] to-[#B3000A] underline decoration-[#E30613]/40 decoration-wavy">impressionam.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            key={`sub-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl"
          >
            {HERO_SLIDES[currentSlide].subtitle}
          </motion.p>

          {/* Key Bullet Points */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 flex flex-wrap gap-4 text-xs sm:text-sm text-slate-300"
          >
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-[#E30613]" />
              <span>Alta Resistência Química e Mecânica</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-[#E30613]" />
              <span>Cura Rápida & Zero Poeira</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
              <CheckCircle2 className="w-4 h-4 text-[#E30613]" />
              <span>Atendimento em Todo o Brasil</span>
            </div>
          </motion.div>

          {/* Big Action CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            {/* WhatsApp Pulse CTA */}
            <button
              onClick={() => openWhatsApp(getHeroWhatsAppMessage())}
              className="relative group overflow-hidden flex items-center justify-center gap-3 px-8 py-4 text-sm sm:text-base font-extrabold uppercase tracking-wider text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] rounded-xl shadow-[0_0_35px_rgba(227,6,19,0.55)] hover:shadow-[0_0_50px_rgba(227,6,19,0.85)] transition-all duration-300 transform hover:-translate-y-1"
            >
              {/* Sheen reflection sweep */}
              <span className="absolute inset-0 w-full h-full bg-white/25 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
              <MessageSquare className="w-5 h-5 fill-current" />
              <span>Solicitar Orçamento no WhatsApp</span>
            </button>

            {/* Floor Simulator Button */}
            <button
              onClick={onOpenSimulator}
              className="flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-bold uppercase tracking-wider text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/30 rounded-xl backdrop-blur-md transition-all duration-200"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#E30613]" />
              <span>Simular Meu Piso</span>
            </button>

            {/* View Portfolio link */}
            <a
              href="#portfolio"
              className="flex items-center justify-center gap-2 px-5 py-4 text-sm font-semibold text-slate-400 hover:text-white transition-colors"
            >
              <span>Ver Portfólio</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Slide Indicators & Performance Metrics Ticker Footer */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 lg:gap-6 pt-6 border-t border-white/10">
          <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl backdrop-blur-sm">
            <div className="text-2xl lg:text-3xl font-black text-white font-display flex items-baseline gap-1">
              +150.000 <span className="text-[#E30613] text-lg font-bold">m²</span>
            </div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">
              Revestidos com excelência técnica
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl backdrop-blur-sm">
            <div className="text-2xl lg:text-3xl font-black text-white font-display flex items-baseline gap-1">
              100% <span className="text-[#E30613] text-lg font-bold">Sólidos</span>
            </div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">
              Resinas puras de alta densidade
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl backdrop-blur-sm">
            <div className="text-2xl lg:text-3xl font-black text-white font-display flex items-baseline gap-1">
              24 <span className="text-[#E30613] text-lg font-bold">Horas</span>
            </div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">
              Opção de cura rápida para indústrias
            </div>
          </div>

          <div className="bg-white/5 border border-white/5 p-3.5 rounded-xl backdrop-blur-sm">
            <div className="text-2xl lg:text-3xl font-black text-white font-display flex items-baseline gap-1">
              5 <span className="text-[#E30613] text-lg font-bold">Anos</span>
            </div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">
              Garantia técnica estrutural G8
            </div>
          </div>
        </div>

        {/* Carousel Dots & Scroll hint */}
        <div className="flex items-center justify-between pt-6">
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 transition-all duration-300 rounded-full ${
                  currentSlide === idx ? 'w-8 bg-[#E30613]' : 'w-2 bg-slate-700 hover:bg-slate-500'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <a
            href="#servicos"
            className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-widest font-mono"
          >
            <span>Rolar para explorar</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#E30613] animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
