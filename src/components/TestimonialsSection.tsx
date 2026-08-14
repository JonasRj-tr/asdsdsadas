import React from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS_DATA } from '../data/mockData';
import { 
  Star, 
  Quote, 
  Building2, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles,
  Ruler
} from 'lucide-react';
import { openWhatsApp, G8_PHONE_DISPLAY } from '../utils/whatsapp';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#07080B] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E30613]/10 border border-[#E30613]/30 text-[#E30613] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Cases & Confiança
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display">
            A Opinião de Quem Confia na <span className="text-[#E30613]">G8 Pisos</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            Grandes indústrias, clínicas de alto padrão e centros de distribuição aprovam a durabilidade e o compromisso da nossa engenharia.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#0F1117] border border-white/10 hover:border-[#E30613]/40 p-6 sm:p-8 rounded-3xl flex flex-col justify-between shadow-xl relative group transition-all"
            >
              <div>
                {/* Rating & Area Tag */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <span className="text-[10px] font-mono font-bold text-slate-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
                    {item.areaM2.toLocaleString('pt-BR')} m² executados
                  </span>
                </div>

                <Quote className="w-8 h-8 text-[#E30613]/30 mb-3" />

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Author & Segment */}
              <div className="mt-6 pt-5 border-t border-white/10 flex items-center gap-3.5">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-11 h-11 rounded-full object-cover border border-[#E30613]/40"
                />
                <div>
                  <h4 className="text-sm font-bold text-white leading-snug">
                    {item.author}
                  </h4>
                  <p className="text-[11px] text-[#E30613] font-medium">
                    {item.role}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate max-w-[200px]">
                    {item.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
