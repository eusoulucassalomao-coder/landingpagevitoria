export type ProjectCategory = 'Cinematográfico' | 'Produto';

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
    id: 'oculos-apresentadora',
    number: '01',
    title: 'Óculos com Apresentadora Virtual',
    category: 'Produto',
    description:
      'Comercial envolvente com apresentadora de IA em cenário de praia ensolarado.',
    // Equivalente aos arquivos video-oculos-apresentadora.mp4 e capa-oculos-apresentadora.jpg
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-04_at_15.53.14_c706a610.mp4',
    coverSrc: '/assets/posters/capa-oculos-apresentadora.jpg',
    accentColor: '#F08BCB',
  },
  {
    id: 'oculos-esportivos',
    number: '02',
    title: 'Óculos Esportivos',
    category: 'Produto',
    description:
      'Comercial direto com ciclista na estrada e destaque visual para proteção UV 400.',
    // Equivalente aos arquivos video-oculos-esportivos.mp4 e capa-oculos-esportivos.jpg
    videoSrc: '/assets/aistudio/WhatsApp_Video_2026-12-04_at_15.53.13_73400769.mp4',
    coverSrc: '/assets/posters/capa-oculos-esportivos.jpg',
    accentColor: '#9062E8',
  },
  {
    id: 'conjunto-fitness',
    number: '03',
    title: 'Conjunto Fitness',
    category: 'Produto',
    description:
      'Apresentação da roupa de treino com foco no caimento, nos recortes e nos detalhes da modelagem.',
    videoSrc: '/assets/videos/video-conjunto-fitness.mp4',
    coverSrc: '/assets/posters/capa-conjunto-fitness.jpg',
    accentColor: '#548BFA',
  },
  {
    id: 'tenis-esportivo',
    number: '04',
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
    id: 'sandalia-feminina',
    number: '05',
    title: 'Sandália Feminina',
    category: 'Cinematográfico',
    description:
      'Cenário delicado com flores em tons de azul valorizando brilho, detalhes e elegância da peça.',
    videoSrc: '/assets/videos/video-sandalia.mp4',
    coverSrc: '/assets/posters/capa-sandalia.jpg',
    accentColor: '#F08BCB',
  },
  {
    id: 'perfume',
    number: '06',
    title: 'Perfume Pure Seduction',
    category: 'Cinematográfico',
    description:
      'Cena sofisticada com cetim, mármore e partículas de brilho destacando body splash e loção.',
    videoSrc: '/assets/videos/video-perfume.mp4',
    coverSrc: '/assets/posters/capa-perfume.jpg',
    accentColor: '#F08BCB',
  },
  {
    id: 'luvas-boxe',
    number: '07',
    title: 'Luvas de Boxe e Saco de Pancadas',
    category: 'Cinematográfico',
    description:
      'Atmosfera intensa de treino em ringue com iluminação dramática e foco em impacto.',
    placeholderIcon: 'boxing',
    accentColor: '#F08BCB',
  },
  {
    id: 'joias-destaque',
    number: '08',
    title: 'Joias Destaque',
    category: 'Cinematográfico',
    description:
      'Close-ups de alta sofisticação valorizando brilho, reflexos e acabamento refinado.',
    placeholderIcon: 'gem',
    accentColor: '#9062E8',
  },
  {
    id: 'blusa-bordada',
    number: '09',
    title: 'Blusa Bordada',
    category: 'Produto',
    description:
      'Detalhamento preciso de texturas e bordados com apresentação clara para conversão.',
    placeholderIcon: 'shirt',
    accentColor: '#9062E8',
  },
  {
    id: 'macaquinho-vermelho',
    number: '10',
    title: 'Macaquinho Vermelho',
    category: 'Produto',
    description:
      'Editorial vibrante focado no caimento da peça e impacto visual imediato em redes.',
    placeholderIcon: 'sparkles',
    accentColor: '#F08BCB',
  },
  {
    id: 'churrasqueira-eletrica',
    number: '11',
    title: 'Churrasqueira Elétrica',
    category: 'Produto',
    description:
      'Demonstração prática de uso residencial destacando praticidade e benefícios reais.',
    placeholderIcon: 'flame',
    accentColor: '#548BFA',
  },
  {
    id: 'kit-organizador-viagem',
    number: '12',
    title: 'Kit Organizador de Viagem',
    category: 'Produto',
    description:
      'Mostra objetiva de capacidade, compartimentos e praticidade para arrumação de malas.',
    placeholderIcon: 'luggage',
    accentColor: '#9062E8',
  },
];
