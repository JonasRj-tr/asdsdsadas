import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/mockData';
import { PortfolioItem } from '../types';
import { 
  Instagram, 
  Sparkles, 
  Maximize2, 
  MapPin, 
  Ruler, 
  CheckCircle2, 
  MessageSquare, 
  X,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { openWhatsApp, getPortfolioWhatsAppMessage, G8_INSTAGRAM, G8_INSTAGRAM_URL } from '../utils/whatsapp';

type FilterType = 'todos' | 'industrial' | 'quadras' | 'estacionamentos' | 'comercial' | 'antes_depois';

export const PortfolioGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('todos');
  const [activeLightboxItem, setActiveLightboxItem] = useState<PortfolioItem | null>(null);

  const filteredItems = activeFilter === 'todos'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter((item) => item.category === activeFilter);

  const filters: { id: FilterType; label: string }[] = [
    { id: 'todos', label: 'Todos os Projetos' },
    { id: 'industrial', label: 'Industrial & Galpões' },
    { id: 'quadras', label: 'Quadras Poliesportivas' },
    { id: 'estacionamentos', label: 'Estacionamentos' },
    { id: 'comercial', label: 'Comercial & Clínicas' },
    { id: 'antes_depois', label: 'Antes & Depois' },
  ];

  return (
    <section id="portfolio" className="py-24 bg-[#07080B] relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-[#E30613]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E30613]/10 border border-[#E30613]/30 text-[#E30613] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Galeria Cinematográfica
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display">
              Obras Executadas pela <span className="text-[#E30613]">G8 Pisos</span>
            </h2>
            <p className="mt-2 text-slate-400 text-sm sm:text-base max-w-2xl">
              Confira os pisos executados com nossa assinatura técnica. Cada metro quadrado reflete precisão, nivelamento a laser e resistência absoluta.
            </p>
          </div>

          {/* Instagram Link Header */}
          <a
            href={G8_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white hover:border-[#E30613]/50 transition-all self-start md:self-auto"
          >
            <Instagram className="w-4 h-4 text-[#E30613]" />
            <span>Ver feed diário no Instagram {G8_INSTAGRAM}</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
          </a>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2">
          {filters.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeFilter === tab.id
                  ? 'bg-[#E30613] text-white shadow-[0_0_15px_rgba(227,6,19,0.4)]'
                  : 'bg-white/5 border border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid Portfolio Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-[#0F1117] border border-white/10 rounded-2xl overflow-hidden hover:border-[#E30613]/60 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                {/* Image Container */}
                <div 
                  className="relative h-64 overflow-hidden cursor-pointer"
                  onClick={() => setActiveLightboxItem(project)}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 filter brightness-90 group-hover:brightness-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1117] via-transparent to-black/30" />

                  {/* Badges on top of image */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] uppercase font-bold text-slate-300 border border-white/10">
                      {project.clientType}
                    </span>
                  </div>

                  {/* Area Badge */}
                  <div className="absolute top-3.5 right-3.5 bg-[#E30613] text-white text-[11px] font-mono font-black px-2.5 py-1 rounded-md shadow-md flex items-center gap-1">
                    <Ruler className="w-3 h-3" />
                    <span>{project.areaM2.toLocaleString('pt-BR')} m²</span>
                  </div>

                  {/* Zoom Hover Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                    <div className="w-12 h-12 rounded-full bg-[#E30613] text-white flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 mb-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-[#E30613]" />
                      <span>{project.location}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white font-display group-hover:text-[#FF333F] transition-colors leading-snug">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="mt-3 text-[11px] font-semibold text-[#E30613] bg-[#E30613]/10 border border-[#E30613]/20 px-2.5 py-1.5 rounded-lg">
                      {project.systemUsed}
                    </div>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                    <button
                      onClick={() => setActiveLightboxItem(project)}
                      className="text-xs font-semibold text-slate-300 hover:text-white flex items-center gap-1"
                    >
                      <span>Ver Obra</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => openWhatsApp(getPortfolioWhatsAppMessage(project.title, project.systemUsed))}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E30613] hover:bg-[#FF1E27] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-current" />
                      <span>Quero Igual</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#0F1117] border border-white/15 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLightboxItem(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-black/70 rounded-full z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Lightbox Image Preview */}
              <div className="relative h-[320px] sm:h-[420px] w-full">
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1117] via-transparent to-black/40" />

                <div className="absolute bottom-4 left-6 right-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-[#E30613] text-white text-[11px] font-bold uppercase px-3 py-1 rounded-md">
                      {activeLightboxItem.clientType}
                    </span>
                    <span className="bg-black/60 backdrop-blur-md text-slate-300 text-xs font-mono px-3 py-1 rounded-md border border-white/10">
                      {activeLightboxItem.areaM2.toLocaleString('pt-BR')} m²
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                    {activeLightboxItem.title}
                  </h3>
                </div>
              </div>

              {/* Lightbox Details */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 tracking-wider block">
                      Localização
                    </span>
                    <span className="text-white font-semibold text-sm flex items-center gap-1.5 mt-0.5">
                      <MapPin className="w-4 h-4 text-[#E30613]" />
                      {activeLightboxItem.location}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-400 tracking-wider block">
                      Sistema Técnico Aplicado
                    </span>
                    <span className="text-white font-semibold text-sm mt-0.5 block">
                      {activeLightboxItem.systemUsed}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">
                    Relatório da Obra
                  </h4>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {activeLightboxItem.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2.5">
                    Destaques de Engenharia
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {activeLightboxItem.highlights.map((hl, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-200 bg-white/5 p-2.5 rounded-xl border border-white/5">
                        <CheckCircle2 className="w-4 h-4 text-[#E30613] shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lightbox CTAs */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => openWhatsApp(getPortfolioWhatsAppMessage(activeLightboxItem.title, activeLightboxItem.systemUsed))}
                    className="flex-1 flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl font-bold uppercase text-xs sm:text-sm tracking-wider text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] shadow-[0_0_30px_rgba(227,6,19,0.5)] hover:shadow-[0_0_40px_rgba(227,6,19,0.8)] transition-all"
                  >
                    <MessageSquare className="w-4 h-4 fill-current" />
                    <span>Quero um Piso Assim (Falar no WhatsApp)</span>
                  </button>

                  <a
                    href={G8_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-white/5 border border-white/10"
                  >
                    <Instagram className="w-4 h-4 text-[#E30613]" />
                    <span>Ver no Instagram</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
