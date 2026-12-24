export interface HeroProductItem {
  id: 'mirror' | 'lantern' | 'kaftan' | 'tagine' | 'necklace';
  title: string;
  subtitle: string;
  imageSrc: string;
  alt: string;
  enterDelay: string;
  // Tight visible bounding box inside the 16:9 studio stage
  stageStyle: {
    left: string;
    top?: string;
    bottom?: string;
    width: string;
    aspectRatio: string;
  };
  // Exact crop offset to strip transparent PNG padding so hover hitbox matches visible silhouette
  imgStyle: {
    width: string;
    left: string;
    top: string;
  };
  // Grounded contact shadow aligned independently beneath/behind the piece
  shadowStyle: {
    left: string;
    top?: string;
    bottom?: string;
    width: string;
    height: string;
    kind: 'wall' | 'pedestal' | 'floor';
  };
  labelPositionClass: string;
  zIndexClass: string;
}

export const HERO_BACKGROUND_SRC =
  '/assets/aistudio/Gemini_Generated_Image_63e3e430181f3b7e_1__fcf7353e.jpeg';

// Reference full scene used seamlessly for the left arch + draped red Moroccan rug
export const HERO_LEFT_ARCH_RUG_SRC =
  '/assets/aistudio/Gemini_Generated_Image_9ae00c3d34e159a1_48c95845.jpeg';

export const HERO_RUG_INFO = {
  title: 'Tapis marocain tissé',
  subtitle: 'Coopératives textiles · Vente en ligne & WhatsApp',
};

export const HERO_PRODUCTS: HeroProductItem[] = [
  {
    id: 'mirror',
    title: 'Miroir ciselé',
    subtitle: 'Artisanat & déco · Site vitrine + galerie',
    imageSrc:
      '/assets/aistudio/Gemini_Generated_Image_8ccaca1e40f014e1_fddb6d27.png',
    alt: 'Miroir marocain ciselé à arche traditionnelle',
    enterDelay: '80ms',
    stageStyle: {
      left: '60.4%',
      top: '9.8%',
      width: '17.5%',
      aspectRatio: '535 / 778',
    },
    imgStyle: {
      width: '167.22%',
      left: '-33.61%',
      top: '-22.30%',
    },
    shadowStyle: {
      left: '59.3%',
      top: '11.4%',
      width: '17.6%',
      height: '45.2%',
      kind: 'wall',
    },
    labelPositionClass: 'left-1/2 -translate-x-1/2 -top-11',
    zIndexClass: 'z-10',
  },
  {
    id: 'lantern',
    title: 'Lanterne en laiton',
    subtitle: 'Luminaire & atelier · Catalogue WhatsApp',
    imageSrc:
      '/assets/aistudio/Gemini_Generated_Image_3a869e8806502a42_fff783ba.png',
    alt: 'Lanterne marocaine ajourée en laiton doré posée sur un socle en pierre',
    enterDelay: '160ms',
    stageStyle: {
      left: '49.4%',
      bottom: '26.2%',
      width: '10.6%',
      aspectRatio: '399 / 995',
    },
    imgStyle: {
      width: '224.22%',
      left: '-60.31%',
      top: '-4.62%',
    },
    shadowStyle: {
      left: '49.1%',
      bottom: '25.0%',
      width: '11.2%',
      height: '2.8%',
      kind: 'pedestal',
    },
    labelPositionClass: 'left-1/2 -translate-x-1/2 -top-12',
    zIndexClass: 'z-20',
  },
  {
    id: 'kaftan',
    title: 'Caftan brodé',
    subtitle: 'Mode & coopératives · Boutique en ligne',
    imageSrc:
      '/assets/aistudio/Gemini_Generated_Image_f424b67a41b66b12_676fc7bb.png',
    alt: 'Caftan marocain blanc brodé de fil vert émeraude sur mannequin',
    enterDelay: '240ms',
    stageStyle: {
      left: '72.7%',
      bottom: '9.6%',
      width: '18.2%',
      aspectRatio: '414 / 923',
    },
    imgStyle: {
      width: '215.98%',
      left: '-57.24%',
      top: '-13.35%',
    },
    shadowStyle: {
      left: '74.2%',
      bottom: '8.6%',
      width: '15.0%',
      height: '2.8%',
      kind: 'floor',
    },
    labelPositionClass: 'left-1/2 -translate-x-1/2 -top-11',
    zIndexClass: 'z-[25]',
  },
  {
    id: 'tagine',
    title: 'Tajine en terre cuite',
    subtitle: 'Poterie & terroir · Commandes WhatsApp',
    imageSrc:
      '/assets/aistudio/Gemini_Generated_Image_63eb3bf879fe08f0-removebg_6e90df76.png',
    alt: 'Tajine artisanal marocain en terre cuite gravé posé sur une dalle de pierre',
    enterDelay: '320ms',
    stageStyle: {
      left: '57.4%',
      bottom: '11.2%',
      width: '19.2%',
      aspectRatio: '546 / 398',
    },
    imgStyle: {
      width: '163.92%',
      left: '-31.87%',
      top: '-119.60%',
    },
    shadowStyle: {
      left: '59.6%',
      bottom: '10.4%',
      width: '14.8%',
      height: '2.6%',
      kind: 'floor',
    },
    labelPositionClass: 'left-1/2 -translate-x-1/2 -top-11',
    zIndexClass: 'z-30',
  },
  {
    id: 'necklace',
    title: 'Collier amazigh',
    subtitle: 'Bijoux & créatrices · Vitrine sur mesure',
    imageSrc:
      '/assets/aistudio/Gemini_Generated_Image_991af04c58471d34_7e57cdbd.png',
    alt: 'Collier amazigh en argent et perles noires présenté sur un buste en bois clair',
    enterDelay: '400ms',
    stageStyle: {
      left: '85.8%',
      bottom: '3.4%',
      width: '10.0%',
      aspectRatio: '436 / 893',
    },
    imgStyle: {
      width: '205.28%',
      left: '-52.29%',
      top: '-12.32%',
    },
    shadowStyle: {
      left: '86.2%',
      bottom: '2.4%',
      width: '9.2%',
      height: '2.4%',
      kind: 'floor',
    },
    labelPositionClass: 'right-0 -top-12',
    zIndexClass: 'z-[35]',
  },
];
