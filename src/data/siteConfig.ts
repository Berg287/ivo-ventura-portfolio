export interface HeroMediaConfig {
  /** Atmosfera de evento ao fundo (obrigatória). */
  backgroundUrl: string;
  /** PNG recortado opcional do profissional/câmera para profundidade 3D separada. */
  foregroundCutoutUrl?: string;
}

export interface SiteConfig {
  brandName: string;
  handle: string;
  instagramUrl: string;
  city: string;
  whatsappPhone: string;
  agencyName: string;
  agencyUrl: string;
  heroMedia: HeroMediaConfig;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Ivo Ventura',
  handle: '@ivodomkt',
  instagramUrl: 'https://www.instagram.com/ivodomkt',
  city: 'Salvador—BA',
  // Substituir pelo número real do Ivo no formato DDI + DDD + número
  whatsappPhone: '5571999999999',
  // Substituir pelo nome e link da sua empresa
  agencyName: '[Sua Empresa]',
  agencyUrl: '#contato',
  heroMedia: {
    backgroundUrl:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1800&q=80',
    foregroundCutoutUrl:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=85',
  },
};
