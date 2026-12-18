export interface HeroMediaConfig {
  /** Retrato principal do Ivo exibido no palco 3D do Hero. */
  portraitUrl: string;
  /** Imagem secundária usada na seção Conhecer o Profissional / Comparativo. */
  secondaryUrl: string;
}

export interface SiteConfig {
  brandName: string;
  handle: string;
  personalHandle: string;
  instagramUrl: string;
  personalInstagramUrl: string;
  city: string;
  whatsappPhone: string;
  agencyName: string;
  agencyUrl: string;
  heroMedia: HeroMediaConfig;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Ivo Ventura',
  handle: '@ivodomkt',
  personalHandle: '@_ivofilipe',
  instagramUrl: 'https://www.instagram.com/ivodomkt',
  personalInstagramUrl: 'https://www.instagram.com/_ivofilipe',
  city: 'Salvador, BA',
  // Substituir pelo número real do Ivo no formato DDI + DDD + número
  whatsappPhone: '5571999999999',
  // Substituir pelo nome e link da sua empresa
  agencyName: '[Sua Empresa]',
  agencyUrl: '#contato',
  heroMedia: {
    portraitUrl: '/media/ivo-hero.jpg',
    secondaryUrl: '/media/ivo-bonfim.jpg',
  },
};
