import React from 'react';
import { motion } from 'motion/react';
import { WORK_PROCESS_STEPS } from '../data/mockData';
import { 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  MessageSquare,
  Shield,
  Layers,
  Wrench,
  Clock,
  Award
} from 'lucide-react';
import { openWhatsApp, G8_PHONE_DISPLAY } from '../utils/whatsapp';

export const ProcessTimeline: React.FC = () => {
  return (
    <section className="py-24 bg-[#090A0E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E30613]/10 border border-[#E30613]/30 text-[#E30613] text-xs font-bold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            Método Construtivo Rigoroso
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display">
            Como Transformamos Seu Piso em <span className="text-[#E30613]">5 Etapas</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            Nossa metodologia de engenharia garante que cada etapa química e mecânica atinja adesão molecular absoluta e durabilidade incomparável.
          </p>
        </div>

        {/* Timeline Steps */}
        <div className="relative">
          {/* Central Line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#E30613]/40 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {WORK_PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#0F1117] border border-white/10 hover:border-[#E30613]/50 p-6 rounded-2xl flex flex-col justify-between relative group shadow-lg"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-black font-mono text-[#E30613] group-hover:scale-110 transition-transform">
                      {step.step}
                    </span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#E30613]/40 group-hover:bg-[#E30613] transition-colors" />
                  </div>

                  <h3 className="text-base font-bold text-white font-display mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 text-[11px] text-slate-500 font-medium italic">
                  {step.detail}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Inspection Box */}
        <div className="mt-14 bg-gradient-to-r from-[#14161F] via-[#0F1117] to-[#14161F] border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#E30613]/20 border border-[#E30613]/40 flex items-center justify-center shrink-0">
              <Wrench className="w-6 h-6 text-[#E30613]" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">
                Precisa de uma Visita Técnica para Diagnóstico In Loco?
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Nossos engenheiros vão até sua empresa avaliar a base, medir a umidade e elaborar a especificação ideal.
              </p>
            </div>
          </div>

          <button
            onClick={() => openWhatsApp('Olá! Gostaria de agendar uma visita técnica da G8 Pisos Industriais para avaliação in loco do meu piso.')}
            className="shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#E30613] hover:bg-[#FF1E27] shadow-[0_0_20px_rgba(227,6,19,0.4)] transition-all"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Agendar Visita Técnica</span>
          </button>
        </div>
      </div>
    </section>
  );
};
