import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MessageSquare, 
  Send, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  Phone, 
  MapPin,
  Building,
  Ruler
} from 'lucide-react';
import { openWhatsApp, G8_PHONE_DISPLAY, G8_PHONE_NUMBER } from '../utils/whatsapp';

export const FinalCtaLeadForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState('');
  const [service, setService] = useState('Pintura ou Revestimento Epóxi');
  const [city, setCity] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedMessage = [
      "🔥 *SOLICITAÇÃO DE ORÇAMENTO PRIORITÁRIO - G8 PISOS*",
      name ? `👤 *Nome / Empresa:* ${name}` : null,
      phone ? `📱 *Telefone / Contato:* ${phone}` : null,
      city ? `📍 *Cidade / Estado:* ${city}` : null,
      area ? `📐 *Metragem Aproximada:* ${area} m²` : null,
      service ? `🛠️ *Serviço de Interesse:* ${service}` : null,
      message ? `💬 *Detalhes / Observações:* ${message}` : null,
      "",
      "Gostaria de um contato rápido com a equipe técnica da G8 Pisos Industriais!"
    ].filter(Boolean).join("\n");

    openWhatsApp(formattedMessage);
  };

  return (
    <section id="contato" className="py-24 bg-[#090A0E] relative overflow-hidden">
      {/* Background with Glossy Mirror Epoxy Texture & Ambient Red Glow */}
      <div 
        className="absolute inset-0 bg-cover bg-center filter brightness-[0.25] saturate-150"
        style={{ backgroundImage: `url(https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1920&auto=format&fit=crop)` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/85 to-[#07080B]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 bg-[#E30613]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Powerful Pitch */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#E30613]/20 border border-[#E30613]/40 text-[#FF333F] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Atendimento Técnico Imediato
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-display leading-[1.08]">
              Pronto para transformar <span className="text-[#E30613]">seu piso</span> com a G8?
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Elimine a poeira, aumente a segurança da sua equipe e valorize o seu imóvel com revestimentos epóxi de altíssima resistência mecânica e acabamento vitrificado.
            </p>

            <div className="space-y-3 pt-2 text-sm text-slate-200">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#E30613] shrink-0" />
                <span>Orçamento sem compromisso e sem burocracia</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#E30613] shrink-0" />
                <span>Diagnóstico com engenheiros especialistas em polímeros</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#E30613] shrink-0" />
                <span>Flexibilidade de horário para não interromper sua produção</span>
              </div>
            </div>

            {/* Giant Pulsing WhatsApp Button */}
            <div className="pt-4">
              <button
                onClick={() => openWhatsApp('Olá! Vim pelo site da G8 Pisos Industriais e gostaria de falar agora com um especialista de plantão.')}
                className="w-full sm:w-auto relative group overflow-hidden flex items-center justify-center gap-3 px-8 py-5 text-base sm:text-lg font-black uppercase tracking-wider text-white bg-gradient-to-r from-[#B3000A] via-[#E30613] to-[#FF2A36] rounded-2xl shadow-[0_0_40px_rgba(227,6,19,0.6)] hover:shadow-[0_0_60px_rgba(227,6,19,0.9)] transition-all transform hover:-translate-y-1"
              >
                <span className="absolute inset-0 w-full h-full bg-white/25 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                <MessageSquare className="w-6 h-6 fill-current" />
                <span>Falar Agora no WhatsApp de Trabalho</span>
              </button>

              <div className="mt-3 text-xs text-slate-400 font-mono flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E30613]" />
                <span>WhatsApp Oficial: {G8_PHONE_DISPLAY}</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-Conversion Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#0F1117]/95 border border-white/15 p-6 sm:p-10 rounded-3xl backdrop-blur-xl shadow-2xl relative">
              <div className="absolute -top-3 left-8 bg-[#E30613] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-md">
                Resposta em Menos de 15 Minutos
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display mb-2">
                Solicite seu Orçamento Rápido
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Preencha os dados abaixo e seja direcionado automaticamente para nossa central com tudo pronto.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                    Nome Completo ou Razão Social *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Carlos Mendes / Logística Alfa"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E30613] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                      Telefone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Ex: (11) 99999-9999"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E30613] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                      Cidade / Estado *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: São Paulo - SP"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E30613] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                      Área Estimada (m²)
                    </label>
                    <input
                      type="number"
                      placeholder="Ex: 500"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E30613] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                      Serviço Desejado
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 bg-[#181A22] border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E30613] transition-colors"
                    >
                      <option value="Pintura Epóxi de Alta Resistência">Pintura Epóxi de Alta Resistência</option>
                      <option value="Revestimento Epóxi Autonivelante">Revestimento Autonivelante</option>
                      <option value="Demarcações de Faixas NBR">Demarcações de Faixas NBR</option>
                      <option value="Pintura de Quadras Poliesportivas">Quadras Poliesportivas</option>
                      <option value="Pisos para Estacionamentos">Estacionamentos & Garagens</option>
                      <option value="Clínicas e Consultórios (Asséptico)">Clínicas e Consultórios</option>
                      <option value="Recuperação & Lapidação de Piso">Recuperação de Piso Degradado</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-300 mb-1.5">
                    Mensagem ou Descrição do Projeto (Opcional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Conte-nos sobre o tipo de piso atual, tráfego esperado e prazos..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E30613] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-extrabold uppercase text-sm tracking-wider text-white bg-[#E30613] hover:bg-[#FF1E27] shadow-[0_0_25px_rgba(227,6,19,0.5)] transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Dados & Abrir WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
