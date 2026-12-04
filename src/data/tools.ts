export type ToolIconKey = 'pen-tool' | 'image' | 'video' | 'sliders';

export interface CreativeToolCategory {
  id: string;
  title: string;
  description: string;
  icon: ToolIconKey;
}

/**
 * Etapas e capacidades tecnológicas editáveis da PRISMA CREATOR.
 * Mantenha os nomes genéricos sem citar marcas comerciais de ferramentas.
 */
export const CREATIVE_TOOLS: CreativeToolCategory[] = [
  {
    id: 'roteiro-criacao',
    title: 'Roteiro e criação',
    description:
      'Estruturação narrativa, ganchos de atenção e direcionamento estratégico adaptados ao perfil do público.',
    icon: 'pen-tool',
  },
  {
    id: 'geracao-imagens',
    title: 'Geração de imagens',
    description:
      'Composição de cenários exclusivos, direção de arte luminosa e enquadramentos fotorrealistas sob medida.',
    icon: 'image',
  },
  {
    id: 'geracao-videos',
    title: 'Geração de vídeos',
    description:
      'Animação fluida de cenas, movimento de câmera cinematográfico e apresentadores virtuais realistas.',
    icon: 'video',
  },
  {
    id: 'edicao-finalizacao',
    title: 'Edição e finalização',
    description:
      'Ritmo de corte dinâmico, tratamento de cor, design sonoro e exportação otimizada para cada plataforma.',
    icon: 'sliders',
  },
];
