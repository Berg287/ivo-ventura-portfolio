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
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  badge: string;
  aspectRatio: '9/16' | '4/5' | '16/9';
  coverUrl: string;
  media: MediaAsset[];
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Edição de Vídeo',
    description:
      'Cortes dinâmicos, Reels, aftermovies e tratamento de cor para marcas e criadores.',
    whatsappTopic: 'Edição de Vídeo',
  },
  {
    number: '02',
    title: 'Cobertura de Eventos',
    description:
      'Festas e eventos corporativos em Salvador e região, captando energia e bastidores.',
    whatsappTopic: 'Cobertura de Eventos (Festas e Corporativos)',
  },
  {
    number: '03',
    title: 'Fotografia Profissional',
    description:
      'Cobertura fotográfica de eventos e fotografia comercial com entrega ágil e consistente.',
    whatsappTopic: 'Fotografia Profissional',
  },
];

export const ABOUT_IVO: AboutProfile = {
  eyebrow: 'CONHECER O PROFISSIONAL',
  headline: 'Quem está por trás',
  highlight: 'da câmera.',
  paragraphs: [
    'Sou Ivo Ventura (@ivodomkt), videomaker, editor de vídeo e fotógrafo baseado em Salvador-BA, com formação em Publicidade e Propaganda e 4 anos de atuação no mercado.',
    'Do ritmo rápido das festas e eventos corporativos à direção e edição de campanhas para marcas, uno agilidade de captação com acabamento visual pensado para prender atenção.',
  ],
  portraitUrl:
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85',
  portraitAlt: 'Ivo Ventura segurando câmera profissional durante produção',
  stats: [
    { value: '4 anos', label: 'De mercado audiovisual' },
    { value: 'Salvador—BA', label: 'Atuação local e região' },
    { value: '4K / Reels', label: 'Entrega multi-formato' },
  ],
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'dasi-campanha',
    title: 'Campanha DASI — O Amanhã se Costura Hoje',
    category: 'edicao',
    badge: 'CAMPANHA • EDIÇÃO',
    aspectRatio: '9/16',
    coverUrl:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80',
    media: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=85',
        alt: 'Edição e color grading de campanha comercial',
      },
    ],
  },
  {
    id: 'festa-aftermovie',
    title: 'Aftermovie — Festa & Pista',
    category: 'eventos',
    badge: 'FESTA • AFTERMOVIE',
    aspectRatio: '4/5',
    coverUrl:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
    media: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=85',
        alt: 'Cobertura de festa com luzes de palco',
      },
    ],
  },
  {
    id: 'garagem-ssa',
    title: 'Garagem SSA — Automotivo',
    category: 'foto',
    badge: 'FOTO • COMERCIAL',
    aspectRatio: '4/5',
    coverUrl:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
    media: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85',
        alt: 'Fotografia automotiva comercial de alto contraste',
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1400&q=85',
        alt: 'Detalhe de câmera em produção comercial',
      },
    ],
  },
  {
    id: 'evento-corporativo',
    title: 'Evento Corporativo — Salvador',
    category: 'eventos',
    badge: 'CORPORATIVO • COBERTURA',
    aspectRatio: '16/9',
    coverUrl:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    media: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85',
        alt: 'Cobertura de evento corporativo em auditório',
      },
    ],
  },
  {
    id: 'salvador-historia',
    title: 'Salvador é História — Reel Editorial',
    category: 'edicao',
    badge: 'REEL • EDIÇÃO',
    aspectRatio: '9/16',
    coverUrl:
      'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=900&q=80',
    media: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=1200&q=85',
        alt: 'Produção audiovisual cultural em Salvador',
      },
    ],
  },
  {
    id: 'cobertura-foto-evento',
    title: 'Cobertura Fotográfica — Evento & Marca',
    category: 'foto',
    badge: 'FOTO • EVENTO',
    aspectRatio: '4/5',
    coverUrl:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
    media: [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=85',
        alt: 'Cobertura fotográfica de evento corporativo',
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
