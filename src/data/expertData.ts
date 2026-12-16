export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
}

export interface ExpertPhoto {
  id: string;
  src: string;
  alt: string;
}

export interface TrustCardItem {
  id: string;
  icon: 'compass' | 'eye' | 'shield' | 'sparkles' | 'heart' | 'user';
  title: string;
  description: string;
}

export interface ConsultationStep {
  number: string;
  title: string;
  description: string;
}

export const EXPERT_INFO = {
  name: 'Dra. Isadora Padilha',
  copyrightName: 'Isadora Padilha',
  profession: 'Dentista • Harmonização Facial com Naturalidade',
  cities: 'Natal/RN e Fortaleza/CE',
  whatsappUrl: 'https://wa.me/message/V76OOAEABFGUE1',
  instagramUrl: 'https://www.instagram.com/dra.isadorapadilha/',
  instagramHandle: '@dra.isadorapadilha',
} as const;

export const HERO_PHOTO: ExpertPhoto = {
  id: 'hero-isadora',
  src: 'https://i.imgur.com/lM7rze5.png',
  alt: 'Dra. Isadora Padilha, dentista especialista em harmonização facial com naturalidade',
};

/**
 * Foto principal da seção "Quem sou eu" (Dra. Isadora de óculos).
 */
export const ABOUT_GLASSES_PHOTO: ExpertPhoto = {
  id: 'about-glasses',
  src: 'https://i.imgur.com/Pco6w9k.png',
  alt: 'Dra. Isadora Padilha sorrindo de óculos em seu consultório',
};

/**
 * Foto de bastidores e precisão clínica posicionada na seção final.
 */
export const CLOSING_CARE_PHOTO: ExpertPhoto = {
  id: 'closing-care',
  src: 'https://i.imgur.com/qlEA0Wc.png',
  alt: 'Dra. Isadora Padilha concentrada durante atendimento clínico personalizado',
};

/**
 * Galeria de provas sociais / antes e depois.
 * Para adicionar novos resultados, basta inserir um novo objeto neste array.
 */
export const RESULTS_GALLERY: GalleryItem[] = [
  {
    id: 'resultado-1',
    src: 'https://i.imgur.com/ysqzsj3.png',
    alt: 'Resultado real de harmonização facial com naturalidade pela Dra. Isadora Padilha',
  },
  {
    id: 'resultado-2',
    src: 'https://i.imgur.com/gbJUp74.png',
    alt: 'Antes e depois de harmonização facial respeitando traços individuais',
  },
  {
    id: 'resultado-3',
    src: 'https://i.imgur.com/9JcHwqK.png',
    alt: 'Resultado real de procedimento estético facial executado por Dra. Isadora Padilha',
  },
  {
    id: 'resultado-4',
    src: 'https://i.imgur.com/BeOizI0.png',
    alt: 'Evolução natural em harmonização facial antes e depois',
  },
  {
    id: 'resultado-5',
    src: 'https://i.imgur.com/wcoYSAM.png',
    alt: 'Transformação sutil e elegante com harmonização facial',
  },
];

export const ABOUT_DIFFERENTIALS: string[] = [
  'Planejamento individualizado a partir da sua anatomia e do que você realmente deseja preservar.',
  'Olhar clínico de dentista com foco em proporção, simetria suave e zero exageros.',
  'Atendimento direto comigo do início ao retorno, em Natal/RN e Fortaleza/CE.',
  'Indicação honesta: eu só recomendo o que faz sentido para a harmonia do seu rosto.',
];

export const TRUST_CARDS: TrustCardItem[] = [
  {
    id: 'naturalidade',
    icon: 'sparkles',
    title: 'Estética sem aspecto artificial',
    description:
      'Meu compromisso é realçar seus traços e devolver frescor ao rosto sem transformar quem você é.',
  },
  {
    id: 'planejamento',
    icon: 'compass',
    title: 'Plano sob medida',
    description:
      'Nada de protocolos prontos. Cada milímetro é pensado a partir das suas linhas, proporções e rotina.',
  },
  {
    id: 'seguranca',
    icon: 'shield',
    title: 'Critério técnico e segurança',
    description:
      'Execução criteriosa baseada em anatomia facial aplicada, respeitando limites biológicos e teciduais.',
  },
  {
    id: 'escuta',
    icon: 'user',
    title: 'Atendimento direto com a Dra.',
    description:
      'Da primeira conversa ao acompanhamento pós-procedimento, todo o cuidado passa pelas minhas mãos.',
  },
  {
    id: 'transparencia',
    icon: 'eye',
    title: 'Clareza em cada etapa',
    description:
      'Você entende exatamente o que será feito, por que foi indicado e o que esperar da evolução.',
  },
  {
    id: 'cuidado',
    icon: 'heart',
    title: 'Leveza e acolhimento',
    description:
      'Um espaço tranquilo para tirar dúvidas com calma, sem pressa nem pressão para decidir na hora.',
  },
];

export const CONSULTATION_STEPS: ConsultationStep[] = [
  {
    number: '01.',
    title: 'Você chama no WhatsApp',
    description:
      'Toque no botão e envie uma mensagem rápida dizendo se prefere atendimento em Natal/RN ou Fortaleza/CE.',
  },
  {
    number: '02.',
    title: 'Escolhemos o melhor horário',
    description:
      'Combinamos diretamente o dia e o horário mais confortáveis na minha agenda para receber você com calma.',
  },
  {
    number: '03.',
    title: 'Avaliação presencial gratuita',
    description:
      'Analiso seu rosto, escuto o que incomoda você e desenho um plano realista — gratuita e sem compromisso.',
  },
];
