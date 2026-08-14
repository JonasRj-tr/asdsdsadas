import React from 'react';
import { G8Logo3D } from './G8Logo3D';
import { 
  Instagram, 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  ShieldCheck, 
  Sparkles,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { 
  G8_PHONE_DISPLAY, 
  G8_PHONE_NUMBER, 
  G8_INSTAGRAM, 
  G8_INSTAGRAM_URL, 
  openWhatsApp, 
  getHeroWhatsAppMessage 
} from '../utils/whatsapp';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050608] border-t border-white/10 text-slate-400 text-xs pt-16 pb-12 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#E30613]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Col 1 & 2: Brand and Mission */}
          <div className="lg:col-span-2 space-y-4">
            <G8Logo3D size="md" />

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Especialistas em revestimentos em epóxi de alta resistência mecânica e química, demarcações de segurança NBR, pinturas de quadras poliesportivas, garagens e ambientes industriais e comerciais de alto padrão.
            </p>

            {/* Slogan */}
            <div className="inline-block text-[#E30613] font-bold text-xs bg-[#E30613]/10 border border-[#E30613]/30 px-3 py-1.5 rounded-lg">
              “Pisos que resistem. Acabamentos que impressionam.”
            </div>

            {/* Social Link */}
            <div className="pt-2">
              <a
                href={G8_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-[#E30613]/40 transition-colors text-xs font-semibold"
              >
                <Instagram className="w-4 h-4 text-[#E30613]" />
                <span>Instagram Oficial: {G8_INSTAGRAM}</span>
                <ExternalLink className="w-3 h-3 text-slate-500" />
              </a>
            </div>
          </div>

          {/* Col 3: Soluções */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider font-display">
              Nossas Soluções
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#servicos" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E30613]" />
                  Pintura Epóxi Industrial
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E30613]" />
                  Epóxi Autonivelante 3mm
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E30613]" />
                  Demarcações de Faixas NBR
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E30613]" />
                  Quadras Poliesportivas
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E30613]" />
                  Estacionamentos & Garagens
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-[#E30613]" />
                  Recuperação Estrutural de Pisos
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Links Rápidos */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider font-display">
              Navegação
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">Início</a>
              </li>
              <li>
                <a href="#transformacoes" className="hover:text-white transition-colors">Transformações Reais</a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">Portfólio de Obras</a>
              </li>
              <li>
                <a href="#simulador" className="hover:text-white transition-colors">Simulador de Metragem</a>
              </li>
              <li>
                <a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais Técnicos</a>
              </li>
              <li>
                <a href="#tendencias" className="hover:text-white transition-colors">Tendências 2025/2026</a>
              </li>
            </ul>
          </div>

          {/* Col 5: Contato & Plantão */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider font-display">
              Atendimento Técnico
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-start gap-2 text-slate-300">
                <Phone className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-bold">{G8_PHONE_DISPLAY}</div>
                  <span className="text-[10px] text-emerald-400">Atendimento WhatsApp 24/7</span>
                </div>
              </div>

              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                <div>
                  <div className="text-white font-medium">São Paulo - SP</div>
                  <span className="text-[10px] text-slate-400">Atendimento em todo o território nacional</span>
                </div>
              </div>

              <button
                onClick={() => openWhatsApp(getHeroWhatsAppMessage())}
                className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#E30613] hover:bg-[#FF1E27] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-current" />
                <span>Chamar no WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} G8 Pisos Industriais e Revestimentos em Epoxy. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4">
            <span>Engenharia de Pisos de Alta Performance</span>
            <span>•</span>
            <span>Resinas 100% Sólidos</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
