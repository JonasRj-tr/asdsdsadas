import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  CheckCheck,
  ChevronRight
} from 'lucide-react';
import { 
  G8_PHONE_DISPLAY, 
  openWhatsApp, 
  getHeroWhatsAppMessage, 
  createWhatsAppLink 
} from '../utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPrompted, setHasPrompted] = useState(false);

  // Auto prompt a small notification after 7 seconds if not opened
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasPrompted(true);
    }, 7000);
    return () => clearTimeout(timer);
  }, []);

  const quickPrompts = [
    { label: 'Solicitar Orçamento com Metragem', text: 'Olá! Gostaria de um orçamento para revestimento em epóxi na minha empresa.' },
    { label: 'Agendar Visita Técnica Presencial', text: 'Olá! Gostaria de agendar uma visita técnica da G8 Pisos para inspecionar meu substrato.' },
    { label: 'Pintura de Quadra Poliesportiva', text: 'Olá! Tenho interesse na pintura técnica de quadras poliesportivas.' },
    { label: 'Epóxi Autonivelante Espelhado', text: 'Olá! Gostaria de saber mais sobre o sistema de Epóxi Autonivelante de alto brilho.' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Quick Prompt Balloon before opening full chat */}
      <AnimatePresence>
        {hasPrompted && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="mb-3 bg-[#0F1117]/95 border border-[#E30613]/50 text-white p-3.5 rounded-2xl shadow-2xl backdrop-blur-md max-w-xs cursor-pointer relative"
            onClick={() => setIsOpen(true)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setHasPrompted(false);
              }}
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center text-[10px]"
            >
              ✕
            </button>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-200">
                Engenharia G8 Pisos
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-snug">
              Olá! Precisa de um orçamento rápido para o seu piso? Clique aqui para falar direto no WhatsApp.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Interactive WhatsApp Dialog */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.92 }}
            className="mb-4 w-80 sm:w-96 bg-[#0F1117] border border-white/20 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#99000A] via-[#E30613] to-[#FF2A36] p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-black/40 border border-white/20 flex items-center justify-center font-black font-display text-sm text-white">
                    G8
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#E30613]"></span>
                </div>
                <div>
                  <h4 className="text-sm font-extrabold leading-tight">
                    G8 Pisos Industriais
                  </h4>
                  <span className="text-[10px] text-white/80 font-medium">
                    Atendimento Técnico Online
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-white/80 hover:text-white rounded-full hover:bg-black/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 space-y-3 bg-[#090A0E] text-xs">
              {/* Bot Message */}
              <div className="bg-[#181A22] border border-white/10 p-3.5 rounded-2xl rounded-tl-sm text-slate-200 space-y-1.5">
                <p className="font-medium">
                  Olá! Seja bem-vindo à central de atendimento da <strong>G8 Pisos Industriais</strong>.
                </p>
                <p className="text-slate-400 text-[11px]">
                  Como podemos ajudar com o revestimento, demarcação ou restauração do seu piso hoje?
                </p>
                <div className="flex items-center justify-end gap-1 text-[9px] text-slate-500 font-mono">
                  <span>Agora</span>
                  <CheckCheck className="w-3 h-3 text-emerald-400" />
                </div>
              </div>

              {/* Quick Choice Chips */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block px-1">
                  Selecione uma opção rápida:
                </span>
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setIsOpen(false);
                      openWhatsApp(p.text);
                    }}
                    className="w-full text-left p-2.5 rounded-xl bg-white/5 hover:bg-[#E30613]/20 border border-white/5 hover:border-[#E30613]/40 text-slate-300 hover:text-white transition-all flex items-center justify-between text-xs group"
                  >
                    <span className="truncate">{p.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#E30613] shrink-0" />
                  </button>
                ))}
              </div>
            </div>

            {/* Footer Input Trigger */}
            <div className="p-3 bg-[#0F1117] border-t border-white/10">
              <button
                onClick={() => {
                  setIsOpen(false);
                  openWhatsApp(getHeroWhatsAppMessage());
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#E30613] hover:bg-[#FF1E27] text-white text-xs font-bold uppercase tracking-wider shadow-lg transition-all"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Conversar no WhatsApp ({G8_PHONE_DISPLAY})</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Main Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="relative group p-4 rounded-full bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] text-white shadow-[0_0_25px_rgba(227,6,19,0.7)] hover:shadow-[0_0_35px_rgba(227,6,19,1)] flex items-center justify-center cursor-pointer focus:outline-none"
        aria-label="Abrir WhatsApp"
      >
        {/* Pulsing Outer Rings */}
        <span className="absolute inset-0 rounded-full bg-[#E30613] animate-ping opacity-30 pointer-events-none"></span>

        {/* Notification badge */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 text-black font-extrabold text-[10px] rounded-full flex items-center justify-center border-2 border-[#07080B] shadow-md">
            1
          </span>
        )}

        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageSquare className="w-6 h-6 fill-current" />
        )}
      </motion.button>
    </div>
  );
};
