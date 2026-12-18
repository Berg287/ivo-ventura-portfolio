export interface HeroMediaConfig {
  /** Recorte PNG transparente do Ivo em destaque no Hero 3D. */
  cutoutUrl: string;
  /** Fundo cinematográfico de lente apontada para o usuário. */
  cinemaLensUrl: string;
  /** Fotos dos 3 pilares usadas na Intro e na narrativa de scroll. */
  videomakerUrl: string;
  editorUrl: string;
  photographerUrl: string;
  /** Foto usada no comparativo de color grading. */
  gradingSampleUrl: string;
}

export interface SiteConfig {
  brandName: string;
  handle: string;
  personalHandle: string;
  instagramUrl: string;
  personalInstagramUrl: string;
  email: string;
  phoneDisplay: string;
  whatsappPhone: string;
  linkedinLabel: string;
  city: string;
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
  email: 'ivodomkt@gmail.com',
  phoneDisplay: '(71) 98658-9806',
  whatsappPhone: '5571986589806',
  linkedinLabel: 'Ivo Ventura',
  city: 'Salvador, BA',
  // Substituir pelo nome e link da sua empresa
  agencyName: 'Studio Digital',
  agencyUrl: '#contato',
  heroMedia: {
    cutoutUrl: '/media/ivo-cutout.png',
    cinemaLensUrl: '/media/cinema-lens-bg.jpg',
    videomakerUrl: '/media/ivo-videomaker.jpg',
    editorUrl: '/media/ivo-editor.jpg',
    photographerUrl: '/media/ivo-fotografo.jpg',
    gradingSampleUrl: '/media/ivo-fotografo.jpg',
  },
};
