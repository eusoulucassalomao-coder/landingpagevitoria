export const WHATSAPP_NUMBER = '5575982590800';
export const WHATSAPP_DISPLAY = '(75) 98259-0800';
export const INSTAGRAM_HANDLE = '@Victoria_nascimento18';
export const INSTAGRAM_URL = 'https://instagram.com/Victoria_nascimento18';

export const WHATSAPP_DEFAULT_URL =
  'https://wa.me/5575982590800?text=Olá!%20Vi%20o%20portfólio%20da%20Prisma%20Creator%20e%20quero%20um%20orçamento.';

export function buildPlanWhatsAppUrl(planName: string, videosLabel: string, price: string): string {
  const message = `Olá! Vi o portfólio da Prisma Creator e tenho interesse no pacote ${planName} (${videosLabel} — ${price}). Gostaria de saber os próximos passos!`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(): string {
  const message =
    'Olá! Vi os serviços da Prisma Creator no portfólio e gostaria de solicitar um orçamento para minha marca.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'clapperboard' | 'user-check' | 'package' | 'sparkles' | 'compass' | 'share-2';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'videos-publicitarios',
    title: 'Produção de Vídeos Publicitários',
    description:
      'Comerciais completos com estética de estúdio para destacar produtos e campanhas com alto impacto visual.',
    icon: 'clapperboard',
  },
  {
    id: 'apresentadores-virtuais',
    title: 'Apresentadores Virtuais com IA',
    description:
      'Porta-vozes digitais naturais que apresentam benefícios e geram conexão imediata com o consumidor.',
    icon: 'user-check',
  },
  {
    id: 'demonstracoes-produtos',
    title: 'Demonstrações de Produtos',
    description:
      'Apresentações claras de textura, uso e diferenciais para acelerar a decisão de compra do cliente.',
    icon: 'package',
  },
  {
    id: 'campanhas-criativas',
    title: 'Campanhas Criativas',
    description:
      'Conceitos visuais originais pensados para lançamentos, datas sazonais e posicionamento de marca.',
    icon: 'sparkles',
  },
  {
    id: 'narrativas-visuais',
    title: 'Narrativas Visuais',
    description:
      'Histórias envolventes com direção de luz e ritmo cinematográfico que despertam desejo genuíno.',
    icon: 'compass',
  },
  {
    id: 'conteudos-redes-sociais',
    title: 'Conteúdos para Redes Sociais',
    description:
      'Peças verticais 9:16 pensadas para retenção em Reels, TikTok e anúncios pagos de alta performance.',
    icon: 'share-2',
  },
];

export interface PricingPackage {
  id: string;
  name: string;
  videosLabel: string;
  price: string;
  unitNote: string;
  featured?: boolean;
  includes: string[];
}

const COMMON_INCLUDES = [
  'Roteiro publicitário',
  'Produção com Inteligência Artificial',
  'Edição e finalização',
  'Uma rodada de ajustes',
  'Formato personalizado conforme o projeto',
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'avulso',
    name: 'Avulso',
    videosLabel: '1 vídeo',
    price: 'R$ 30,00',
    unitNote: 'Ideal para testar um produto',
    includes: COMMON_INCLUDES,
  },
  {
    id: 'essencial',
    name: 'Essencial',
    videosLabel: '3 vídeos',
    price: 'R$ 75,00',
    unitNote: 'R$ 25,00 por vídeo',
    includes: COMMON_INCLUDES,
  },
  {
    id: 'profissional',
    name: 'Profissional',
    videosLabel: '5 vídeos',
    price: 'R$ 120,00',
    unitNote: 'R$ 24,00 por vídeo · Mais escolhido',
    featured: true,
    includes: COMMON_INCLUDES,
  },
  {
    id: 'premium',
    name: 'Premium',
    videosLabel: '10 vídeos',
    price: 'R$ 250,00',
    unitNote: 'Escala completa para campanhas',
    includes: COMMON_INCLUDES,
  },
];

export interface CommercialTerm {
  id: string;
  title: string;
  detail: string;
}

export const COMMERCIAL_TERMS: CommercialTerm[] = [
  {
    id: 'pagamento',
    title: '50% do pagamento na contratação e 50% antes da entrega final.',
    detail:
      'O sinal de 50% garante a reserva da produção e o início do roteiro. Os 50% restantes são quitados após a visualização da prévia final, antes do envio dos arquivos em alta definição.',
  },
  {
    id: 'rodada-ajustes',
    title: 'Uma rodada de ajustes incluída.',
    detail:
      'Cada pacote contempla uma rodada consolidada de refinamentos em ritmo, legendas, trilha ou detalhes de edição após a entrega da primeira versão.',
  },
  {
    id: 'correcoes-tecnicas',
    title: 'Correções de erros técnicos ou divergências do briefing aprovado sem custo adicional.',
    detail:
      'Qualquer inconsistência visual, falha técnica ou desacordo em relação ao que foi aprovado no briefing inicial é corrigido integralmente sem cobrança extra.',
  },
  {
    id: 'alteracoes-extras',
    title: 'Alterações significativas após a aprovação do conceito poderão ter cobrança adicional.',
    detail:
      'Mudanças de produto, troca completa de cenário, novo roteiro ou alterações estruturais após o conceito aprovado demandam nova geração e orçamento proporcional.',
  },
  {
    id: 'prazos',
    title: 'Prazos combinados conforme quantidade e complexidade do projeto.',
    detail:
      'Antes de iniciar, alinhamos um cronograma claro e realista de acordo com o pacote contratado e o nível de direção visual solicitado.',
  },
  {
    id: 'aprovacao-briefing',
    title: 'Briefing e conceito aprovados antes do início da produção.',
    detail:
      'Toda produção começa somente após sua validação do briefing, garantindo alinhamento total entre expectativa, estética e objetivo comercial.',
  },
];
