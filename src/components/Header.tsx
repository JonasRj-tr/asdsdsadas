import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { G8Logo3D } from './G8Logo3D';
import { 
  Menu, 
  X, 
  Phone, 
  MessageSquare, 
  ChevronRight, 
  Sparkles,
  SlidersHorizontal,
  Instagram
} from 'lucide-react';
import { 
  G8_PHONE_DISPLAY, 
  G8_INSTAGRAM, 
  G8_INSTAGRAM_URL, 
  openWhatsApp, 
  getHeroWhatsAppMessage 
} from '../utils/whatsapp';

interface HeaderProps {
  onOpenSimulator: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSimulator }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Início', href: '#hero' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Transformações', href: '#transformacoes' },
    { label: 'Portfólio', href: '#portfolio' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Tendências 2025/26', href: '#tendencias' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07080B]/90 backdrop-blur-md border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo 3D */}
          <a href="#hero" className="flex items-center group focus:outline-none">
            <G8Logo3D size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-xs xl:text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 rounded-md hover:bg-white/5 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#E30613] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Instagram Quick Link */}
            <a
              href={G8_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              title={`Instagram: ${G8_INSTAGRAM}`}
            >
              <Instagram className="w-4 h-4 text-slate-300 hover:text-[#E30613] transition-colors" />
            </a>

            {/* Simulador Button */}
            <button
              onClick={onOpenSimulator}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-lg transition-all"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#E30613]" />
              <span>Simulador</span>
            </button>

            {/* Main WhatsApp CTA */}
            <button
              onClick={() => openWhatsApp(getHeroWhatsAppMessage())}
              className="relative group overflow-hidden flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] rounded-lg shadow-[0_0_20px_rgba(227,6,19,0.4)] hover:shadow-[0_0_30px_rgba(227,6,19,0.7)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Orçamento WhatsApp</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => openWhatsApp(getHeroWhatsAppMessage())}
              className="p-2 bg-[#E30613] text-white rounded-lg shadow-md"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-300 hover:text-white bg-white/5 border border-white/10"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#07080B]/98 border-b border-white/10 px-6 py-6 shadow-2xl backdrop-blur-xl overflow-hidden"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between text-base font-semibold text-slate-200 hover:text-[#E30613] py-2 border-b border-white/5"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </a>
              ))}

              <div className="pt-4 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenSimulator();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 text-sm font-bold text-white bg-white/10 border border-white/20 rounded-xl"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#E30613]" />
                  <span>Simular Revestimento e Área</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openWhatsApp(getHeroWhatsAppMessage());
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] rounded-xl shadow-[0_0_20px_rgba(227,6,19,0.5)]"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Falar no WhatsApp: {G8_PHONE_DISPLAY}</span>
                </button>

                <div className="text-center pt-2">
                  <a
                    href={G8_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#E30613]" />
                    <span>Siga no Instagram {G8_INSTAGRAM}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
