export type PortfolioCategory = 'edicao' | 'eventos' | 'foto';

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  whatsappTopic: string;
}

export interface AboutProfile {
  eyebrow: string;
  headline: string;
  highlight: string;
  paragraphs: string[];
  portraitUrl: string;
  portraitAlt: string;
  stats: Array<{ value: string; label: string }>;
}

export interface MediaAsset {
  type: 'image' | 'video' | 'instagram';
  src: string;
  poster?: string;
  alt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: PortfolioCategory;
  badge: string;
  aspectRatio: '9/16' | '4/5' | '16/9';
  coverUrl: string;
  accentGradient: string;
  instagramUrl: string;
  media: MediaAsset[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Edição de Vídeo',
    description:
      'Cortes dinâmicos, Reels, aftermovies, sound design e tratamento de cor para marcas e criadores.',
    whatsappTopic: 'Edição de Vídeo',
  },
  {
    number: '02',
    title: 'Cobertura de Eventos',
    description:
      'Festas e eventos corporativos em Salvador e região — captação ágil, energia de pista, palco e drone.',
    whatsappTopic: 'Cobertura de Eventos (Festas e Corporativos)',
  },
  {
    number: '03',
    title: 'Fotografia Profissional',
    description:
      'Cobertura fotográfica de eventos e fotografia comercial para marcas com entrega organizada.',
    whatsappTopic: 'Fotografia Profissional',
  },
];

export const ABOUT_IVO: AboutProfile = {
  eyebrow: 'CONHECER O PROFISSIONAL',
  headline: 'Baiano, publicitário e',
  highlight: 'obcecado por ritmo.',
  paragraphs: [
    'Sou Ivo Ventura (@ivodomkt / @_ivofilipe), videomaker, editor de vídeo e fotógrafo baseado em Salvador-BA, graduando em Publicidade e Propaganda e com 4 anos de atuação no mercado.',
    'Do ritmo intenso de festas e eventos corporativos à direção e edição de campanhas para marcas como DASI e Garagem SSA, uno captação ágil (mobile, câmera e drone) com acabamento cinematográfico.',
  ],
  portraitUrl: '/media/ivo-bonfim.jpg',
  portraitAlt: 'Ivo Ventura no Senhor do Bonfim, em Salvador-BA',
  stats: [
    { value: '4 anos', label: 'De mercado audiovisual' },
    { value: 'Salvador—BA', label: 'Atuação local e região' },
    { value: 'Publicidade', label: 'Visão estratégica e criativa' },
  ],
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'dasi-campanha',
    title: 'Campanha DASI — O Amanhã se Costura Hoje',
    subtitle: 'Direção, captação e edição • Campanha Dia das Mães',
    category: 'edicao',
    badge: 'CAMPANHA • EDIÇÃO',
    aspectRatio: '4/5',
    coverUrl: '/media/ivo-hero.jpg',
    accentGradient: 'linear-gradient(155deg, #6e3b17 0%, #17120e 58%, #09090a 100%)',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DOv-B6-kRNM/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DOv-B6-kRNM/embed/',
        alt: 'Campanha DASI — O Amanhã se Costura Hoje',
      },
    ],
  },
  {
    id: 'aftermovie-festa',
    title: 'Aftermovie — Cobertura de Festa',
    subtitle: 'Captação dinâmica e edição rítmica • @dude.andrade_',
    category: 'eventos',
    badge: 'FESTA • AFTERMOVIE',
    aspectRatio: '4/5',
    coverUrl: '/media/ivo-bonfim.jpg',
    accentGradient: 'linear-gradient(155deg, #7c2432 0%, #1a0f12 60%, #09090a 100%)',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DZfy60XhOpp/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DZfy60XhOpp/embed/',
        alt: 'Aftermovie cobertura de festa por Ivo Ventura',
      },
    ],
  },
  {
    id: 'garagem-ssa',
    title: 'Garagem SSA — Jetta GLI (Bela Vista)',
    subtitle: 'Showcase automotivo • Captação & Color Grading',
    category: 'foto',
    badge: 'AUTOMOTIVO • VISUAL',
    aspectRatio: '4/5',
    coverUrl: '/media/ivo-hero.jpg',
    accentGradient: 'linear-gradient(155deg, #13545c 0%, #0d1d20 58%, #09090a 100%)',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DPZMll0kTPJ/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DPZMll0kTPJ/embed/',
        alt: 'Garagem SSA Jetta GLI no Shopping Bela Vista',
      },
    ],
  },
  {
    id: 'tafc-drone',
    title: 'TAFC 40 Finals — Cobertura & Drone',
    subtitle: 'Complexo Arena Villas • Imagens aéreas e highlights',
    category: 'eventos',
    badge: 'EVENTO • DRONE',
    aspectRatio: '4/5',
    coverUrl: '/media/ivo-bonfim.jpg',
    accentGradient: 'linear-gradient(155deg, #1d3557 0%, #0e1726 60%, #09090a 100%)',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DOtDpQ1kRiL/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DOtDpQ1kRiL/embed/',
        alt: 'Cobertura aérea com drone TAFC 40 Finals',
      },
    ],
  },
  {
    id: 'salvador-historia',
    title: 'Salvador é História! — Pelourinho & Olodum',
    subtitle: 'Estética retrô e edição cultural • Centro Histórico',
    category: 'edicao',
    badge: 'REEL • EDITORIAL',
    aspectRatio: '4/5',
    coverUrl: '/media/ivo-bonfim.jpg',
    accentGradient: 'linear-gradient(155deg, #8a5a18 0%, #21170a 60%, #09090a 100%)',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DEaA8Apxvql/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DEaA8Apxvql/embed/',
        alt: 'Salvador é história — Pelourinho e Olodum',
      },
    ],
  },
  {
    id: 'ct-oto-segundo',
    title: 'C.T. Oto Segundo — Cobertura de Evento',
    subtitle: 'Cerimônia de graduação • Lauro de Freitas',
    category: 'foto',
    badge: 'EVENTO • COBERTURA',
    aspectRatio: '4/5',
    coverUrl: '/media/ivo-hero.jpg',
    accentGradient: 'linear-gradient(155deg, #2d4f43 0%, #101b17 60%, #09090a 100%)',
    instagramUrl: 'https://www.instagram.com/ctotosegundo/reel/DSK-0rkkRgK/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DSK-0rkkRgK/embed/',
        alt: 'Cobertura de evento C.T. Oto Segundo',
      },
    ],
  },
];

export function buildWhatsAppUrl(phone: string, serviceLabel?: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const message = serviceLabel
    ? `Olá Ivo! Vi seu portfólio e gostaria de um orçamento para ${serviceLabel}.`
    : 'Olá Ivo! Vi seu portfólio e gostaria de conversar sobre um orçamento.';
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function filterPortfolio(
  items: PortfolioItem[],
  category: PortfolioCategory | 'all'
): PortfolioItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function clampGalleryIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export type LightboxKeyAction = 'close' | 'prev' | 'next' | 'ignore';

export function shouldHandleLightboxKey(
  key: string,
  targetTagName: string | undefined,
  isFullscreen: boolean,
  defaultPrevented: boolean
): LightboxKeyAction {
  if (defaultPrevented) return 'ignore';
  if (key === 'Escape') {
    return isFullscreen ? 'ignore' : 'close';
  }
  if (targetTagName?.toUpperCase() === 'VIDEO') {
    return 'ignore';
  }
  if (key === 'ArrowLeft') return 'prev';
  if (key === 'ArrowRight') return 'next';
  return 'ignore';
}
