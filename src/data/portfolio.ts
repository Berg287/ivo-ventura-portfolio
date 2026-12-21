export type PortfolioCategory = 'edicao' | 'eventos' | 'foto';

export interface ServiceItem {
  id: string;
  roleLabel: string;
  title: string;
  description: string;
  highlights: string[];
  whatsappTopic: string;
  photoUrl: string;
  photoAlt: string;
}

export interface AboutProfile {
  headline: string;
  paragraphs: string[];
  mission: string;
  clients: string[];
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
  publishedAt: string;
  coverUrl: string;
  /** URL direta MP4/WebM para reprodução inline nos cards e no Lightbox (preenchida pela automação do Instagram ou arquivo local). */
  videoUrl?: string;
  instagramUrl: string;
  media: MediaAsset[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'eventos',
    roleLabel: 'Videomaker',
    title: 'Cobertura de Eventos',
    description:
      'Festas e eventos corporativos em Salvador e região. Captação ágil com gimbal, olhar atento aos bastidores, palco, público e tomadas aéreas de drone.',
    highlights: ['Festas e aftermovies', 'Eventos corporativos', 'Gimbal + Drone'],
    whatsappTopic: 'Cobertura de Eventos (Festas e Corporativos)',
    photoUrl: '/media/ivo-videomaker.jpg',
    photoAlt: 'Ivo Ventura filmando evento com câmera estabilizada em gimbal',
  },
  {
    id: 'edicao',
    roleLabel: 'Editor de Vídeo',
    title: 'Edição de Vídeo',
    description:
      'Da decupagem à finalização: cortes dinâmicos, Reels, aftermovies, sound design e color grading pensados para prender atenção do primeiro ao último frame.',
    highlights: ['Reels e campanhas', 'Ritmo e sound design', 'Color grading'],
    whatsappTopic: 'Edição de Vídeo',
    photoUrl: '/media/ivo-editor.jpg',
    photoAlt: 'Ivo Ventura editando vídeo na timeline profissional no estúdio',
  },
  {
    id: 'foto',
    roleLabel: 'Fotógrafo',
    title: 'Fotografia Profissional',
    description:
      'Cobertura fotográfica de eventos e fotografia comercial para marcas, com direção de luz natural ou artificial, tratamento consistente e entrega rápida.',
    highlights: ['Eventos e bastidores', 'Fotografia comercial', 'Entrega tratada'],
    whatsappTopic: 'Fotografia Profissional',
    photoUrl: '/media/ivo-fotografo.jpg',
    photoAlt: 'Ivo Ventura fotografando em ação com câmera profissional',
  },
];

export const ABOUT_IVO: AboutProfile = {
  headline: 'Da concepção de roteiros à edição final',
  paragraphs: [
    'Ivo Ventura (@ivodomkt) atua como videomaker, editor de vídeo e fotógrafo em Salvador, BA, valorizando tanto a direção criativa quanto a técnica para equilibrar estética, clareza de mensagem e impacto emocional.',
    'Sua experiência reúne campanhas institucionais, lançamentos, marcas de moda, colégios, projetos culturais e conteúdos digitais virais — incluindo produções para o Colégio Perfil que ultrapassaram 1M de visualizações em 2023 e 720K em 2024.',
  ],
  mission:
    'Transformar ideias em narrativas audiovisuais autênticas, unindo estética criativa e estratégia digital para gerar impacto, conexão e relevância.',
  clients: ['Colégio Perfil', 'DASI', 'Studio MiniLab', 'TAFC Finals 40', 'Garagem SSA'],
  portraitUrl: '/media/ivo-bonfim.jpg',
  portraitAlt: 'Ivo Ventura em Salvador, Bahia',
  stats: [
    { value: '+1M', label: 'Views virais (2023)' },
    { value: '+720K', label: 'Views virais (2024)' },
    { value: '4 anos', label: 'Mercado audiovisual' },
  ],
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'ct-oto-segundo',
    title: 'C.T. Oto Segundo: Cerimônia',
    subtitle: 'Cobertura de evento · Lauro de Freitas',
    category: 'foto',
    badge: 'Evento · Cobertura',
    aspectRatio: '9/16',
    publishedAt: '2026-12-11T18:00:00Z',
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
    id: 'aftermovie-festa',
    title: 'Aftermovie: Festa e Cobertura',
    subtitle: 'Captação dinâmica · @dude.andrade_',
    category: 'eventos',
    badge: 'Festa · Aftermovie',
    aspectRatio: '9/16',
    publishedAt: '2026-06-12T18:00:00Z',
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
    id: 'garagem-ssa',
    title: 'Garagem SSA: Volkswagen Jetta GLI',
    subtitle: 'Showcase automotivo · Bela Vista Shopping',
    category: 'foto',
    badge: 'Automotivo · Comercial',
    aspectRatio: '9/16',
    publishedAt: '2025-10-04T18:00:00Z',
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
    id: 'dasi-campanha',
    title: 'Campanha DASI: O Amanhã se Costura Hoje',
    subtitle: 'Direção, captação e edição',
    category: 'edicao',
    badge: 'Campanha · Edição',
    aspectRatio: '9/16',
    publishedAt: '2025-09-18T18:00:00Z',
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
    id: 'tafc-drone',
    title: 'TAFC 40 Finals: Cobertura Aérea',
    subtitle: 'Complexo Arena Villas · Drone e highlights',
    category: 'eventos',
    badge: 'Evento · Drone',
    aspectRatio: '9/16',
    publishedAt: '2025-09-17T18:00:00Z',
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
    id: 'tafc-acao',
    title: 'TAFC 40 Finals: Quadra e Ação',
    subtitle: 'Cortes rápidos e ritmo esportivo',
    category: 'edicao',
    badge: 'Esporte · Edição',
    aspectRatio: '9/16',
    publishedAt: '2025-03-12T18:00:00Z',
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
    id: 'salvador-historia',
    title: 'Salvador é História: Pelourinho e Olodum',
    subtitle: 'Edição cultural e estética retrô',
    category: 'edicao',
    badge: 'Reel · Edição',
    aspectRatio: '9/16',
    publishedAt: '2025-01-04T18:00:00Z',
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
    id: 'ec-bahia',
    title: 'Esporte Clube Bahia: 94 Anos',
    subtitle: 'Arquibancada e narrativa documental',
    category: 'eventos',
    badge: 'Cultura · Vídeo',
    aspectRatio: '9/16',
    publishedAt: '2025-01-01T18:00:00Z',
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

export function sortPortfolioByDateDesc(items: PortfolioItem[]): PortfolioItem[] {
  return [...items].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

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
