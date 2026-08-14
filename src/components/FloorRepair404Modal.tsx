import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wrench, MessageSquare, Sparkles, X, AlertTriangle } from 'lucide-react';
import { openWhatsApp, G8_PHONE_DISPLAY } from '../utils/whatsapp';

interface FloorRepair404ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FloorRepair404Modal: React.FC<FloorRepair404ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-[#0F1117] border border-[#E30613]/40 rounded-3xl max-w-lg w-full p-6 sm:p-8 text-center relative shadow-[0_20px_50px_rgba(227,6,19,0.2)]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-white/5 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Cracked floor graphic representation */}
          <div className="w-20 h-20 mx-auto rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-[#E30613] relative">
            <AlertTriangle className="w-10 h-10 animate-bounce" />
            <div className="absolute inset-0 border-2 border-dashed border-[#E30613]/50 rounded-2xl animate-spin-slow pointer-events-none" />
          </div>

          <span className="text-[11px] font-mono font-bold uppercase text-[#E30613] tracking-widest bg-[#E30613]/10 px-3 py-1 rounded-md border border-[#E30613]/30 inline-block mb-3">
            Diagnóstico de Substrato
          </span>

          <h3 className="text-2xl font-black text-white font-display">
            Piso Rachado ou com Trincas?
          </h3>

          <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
            Ops... Substrato danificado, esfarelando ou com óleo impregnado? A <strong>G8 Pisos Industriais</strong> recupera qualquer piso condenado em tempo recorde com argamassa epóxi de cura rápida.
          </p>

          {/* WhatsApp Trigger */}
          <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => {
                onClose();
                openWhatsApp('Olá! Meu piso está danificado/com trincas e preciso de um diagnóstico de recuperação com a G8 Pisos.');
              }}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold uppercase text-xs tracking-wider text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] shadow-lg transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Consertar Meu Piso no WhatsApp</span>
            </button>

            <button
              onClick={onClose}
              className="py-3 px-5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-white/5"
            >
              Fechar
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
