import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';
import { 
  Paintbrush, 
  Layers, 
  Compass, 
  Trophy, 
  Car, 
  Building2, 
  Wrench, 
  ArrowRight, 
  MessageSquare, 
  CheckCircle2, 
  Sparkles,
  Info,
  X
} from 'lucide-react';
import { openWhatsApp, getServiceWhatsAppMessage, G8_PHONE_DISPLAY } from '../utils/whatsapp';

export const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (name: string) => {
    switch (name) {
      case 'Paintbrush': return Paintbrush;
      case 'Layers': return Layers;
      case 'Compass': return Compass;
      case 'Trophy': return Trophy;
      case 'Car': return Car;
      case 'Building2': return Building2;
      case 'Wrench': return Wrench;
      default: return Sparkles;
    }
  };

  return (
    <section id="servicos" className="py-24 bg-[#07080B] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-[#E30613]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-[#E30613]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E30613]/10 border border-[#E30613]/30 text-[#E30613] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Engenharia de Pisos & Revestimentos
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display">
            Nossas Soluções em <span className="text-[#E30613]">Epóxi de Alta Performance</span>
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            Da preparação da base ao acabamento espelhado final. Nivelamento perfeito, superfície lisa e resistente com formulações 100% sólidas.
          </p>
        </div>

        {/* 3D-styled interactive Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES_DATA.map((service, index) => {
            const Icon = getIcon(service.iconName);
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative bg-[#0F1117] border border-white/10 rounded-2xl overflow-hidden hover:border-[#E30613]/50 transition-all duration-300 flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.6)] hover:shadow-[0_15px_40px_rgba(227,6,19,0.2)]"
              >
                {/* Image Banner with gloss sheen */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1117] via-[#0F1117]/40 to-transparent" />

                  {/* Category tag */}
                  <div className="absolute top-3.5 left-3.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] uppercase font-bold tracking-wider text-slate-300">
                    {service.category}
                  </div>

                  {/* Icon badge */}
                  <div className="absolute bottom-3 right-3.5 w-11 h-11 rounded-xl bg-[#E30613] text-white flex items-center justify-center shadow-[0_0_15px_rgba(227,6,19,0.6)] transform group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#FF333F] transition-colors font-display">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {service.shortDesc}
                    </p>

                    {/* Features list */}
                    <div className="mt-4 space-y-1.5 pt-3 border-t border-white/5">
                      {service.features.slice(0, 2).map((feat, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E30613] shrink-0" />
                          <span className="truncate">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2">
                    <button
                      onClick={() => setSelectedService(service)}
                      className="flex-1 text-xs font-bold uppercase tracking-wider py-2.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Info className="w-3.5 h-3.5 text-slate-400" />
                      <span>Detalhes</span>
                    </button>

                    <button
                      onClick={() => openWhatsApp(getServiceWhatsAppMessage(service.title))}
                      className="flex-1 text-xs font-bold uppercase tracking-wider py-2.5 px-3 rounded-lg bg-[#E30613] hover:bg-[#FF1E27] text-white shadow-[0_0_15px_rgba(227,6,19,0.4)] hover:shadow-[0_0_20px_rgba(227,6,19,0.7)] transition-all flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-current" />
                      <span>Orçamento</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Service Technical Sheet Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#0F1117] border border-white/15 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-black/60 rounded-full z-10"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Image Header */}
              <div className="relative h-60 w-full">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1117] via-transparent to-black/50" />
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#E30613] bg-black/60 px-2.5 py-1 rounded-md border border-[#E30613]/40 inline-block mb-2">
                    {selectedService.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Modal Content Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">
                    Descrição Técnica
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {selectedService.fullDesc}
                  </p>
                </div>

                {/* Technical Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                      Espessura Típica
                    </span>
                    <span className="text-white font-bold">{selectedService.thickness}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase font-semibold">
                      Durabilidade Média
                    </span>
                    <span className="text-white font-bold">{selectedService.durability}</span>
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2.5">
                    Principais Vantagens
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {selectedService.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#E30613] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended For */}
                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2.5">
                    Aplicações Recomendadas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedService.recommendedFor.map((rec, i) => (
                      <span
                        key={i}
                        className="bg-white/5 border border-white/10 px-3 py-1 rounded-lg text-xs text-slate-300"
                      >
                        {rec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal CTA */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => openWhatsApp(getServiceWhatsAppMessage(selectedService.title))}
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold uppercase text-xs sm:text-sm tracking-wider text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] shadow-[0_0_25px_rgba(227,6,19,0.5)] hover:shadow-[0_0_35px_rgba(227,6,19,0.8)] transition-all"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Solicitar Orçamento no WhatsApp</span>
                  </button>
                  <button
                    onClick={() => setSelectedService(null)}
                    className="py-3 px-5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-white/5"
                  >
                    Fechar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
