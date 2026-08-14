import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  SlidersHorizontal, 
  Check, 
  MessageSquare, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Layers, 
  Gauge, 
  X,
  Send,
  Building,
  Car,
  Trophy,
  Activity,
  Factory,
  ChevronRight
} from 'lucide-react';
import { openWhatsApp, getSimulatorWhatsAppMessage, G8_PHONE_DISPLAY } from '../utils/whatsapp';

interface FloorSimulatorProps {
  isModal?: boolean;
  onClose?: () => void;
}

const ENVIRONMENT_OPTIONS = [
  { id: 'galpao', label: 'Galpão & Logística', icon: Factory, defaultArea: 1200 },
  { id: 'estacionamento', label: 'Estacionamento & Garagem', icon: Car, defaultArea: 800 },
  { id: 'quadra', label: 'Quadra Poliesportiva', icon: Trophy, defaultArea: 650 },
  { id: 'clinica', label: 'Clínica & Consultório', icon: Activity, defaultArea: 250 },
  { id: 'empresa', label: 'Empresa & Showroom', icon: Building, defaultArea: 400 },
  { id: 'fabrica', label: 'Indústria Química/Pesada', icon: Factory, defaultArea: 2000 },
];

const SUBSTRATE_OPTIONS = [
  { id: 'novo', label: 'Concreto Novo (sem uso)', prep: 'Desbaste de regularização + Primer' },
  { id: 'regular', label: 'Concreto com Desgaste Médio', prep: 'Fresagem mecânica + Abertura de poros' },
  { id: 'danificado', label: 'Com Trincas / Buracos', prep: 'Recuperação estrutural + Argamassa epóxi' },
  { id: 'oleo', label: 'Contaminado por Óleo/Graxa', prep: 'Descontaminação química + Fresagem profunda' },
];

const FINISH_OPTIONS = [
  { id: 'autonivelante', label: 'Epóxi Autonivelante Espelhado', desc: 'Acabamento espelhado de luxo, 2.0 a 4.0mm' },
  { id: 'multicamadas', label: 'Epóxi Multicamadas Antiderrapante', desc: 'Resistência máxima mecânica com grip de segurança' },
  { id: 'pintura_alta', label: 'Pintura Epóxi Alta Resistência', desc: 'Filme contínuo resistente, excelente custo-benefício' },
  { id: 'pu_uv', label: 'Poliuretano Flexível Esportivo/UV', desc: 'Absorção de impacto e proteção contra sol/chuva' },
];

const TRAFFIC_OPTIONS = [
  { id: 'leve', label: 'Pedestres & Comercial Leve' },
  { id: 'veicular', label: 'Veículos Leves & Garagens' },
  { id: 'pesado', label: 'Empilhadeiras & Cargas Pesadas' },
  { id: 'severo', label: 'Abrasão Contínua & Ataque Químico' },
];

export const FloorSimulator: React.FC<FloorSimulatorProps> = ({ isModal = false, onClose }) => {
  const [environment, setEnvironment] = useState(ENVIRONMENT_OPTIONS[0].label);
  const [area, setArea] = useState(600);
  const [substrate, setSubstrate] = useState(SUBSTRATE_OPTIONS[1].label);
  const [finish, setFinish] = useState(FINISH_OPTIONS[0].label);
  const [traffic, setTraffic] = useState(TRAFFIC_OPTIONS[2].label);
  const [urgency, setUrgency] = useState('Normal (em até 15 dias)');
  const [clientCity, setClientCity] = useState('');
  const [clientName, setClientName] = useState('');

  // Computed recommendations
  const getSystemSummary = () => {
    if (finish.includes('Autonivelante')) {
      return {
        systemName: 'Sistema Epóxi Autonivelante High-Solid G8',
        thickness: '2.5 mm a 3.0 mm',
        layers: '4 Etapas (Primer + Regularização + Corpo Autonivelante + Selante)',
        cureTime: '24h para pedestre / 48h para empilhadeiras',
        durability: '10 a 15 anos de vida útil',
      };
    } else if (finish.includes('Multicamadas')) {
      return {
        systemName: 'Sistema Epóxi Multicamadas Heavy-Duty G8',
        thickness: '3.0 mm a 4.5 mm com agregados de quartzo',
        layers: '5 Etapas (Primer + Quartzo saturado + Selagem intermediária + Topcoat PU)',
        cureTime: '24h para uso leve / 72h para peso extremo',
        durability: '12 a 18 anos sob tráfego severo',
      };
    } else if (finish.includes('Poliuretano')) {
      return {
        systemName: 'Sistema Poliesportivo G8 Cushion & UV Guard',
        thickness: '2.0 mm flexível',
        layers: '4 Etapas (Base seladora + Camada de amortecimento + Linhas NBR + Verniz UV)',
        cureTime: '48h para partidas oficiais',
        durability: '8 a 12 anos sem desbotamento solar',
      };
    } else {
      return {
        systemName: 'Pintura Epóxi Industrial 100% Sólidos G8',
        thickness: '350 a 600 microns',
        layers: '3 Etapas (Fresagem + Primer Ancoragem + 2 Demãos Epóxi)',
        cureTime: '12h a 24h para liberação',
        durability: '5 a 8 anos com alta resistência',
      };
    }
  };

  const summary = getSystemSummary();

  const handleSendToWhatsApp = () => {
    const msg = getSimulatorWhatsAppMessage({
      environmentType: environment,
      areaSize: area,
      currentFloorState: substrate,
      desiredFinish: finish,
      trafficLevel: traffic,
      urgency: urgency,
      locationCity: clientCity,
      name: clientName,
    });
    openWhatsApp(msg);
  };

  return (
    <div className={`w-full ${isModal ? 'p-2' : 'py-16 bg-[#090A0E]'}`} id="simulador">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E30613]/10 border border-[#E30613]/30 text-[#E30613] text-xs font-bold uppercase tracking-wider mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Calculadora & Especificador Técnico G8
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
              Simule a Solução Ideal para o Seu Piso
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1 max-w-2xl">
              Selecione as características do seu espaço e receba a especificação técnica detalhada com envio direto para nossa equipe de engenharia no WhatsApp.
            </p>
          </div>

          {isModal && onClose && (
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors mt-4 md:mt-0 self-end md:self-auto"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* 2-Column Grid: Configurator on Left, Dynamic Tech Spec Sheet on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Environment Type */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-300 mb-3">
                1. Tipo de Ambiente / Aplicação
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {ENVIRONMENT_OPTIONS.map((item) => {
                  const Icon = item.icon;
                  const isSelected = environment === item.label;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setEnvironment(item.label);
                        setArea(item.defaultArea);
                      }}
                      className={`flex flex-col items-center text-center p-3 rounded-xl border transition-all text-xs font-semibold ${
                        isSelected
                          ? 'bg-[#E30613]/15 border-[#E30613] text-white shadow-[0_0_15px_rgba(227,6,19,0.3)]'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-1.5 ${isSelected ? 'text-[#E30613]' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Area Slider */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-300">
                  2. Área Estimada (m²)
                </label>
                <div className="text-xl font-black font-mono text-white bg-black/40 px-3.5 py-1 rounded-lg border border-white/10">
                  {area.toLocaleString('pt-BR')} <span className="text-[#E30613] text-sm">m²</span>
                </div>
              </div>

              <input
                type="range"
                min="50"
                max="5000"
                step="50"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#E30613]"
              />

              <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-2">
                <span>50 m² (Pequeno)</span>
                <span>1.000 m² (Médio)</span>
                <span>5.000+ m² (Grande Indústria)</span>
              </div>
            </div>

            {/* Step 3: Current Floor State */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-300 mb-3">
                3. Condição Atual da Base
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SUBSTRATE_OPTIONS.map((sub) => {
                  const isSelected = substrate === sub.label;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setSubstrate(sub.label)}
                      className={`text-left p-3 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-[#E30613]/15 border-[#E30613] text-white shadow-[0_0_15px_rgba(227,6,19,0.2)]'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200">{sub.label}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#E30613]" />}
                      </div>
                      <span className="text-[10px] text-slate-400 block mt-1">{sub.prep}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Desired Finish */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-300 mb-3">
                4. Acabamento Desejado
              </label>
              <div className="space-y-2">
                {FINISH_OPTIONS.map((fin) => {
                  const isSelected = finish === fin.label;
                  return (
                    <button
                      key={fin.id}
                      type="button"
                      onClick={() => setFinish(fin.label)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-[#E30613]/15 border-[#E30613] text-white shadow-[0_0_15px_rgba(227,6,19,0.2)]'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-100">{fin.label}</div>
                        <div className="text-[11px] text-slate-400">{fin.desc}</div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-[#E30613] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional contact inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                  Seu Nome ou Empresa (Opcional)
                </label>
                <input
                  type="text"
                  placeholder="Ex: João da Silva / Logística XYZ"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E30613]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1">
                  Cidade / Estado da Obra
                </label>
                <input
                  type="text"
                  placeholder="Ex: São Paulo - SP / Barueri"
                  value={clientCity}
                  onChange={(e) => setClientCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E30613]"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Live Technical Specification Card */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="relative bg-gradient-to-b from-[#14161F] to-[#0D0E14] border border-[#E30613]/40 p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden">
              {/* Glowing header accent */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#99000A] via-[#E30613] to-[#FF4D58]" />

              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#E30613] font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Especificação Técnica G8
                </span>
                <span className="text-[11px] font-mono text-slate-400">
                  {area} m² calculados
                </span>
              </div>

              {/* Recommended System Name */}
              <div className="mt-4">
                <h3 className="text-xl font-extrabold text-white font-display leading-tight">
                  {summary.systemName}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Configurado para {environment} com base {substrate.toLowerCase()}.
                </p>
              </div>

              {/* Specs Breakdown List */}
              <div className="mt-6 space-y-3.5 text-xs">
                <div className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                  <Layers className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-semibold">
                      Espessura do Revestimento
                    </span>
                    <span className="font-bold text-white">{summary.thickness}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                  <ShieldCheck className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-semibold">
                      Camadas Técnicas
                    </span>
                    <span className="font-bold text-white">{summary.layers}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                  <Clock className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-semibold">
                      Tempo para Liberação
                    </span>
                    <span className="font-bold text-white">{summary.cureTime}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                  <Gauge className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-400 block text-[10px] uppercase tracking-wider font-semibold">
                      Expectativa de Vida Útil
                    </span>
                    <span className="font-bold text-white">{summary.durability}</span>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp Action Box */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="text-[11px] text-slate-400 text-center mb-3">
                  Envie esses parâmetros direto para os engenheiros da G8 e receba sua cotação exata em minutos:
                </div>

                <button
                  onClick={handleSendToWhatsApp}
                  className="w-full relative group overflow-hidden flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl font-extrabold uppercase text-xs sm:text-sm tracking-wider text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] shadow-[0_0_30px_rgba(227,6,19,0.5)] hover:shadow-[0_0_40px_rgba(227,6,19,0.8)] transition-all transform hover:-translate-y-0.5"
                >
                  <MessageSquare className="w-5 h-5 fill-current" />
                  <span>Enviar Estimativa para WhatsApp</span>
                </button>

                <div className="text-center mt-2.5 text-[11px] text-slate-500 font-mono">
                  WhatsApp Oficial: {G8_PHONE_DISPLAY}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
