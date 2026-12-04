export type ProjectCategory = 'Cinematográfico' | 'Comercial direto';

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: ProjectCategory;
  description: string;
  /**
   * Caminho do vídeo 9:16 (ex: "/assets/videos/video-tenis.mp4").
   * Deixe undefined para exibir o card elegante "Vídeo em breve".
   */
  videoSrc?: string;
  /**
   * Caminho da imagem de capa (ex: "/assets/posters/capa-tenis.jpg").
   */
  coverSrc?: string;
  /**
   * Ícone identificador para projetos sem vídeo publicado ainda.
   */
  placeholderIcon?:
    | 'boxing'
    | 'gem'
    | 'sandal'
    | 'fitness'
    | 'shirt'
    | 'sparkles'
    | 'flame'
    | 'luggage';
  accentColor: string;
}

/**
 * Catálogo de projetos da PRISMA CREATOR.
 * Para publicar vídeo em qualquer item "Vídeo em breve", adicione os caminhos
 * em `videoSrc` e `coverSrc` (ex: video-luvas.mp4 e capa-luvas.jpg).
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'tenis-esportivo',
    number: '01',
    title: 'Tênis Esportivo',
    category: 'Cinematográfico',
    description:
      'Anúncio cinematográfico com corrida noturna na cidade e reflexos em asfalto molhado.',
    // Equivalente aos arquivos video-tenis.mp4 e capa-tenis.jpg
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-04_at_15.53.13__1__bd0ef3b3.mp4',
    coverSrc: '/assets/posters/capa-tenis.jpg',
    accentColor: '#548BFA',
  },
  {
    id: 'oculos-apresentadora',
    number: '02',
    title: 'Óculos com Apresentadora Virtual',
    category: 'Comercial direto',
    description:
      'Comercial envolvente com apresentadora de IA em cenário de praia ensolarado.',
    // Equivalente aos arquivos video-oculos-apresentadora.mp4 e capa-oculos-apresentadora.jpg
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-04_at_15.53.14_c706a610.mp4',
    coverSrc: '/assets/posters/capa-oculos-apresentadora.jpg',
    accentColor: '#F08BCB',
  },
  {
    id: 'oculos-esportivos',
    number: '03',
    title: 'Óculos Esportivos',
    category: 'Comercial direto',
    description:
      'Comercial direto com ciclista na estrada e destaque visual para proteção UV 400.',
    // Equivalente aos arquivos video-oculos-esportivos.mp4 e capa-oculos-esportivos.jpg
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-04_at_15.53.13_73400769.mp4',
    coverSrc: '/assets/posters/capa-oculos-esportivos.jpg',
    accentColor: '#9062E8',
  },
  {
    id: 'luvas-boxe',
    number: '04',
    title: 'Luvas de Boxe e Saco de Pancadas',
    category: 'Cinematográfico',
    description:
      'Atmosfera intensa de treino em ringue com iluminação dramática e foco em impacto.',
    placeholderIcon: 'boxing',
    accentColor: '#F08BCB',
  },
  {
    id: 'joias-destaque',
    number: '05',
    title: 'Joias Destaque',
    category: 'Cinematográfico',
    description:
      'Close-ups de alta sofisticação valorizando brilho, reflexos e acabamento refinado.',
    placeholderIcon: 'gem',
    accentColor: '#9062E8',
  },
  {
    id: 'sandalia-feminina',
    number: '06',
    title: 'Sandália Feminina',
    category: 'Comercial direto',
    description:
      'Apresentação leve e elegante destacando conforto, design e versatilidade no uso.',
    placeholderIcon: 'sandal',
    accentColor: '#F08BCB',
  },
  {
    id: 'conjunto-fitness',
    number: '07',
    title: 'Conjunto Fitness',
    category: 'Cinematográfico',
    description:
      'Movimento dinâmico com estética esportiva contemporânea e valorização da modelagem.',
    placeholderIcon: 'fitness',
    accentColor: '#548BFA',
  },
  {
    id: 'blusa-bordada',
    number: '08',
    title: 'Blusa Bordada',
    category: 'Comercial direto',
    description:
      'Detalhamento preciso de texturas e bordados com apresentação clara para conversão.',
    placeholderIcon: 'shirt',
    accentColor: '#9062E8',
  },
  {
    id: 'macaquinho-vermelho',
    number: '09',
    title: 'Macaquinho Vermelho',
    category: 'Comercial direto',
    description:
      'Editorial vibrante focado no caimento da peça e impacto visual imediato em redes.',
    placeholderIcon: 'sparkles',
    accentColor: '#F08BCB',
  },
  {
    id: 'churrasqueira-eletrica',
    number: '10',
    title: 'Churrasqueira Elétrica',
    category: 'Comercial direto',
    description:
      'Demonstração prática de uso residencial destacando praticidade e benefícios reais.',
    placeholderIcon: 'flame',
    accentColor: '#548BFA',
  },
  {
    id: 'kit-organizador-viagem',
    number: '11',
    title: 'Kit Organizador de Viagem',
    category: 'Comercial direto',
    description:
      'Mostra objetiva de capacidade, compartimentos e praticidade para arrumação de malas.',
    placeholderIcon: 'luggage',
    accentColor: '#9062E8',
  },
];
