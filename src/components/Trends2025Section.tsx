import React from 'react';
import { motion } from 'motion/react';
import { TRENDS_2025_2026 } from '../data/mockData';
import { 
  Zap, 
  Leaf, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  Eye, 
  ArrowUpRight, 
  MessageSquare,
  Flame,
  CheckCircle2
} from 'lucide-react';
import { openWhatsApp, G8_PHONE_DISPLAY } from '../utils/whatsapp';

export const Trends2025Section: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Zap': return Zap;
      case 'Leaf': return Leaf;
      case 'Sparkles': return Sparkles;
      case 'ShieldCheck': return ShieldCheck;
      case 'Cpu': return Cpu;
      case 'Eye': return Eye;
      default: return Sparkles;
    }
  };

  return (
    <section id="tendencias" className="py-24 bg-[#07080B] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#E30613]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E30613]/10 border border-[#E30613]/30 text-[#E30613] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Vanguarda da Engenharia de Polímeros
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display">
            Tendências & Inovação <span className="text-[#E30613]">2025 / 2026</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            A G8 traz para sua empresa as tecnologias mais avançadas do mercado global: formulações sustentáveis, cura recorde e bioproteção ativa.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TRENDS_2025_2026.map((trend, index) => {
            const Icon = getIcon(trend.icon);
            return (
              <motion.div
                key={trend.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative bg-[#0F1117] border border-white/10 hover:border-[#E30613]/50 p-6 sm:p-7 rounded-3xl transition-all duration-300 flex flex-col justify-between shadow-xl hover:shadow-[0_15px_40px_rgba(227,6,19,0.2)]"
              >
                <div>
                  {/* Top Bar with Tag and Icon */}
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#E30613] bg-[#E30613]/10 border border-[#E30613]/30 px-2.5 py-1 rounded-md">
                      {trend.tag}
                    </span>

                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 group-hover:bg-[#E30613] text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5 text-[#E30613] group-hover:text-white transition-colors" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-[#FF333F] transition-colors font-display">
                    {trend.title}
                  </h3>

                  <p className="mt-2 text-xs font-semibold text-slate-300">
                    {trend.subtitle}
                  </p>

                  <p className="mt-3 text-xs text-slate-400 leading-relaxed">
                    {trend.description}
                  </p>
                </div>

                {/* Bottom Benefit Callout & WhatsApp Trigger */}
                <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#E30613] shrink-0" />
                    <span>{trend.benefit}</span>
                  </div>

                  <button
                    onClick={() => openWhatsApp(`Olá! Gostaria de entender mais sobre a tecnologia de *${trend.title}* aplicada para meu espaço.`)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-white/5 hover:bg-[#E30613] text-xs font-bold text-slate-300 hover:text-white transition-all group-hover:border group-hover:border-white/10"
                  >
                    <span>Consultar Aplicação</span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
