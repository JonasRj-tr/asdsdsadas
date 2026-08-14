export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  category: string;
  image: string;
  iconName: string;
  features: string[];
  thickness: string;
  durability: string;
  recommendedFor: string[];
  finishTypes: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'industrial' | 'quadras' | 'estacionamentos' | 'comercial' | 'antes_depois';
  clientType: string;
  location: string;
  areaM2: number;
  systemUsed: string;
  image: string;
  beforeImage?: string;
  description: string;
  highlights: string[];
  instagramRef?: string;
}

export interface TrendItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  benefit: string;
  icon: string;
  gradient: string;
}

export interface TestimonialItem {
  id: string;
  author: string;
  role: string;
  company: string;
  segment: string;
  comment: string;
  rating: number;
  areaM2: number;
  avatar: string;
}

export interface SimulatorState {
  environmentType: string;
  areaSize: number;
  currentFloorState: string;
  desiredFinish: string;
  trafficLevel: string;
  urgency: string;
  locationCity: string;
}
