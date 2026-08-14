export const G8_PHONE_NUMBER = "5511957089889";
export const G8_PHONE_DISPLAY = "(11) 95708-9889";
export const G8_INSTAGRAM = "@g8pisosindustriais";
export const G8_INSTAGRAM_URL = "https://instagram.com/g8pisosindustriais";

export function createWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${G8_PHONE_NUMBER}?text=${encoded}`;
}

export function openWhatsApp(message: string): void {
  const url = createWhatsAppLink(message);
  window.open(url, "_blank", "noopener,noreferrer");
}

export function getHeroWhatsAppMessage(): string {
  return "Olá! Vim pelo site da *G8 Pisos Industriais* e gostaria de solicitar um orçamento sem compromisso para meu espaço.";
}

export function getServiceWhatsAppMessage(serviceTitle: string, areaM2?: number): string {
  if (areaM2) {
    return `Olá! Gostaria de um orçamento para o serviço *${serviceTitle}* na G8 Pisos Industriais para uma área aproximada de *${areaM2} m²*.`;
  }
  return `Olá! Tenho interesse no serviço *${serviceTitle}* da G8 Pisos Industriais e gostaria de falar com um especialista técnico.`;
}

export function getPortfolioWhatsAppMessage(projectTitle: string, systemUsed?: string): string {
  return `Olá! Vi o projeto *"${projectTitle}"* (${systemUsed || 'Acabamento Epóxi de Alta Performance'}) no portfólio da G8 Pisos Industriais e gostaria de um orçamento similar para meu espaço.`;
}

export function getSimulatorWhatsAppMessage(data: {
  environmentType: string;
  areaSize: number;
  currentFloorState: string;
  desiredFinish: string;
  trafficLevel: string;
  urgency: string;
  locationCity?: string;
  name?: string;
}): string {
  const lines = [
    "🔥 *SOLICITAÇÃO DE ORÇAMENTO - G8 PISOS INDUSTRIAIS*",
    data.name ? `👤 *Cliente:* ${data.name}` : null,
    data.locationCity ? `📍 *Localização:* ${data.locationCity}` : null,
    `🏢 *Ambiente:* ${data.environmentType}`,
    `📐 *Área Estimada:* ${data.areaSize} m²`,
    `🔨 *Estado Atual da Base:* ${data.currentFloorState}`,
    `✨ *Acabamento Desejado:* ${data.desiredFinish}`,
    `🚜 *Nível de Tráfego:* ${data.trafficLevel}`,
    `⏱️ *Prazo Desejado:* ${data.urgency}`,
    "",
    "Gostaria de receber a pré-avaliação técnica e a cotação da equipe G8!"
  ].filter(Boolean);

  return lines.join("\n");
}
