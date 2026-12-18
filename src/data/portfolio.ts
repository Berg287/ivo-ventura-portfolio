export type PortfolioCategory = 'edicao' | 'eventos' | 'foto';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  whatsappTopic: string;
  previewUrl: string;
}

export interface AboutProfile {
  headline: string;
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
  instagramUrl: string;
  media: MediaAsset[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'edicao',
    title: 'Edição de Vídeo',
    description:
      'Cortes rítmicos, Reels, aftermovies, sound design e tratamento de cor para marcas e criadores.',
    whatsappTopic: 'Edição de Vídeo',
    previewUrl: '/media/work/dasi.jpg',
  },
  {
    id: 'eventos',
    title: 'Cobertura de Eventos',
    description:
      'Festas e eventos corporativos em Salvador e região, com captação ágil de pista, palco, bastidores e drone.',
    whatsappTopic: 'Cobertura de Eventos (Festas e Corporativos)',
    previewUrl: '/media/work/aftermovie.jpg',
  },
  {
    id: 'foto',
    title: 'Fotografia Profissional',
    description:
      'Cobertura fotográfica de eventos e fotografia comercial para marcas com entrega rápida e organizada.',
    whatsappTopic: 'Fotografia Profissional',
    previewUrl: '/media/work/garagem.jpg',
  },
];

export const ABOUT_IVO: AboutProfile = {
  headline: 'Baiano, publicitário e obcecado por ritmo.',
  paragraphs: [
    'Ivo Ventura (@ivodomkt) é videomaker, editor de vídeo e fotógrafo em Salvador, BA. Estudante de Publicidade e Propaganda com 4 anos de mercado, une visão estratégica de marca com linguagem ágil de redes sociais.',
    'Da energia de festas e eventos corporativos à direção e finalização de campanhas para marcas como DASI e Garagem SSA, entrega imagens feitas para segurar atenção do primeiro ao último frame.',
  ],
  portraitUrl: '/media/ivo-bonfim.jpg',
  portraitAlt: 'Ivo Ventura em Salvador, Bahia',
  stats: [
    { value: '4 anos', label: 'Mercado audiovisual' },
    { value: 'Salvador, BA', label: 'Atuação presencial e remota' },
    { value: 'Publicidade', label: 'Direção, corte e cor' },
  ],
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'dasi-campanha',
    title: 'Campanha DASI: O Amanhã se Costura Hoje',
    subtitle: 'Direção, captação e edição',
    category: 'edicao',
    badge: 'Campanha · Edição',
    aspectRatio: '9/16',
    coverUrl: '/media/work/dasi.jpg',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DOv-B6-kRNM/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DOv-B6-kRNM/embed/',
        alt: 'Campanha DASI: O Amanhã se Costura Hoje',
      },
    ],
  },
  {
    id: 'garagem-ssa',
    title: 'Garagem SSA: Volkswagen Jetta GLI',
    subtitle: 'Showcase automotivo · Bela Vista Shopping',
    category: 'foto',
    badge: 'Automotivo · Comercial',
    aspectRatio: '9/16',
    coverUrl: '/media/work/garagem.jpg',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DPZMll0kTPJ/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DPZMll0kTPJ/embed/',
        alt: 'Garagem SSA Volkswagen Jetta GLI',
      },
    ],
  },
  {
    id: 'aftermovie-festa',
    title: 'Aftermovie: Festa e Cobertura',
    subtitle: 'Captação dinâmica · @dude.andrade_',
    category: 'eventos',
    badge: 'Festa · Aftermovie',
    aspectRatio: '9/16',
    coverUrl: '/media/work/aftermovie.jpg',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DZfy60XhOpp/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DZfy60XhOpp/embed/',
        alt: 'Aftermovie cobertura de festa',
      },
    ],
  },
  {
    id: 'tafc-drone',
    title: 'TAFC 40 Finals: Cobertura Aérea',
    subtitle: 'Complexo Arena Villas · Drone e highlights',
    category: 'eventos',
    badge: 'Evento · Drone',
    aspectRatio: '9/16',
    coverUrl: '/media/work/tafc-drone.jpg',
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
    title: 'Salvador é História: Pelourinho e Olodum',
    subtitle: 'Edição cultural e estética retrô',
    category: 'edicao',
    badge: 'Reel · Edição',
    aspectRatio: '9/16',
    coverUrl: '/media/work/olodum.jpg',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DEaA8Apxvql/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DEaA8Apxvql/embed/',
        alt: 'Salvador é história: Pelourinho e Olodum',
      },
    ],
  },
  {
    id: 'ct-oto-segundo',
    title: 'C.T. Oto Segundo: Cerimônia',
    subtitle: 'Cobertura de evento · Lauro de Freitas',
    category: 'foto',
    badge: 'Evento · Cobertura',
    aspectRatio: '9/16',
    coverUrl: '/media/work/oto-segundo.jpg',
    instagramUrl: 'https://www.instagram.com/ctotosegundo/reel/DSK-0rkkRgK/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DSK-0rkkRgK/embed/',
        alt: 'Cobertura de evento C.T. Oto Segundo',
      },
    ],
  },
  {
    id: 'tafc-acao',
    title: 'TAFC 40 Finals: Quadra e Ação',
    subtitle: 'Cortes rápidos e ritmo esportivo',
    category: 'edicao',
    badge: 'Esporte · Edição',
    aspectRatio: '9/16',
    coverUrl: '/media/work/futevolei.jpg',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DHHPkPASJW9/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DHHPkPASJW9/embed/',
        alt: 'TAFC 40 Finals quadra e ação',
      },
    ],
  },
  {
    id: 'ec-bahia',
    title: 'Esporte Clube Bahia: 94 Anos',
    subtitle: 'Arquibancada e narrativa documental',
    category: 'eventos',
    badge: 'Cultura · Vídeo',
    aspectRatio: '9/16',
    coverUrl: '/media/work/bahia.jpg',
    instagramUrl: 'https://www.instagram.com/ivodomkt/reel/DESqueSxfrj/',
    media: [
      {
        type: 'instagram',
        src: 'https://www.instagram.com/reel/DESqueSxfrj/embed/',
        alt: 'Esporte Clube Bahia 94 Anos',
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
