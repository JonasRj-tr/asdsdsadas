import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  Award, 
  Factory, 
  Zap, 
  Check, 
  X, 
  MessageSquare,
  Clock,
  Layers,
  ChevronRight
} from 'lucide-react';
import { openWhatsApp, G8_PHONE_DISPLAY } from '../utils/whatsapp';

const DIFFERENTIALS = [
  {
    icon: ShieldCheck,
    title: 'Alta Resistência Mecânica & Química',
    description: 'Suporta tráfego severo de empilhadeiras pesadas, cargas concentradas e derramamento de óleos, combustíveis, ácidos e solventes sem descascar.',
    metric: 'Resistência à compressão > 60 MPa'
  },
  {
    icon: Sparkles,
    title: 'Acabamento Impecável & Brilho Espelhado',
    description: 'Superfície monolítica contínua e vitrificada que aumenta a reflexão da luminosidade natural em até 35%, reduzindo custos elétricos.',
    metric: 'Acabamento High-Solid Vitrificado'
  },
  {
    icon: Zap,
    title: 'Soluções para Alto Tráfego Contínuo',
    description: 'Projetado para operações que não podem parar 24/7. Agendamento flexível de obras (finais de semana ou turnos noturnos) e sistemas de cura ultrarrápida.',
    metric: 'Liberação de tráfego a partir de 12h'
  },
  {
    icon: Factory,
    title: 'Engenharia de Grandes Metragens',
    description: 'Equipamentos industriais de ponta: fresadoras diamantadas trifásicas com aspiração ciclônica para zero poeira durante a preparação mecânica.',
    metric: '+150.000 m² executados com sucesso'
  }
];

const COMPARISON_ROWS = [
  {
    feature: 'Formulação Química',
    g8Epoxy: 'Resina Epóxi Pura 100% Sólidos (sem solventes voláteis)',
    commonPaint: 'Tinta acrílica base solvente (60% evapora no ar)',
    advantage: true
  },
  {
    feature: 'Espessura Útil de Película',
    g8Epoxy: '1,5 mm a 4,0 mm (Filme denso e auto-estruturante)',
    commonPaint: '60 a 100 microns (Película fina como papel)',
    advantage: true
  },
  {
    feature: 'Resistência a Pneus Quentes & Empilhadeiras',
    g8Epoxy: 'Totalmente imune a arrancamento por pneus quentes',
    commonPaint: 'Descasca e gruda no pneu em poucas semanas',
    advantage: true
  },
  {
    feature: 'Impermeabilidade & Ataque Químico',
    g8Epoxy: '100% estanque contra óleos, graxas e fluidos',
    commonPaint: 'Porosa; manchas penetram no concreto',
    advantage: true
  },
  {
    feature: 'Higienização & Normas Sanitárias',
    g8Epoxy: 'Superfície asséptica certificada ANVISA / GMP',
    commonPaint: 'Juntas e poros acumulam fungos e bactérias',
    advantage: true
  },
  {
    feature: 'Expectativa de Durabilidade',
    g8Epoxy: '8 a 15 anos com alto brilho',
    commonPaint: '6 a 12 meses exigindo repintura constante',
    advantage: true
  }
];

export const WhyG8Section: React.FC = () => {
  const [showTable, setShowTable] = useState(false);

  return (
    <section id="diferenciais" className="py-24 bg-[#090A0E] relative overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#E30613]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E30613]/10 border border-[#E30613]/30 text-[#E30613] text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            Excelência Comprovada
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display">
            Por Que Escolher a <span className="text-[#E30613]">G8 Pisos Industriais</span>?
          </h2>
          <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
            Não aplicamos apenas resina: entregamos engenharia de superfície de alto padrão, formulada para durar décadas sob as condições mais exigentes do setor produtivo.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {DIFFERENTIALS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-[#0F1117] border border-white/10 hover:border-[#E30613]/50 p-6 rounded-2xl transition-all duration-300 flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 group-hover:bg-[#E30613] text-white flex items-center justify-center transition-colors mb-5 shadow-md">
                    <Icon className="w-6 h-6 text-[#E30613] group-hover:text-white transition-colors" />
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-[#FF333F] transition-colors font-display">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/5 text-[11px] font-mono font-bold text-[#E30613]">
                  {item.metric}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Comparison: G8 Epoxy vs Common Paint */}
        <div className="bg-[#0D0E14] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono uppercase text-[#E30613] font-bold tracking-widest block mb-1">
                Comparativo de Engenharia
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-display">
                G8 Epóxi 100% Sólidos <span className="text-slate-500 font-light">vs</span> Tintas Comuns de Piso
              </h3>
            </div>

            <button
              onClick={() => setShowTable(!showTable)}
              className="text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all self-start md:self-auto"
            >
              {showTable ? 'Recolher Tabela' : 'Expandir Comparativo Completo'}
            </button>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                  <th className="py-3 px-4">Critério de Avaliação</th>
                  <th className="py-3 px-4 text-[#E30613] font-bold bg-[#E30613]/5 rounded-t-xl">
                    G8 Epóxi Industrial (Padrão Ouro)
                  </th>
                  <th className="py-3 px-4 text-slate-400">Tintas & Seladores Convencionais</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 font-semibold text-slate-200">
                      {row.feature}
                    </td>
                    <td className="py-4 px-4 font-bold text-white bg-[#E30613]/5 flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#E30613] shrink-0" />
                      <span>{row.g8Epoxy}</span>
                    </td>
                    <td className="py-4 px-4 text-slate-400">
                      <div className="flex items-center gap-2">
                        <X className="w-4 h-4 text-slate-600 shrink-0" />
                        <span>{row.commonPaint}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA under comparison */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-400 text-center sm:text-left">
              Não jogue dinheiro fora repintando seu chão todo ano. Invista na solução definitiva com a G8.
            </div>

            <button
              onClick={() => openWhatsApp('Olá! Vi o comparativo no site da G8 e quero um orçamento para piso epóxi 100% sólidos no meu galpão/empresa.')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] shadow-lg hover:shadow-[0_0_25px_rgba(227,6,19,0.5)] transition-all"
            >
              <MessageSquare className="w-4 h-4 fill-current" />
              <span>Solicitar Avaliação Técnica no WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
