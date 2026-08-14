import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare, 
  ArrowRight, 
  ShieldCheck, 
  Layers,
  Flame,
  ChevronRight,
  TrendingUp,
  Ruler
} from 'lucide-react';
import { openWhatsApp, G8_PHONE_DISPLAY } from '../utils/whatsapp';

interface TransformationCase {
  id: string;
  category: string;
  title: string;
  location: string;
  areaM2: number;
  system: string;
  before: {
    label: string;
    image: string;
    issues: string[];
  };
  after: {
    label: string;
    image: string;
    results: string[];
  };
  benefitHighlight: string;
}

const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'galpao-logistica',
    category: 'Logística & Indústria',
    title: 'Galpão Industrial & Centro de Armazenagem',
    location: 'Barueri / Alphaville - SP',
    areaM2: 12400,
    system: 'Epóxi 100% Sólidos + Demarcação NBR',
    before: {
      label: 'Substrato Inicial (Degradado)',
      image: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=800&auto=format&fit=crop',
      issues: ['Concreto poroso soltando pó', 'Trincas e contaminação por óleo', 'Sem demarcação de segurança']
    },
    after: {
      label: 'Padrão G8 (Entregue)',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop',
      results: ['Piso vitrificado sem poeira', 'Resistência a empilhadeiras pesadas', 'Faixas de pedestres e paletes NBR']
    },
    benefitHighlight: '+35% luminosidade natural e zero pó residual'
  },
  {
    id: 'estacionamento-predial',
    category: 'Garagens & Estacionamentos',
    title: 'Estacionamento Subterrâneo & Edifício Garagem',
    location: 'Campinas - SP',
    areaM2: 8900,
    system: 'Epóxi Autonivelante Espelhado',
    before: {
      label: 'Substrato Inicial (Antigo)',
      image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=800&auto=format&fit=crop',
      issues: ['Manchas escuras de óleo e graxa', 'Pneus cantando em manobras', 'Ambiente escuro e desvalorizado']
    },
    after: {
      label: 'Padrão G8 (Entregue)',
      image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=800&auto=format&fit=crop',
      results: ['Acabamento espelhado anti-manchas', 'Amortecimento acústico de pneus', 'Vagas demarcadas com sinalização NBR']
    },
    benefitHighlight: 'Elimina o ruído de frenagem e valoriza o empreendimento'
  },
  {
    id: 'quadra-poliesportiva',
    category: 'Esportivo & Condomínios',
    title: 'Complexo Esportivo & Quadra Poliesportiva',
    location: 'São Paulo - SP',
    areaM2: 3200,
    system: 'Sistema Poliuretano Flex Esportivo',
    before: {
      label: 'Substrato Inicial (Desgastado)',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop',
      issues: ['Piso de cimento áspero abrasivo', 'Pintura antiga descascando', 'Falta de tração com risco de queda']
    },
    after: {
      label: 'Padrão G8 (Entregue)',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop',
      results: ['Grip antiderrapante oficial', 'Amortecimento biomecânico', 'Cores vivas com proteção anti-UV']
    },
    benefitHighlight: 'Aderência perfeita para tênis, futsal e basquete'
  }
];

export const TransformationsShowcase: React.FC = () => {
  const [selectedCaseId, setSelectedCaseId] = useState<string>(TRANSFORMATION_CASES[0].id);

  const activeCase = TRANSFORMATION_CASES.find(c => c.id === selectedCaseId) || TRANSFORMATION_CASES[0];

  return (
    <section id="transformacoes" className="py-24 bg-[#090A0E] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#E30613]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E30613]/10 border border-[#E30613]/30 text-[#E30613] text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Resultados Comprovados
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display">
            Transformações Reais & <span className="text-[#E30613]">Padrão G8</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            Veja a evolução prática de substratos degradados para pisos industriais monolíticos de altíssima resistência mecânica e acabamento vitrificado.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {TRANSFORMATION_CASES.map((item) => {
            const isSelected = item.id === selectedCaseId;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedCaseId(item.id)}
                className={`px-5 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#E30613] text-white shadow-[0_0_25px_rgba(227,6,19,0.5)]'
                    : 'bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Side-by-Side Transformation Card */}
        <div className="bg-[#0F1117] border border-white/15 rounded-3xl overflow-hidden shadow-2xl p-6 sm:p-10">
          {/* Header Info Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#E30613] font-bold bg-[#E30613]/10 px-2.5 py-0.5 rounded border border-[#E30613]/30">
                  {activeCase.category}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {activeCase.location}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                {activeCase.title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-right">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Área Executada</span>
                <span className="text-sm font-black text-white font-mono">{activeCase.areaM2.toLocaleString('pt-BR')} m²</span>
              </div>
              <div className="bg-[#E30613]/10 border border-[#E30613]/30 px-4 py-2 rounded-xl">
                <span className="text-[10px] text-[#E30613] uppercase font-bold block">Sistema G8</span>
                <span className="text-xs font-bold text-white truncate max-w-[200px] block">{activeCase.system}</span>
              </div>
            </div>
          </div>

          {/* 2-Column Visual Side-by-Side: Before vs After */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Column 1: Substrato Inicial (Antes) */}
            <div className="bg-[#08090D] border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={activeCase.before.image}
                    alt={activeCase.before.label}
                    className="w-full h-full object-cover filter grayscale-[40%] contrast-115"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-black/50" />
                  <div className="absolute top-3.5 left-3.5 bg-black/80 backdrop-blur-md px-3 py-1 rounded-lg border border-white/20 text-xs font-bold text-slate-300 flex items-center gap-1.5">
                    <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                    <span>{activeCase.before.label}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-3">
                    Principais Problemas Iniciais:
                  </h4>
                  <ul className="space-y-2">
                    {activeCase.before.issues.map((issue, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="bg-amber-500/10 border border-amber-500/20 p-3 rounded-xl text-[11px] text-amber-400 font-medium">
                  Risco: Degradação progressiva, contaminação do solo e interrupções na operação.
                </div>
              </div>
            </div>

            {/* Column 2: Padrão G8 (Depois) */}
            <div className="bg-[#08090D] border border-[#E30613]/50 rounded-2xl overflow-hidden flex flex-col justify-between shadow-[0_0_30px_rgba(227,6,19,0.15)] relative">
              <div className="absolute -top-3 right-6 bg-[#E30613] text-white text-[10px] font-black uppercase tracking-widest px-3 py-0.5 rounded-full shadow-md z-20">
                Entregue com Garantia G8
              </div>

              <div>
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={activeCase.after.image}
                    alt={activeCase.after.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-black/40" />
                  <div className="absolute top-3.5 left-3.5 bg-[#E30613] text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{activeCase.after.label}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h4 className="text-xs uppercase font-bold text-[#E30613] tracking-wider mb-3">
                    Resultados Obtidos Após Aplicação:
                  </h4>
                  <ul className="space-y-2">
                    {activeCase.after.results.map((res, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-white font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#E30613] shrink-0" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 pt-0">
                <div className="bg-[#E30613]/10 border border-[#E30613]/30 p-3 rounded-xl text-xs text-white font-semibold flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#E30613] shrink-0" />
                  <span>{activeCase.benefitHighlight}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Strip */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400 text-center sm:text-left">
              Precisa de uma restauração com esse mesmo padrão na sua empresa?
            </div>

            <button
              onClick={() => openWhatsApp(`Olá! Vi o resultado de transformação em *${activeCase.title}* no site da G8 e gostaria de um orçamento para o meu espaço.`)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] shadow-[0_0_20px_rgba(227,6,19,0.4)] hover:shadow-[0_0_30px_rgba(227,6,19,0.7)] transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Quero uma Transformação Assim no WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
