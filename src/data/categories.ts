import type { Category } from './types'

export const categories: Category[] = [
  {
    slug: 'editor-com-ia',
    titulo: 'Editor com IA',
    descricao:
      'Onde você escreve o código do seu app — com ajuda de inteligência artificial para não precisar saber tudo.',
    icone: 'Sparkles',
    ordem: 1,
    guiaSlugs: ['claude-code', 'cursor', 'antigravity', 'vscode'],
  },
  {
    slug: 'versionamento',
    titulo: 'Versionamento de código',
    descricao:
      'Onde o código do seu app fica guardado de forma segura, com histórico de tudo que mudou.',
    icone: 'GitBranch',
    ordem: 2,
    guiaSlugs: ['github'],
  },
  {
    slug: 'design-ui',
    titulo: 'Design e UI',
    descricao:
      'Como fazer seu app ficar bonito e profissional — mesmo sem ser designer.',
    icone: 'Palette',
    ordem: 3,
    guiaSlugs: ['shadcn-ui', 'v0', 'figma'],
  },
  {
    slug: 'api-e-seguranca',
    titulo: 'API e segurança',
    descricao:
      'Todo serviço que você usa te dá "senhas especiais" (chaves, tokens, segredos). Aqui você aprende o que são — e como não deixar vazar.',
    icone: 'Shield',
    ordem: 4,
    guiaSlugs: ['chaves-e-segredos'],
  },
  {
    slug: 'banco-de-dados',
    titulo: 'Banco de dados',
    descricao:
      'Onde seu app guarda as informações dos usuários — cadastros, pedidos, tudo que precisa persistir.',
    icone: 'Database',
    ordem: 5,
    guiaSlugs: ['supabase'],
  },
  {
    slug: 'autenticacao',
    titulo: 'Autenticação',
    descricao:
      'Sistema de cadastro, login e recuperação de senha. Também resolve login com Google, GitHub, etc.',
    icone: 'KeyRound',
    ordem: 6,
    guiaSlugs: ['supabase-auth', 'clerk'],
  },
  {
    slug: 'hospedagem',
    titulo: 'Hospedagem',
    descricao:
      'Onde seu app vai morar na internet — o serviço que deixa o site acessível no mundo todo.',
    icone: 'Cloud',
    ordem: 7,
    guiaSlugs: ['vercel', 'hostinger-vps'],
  },
  {
    slug: 'dominio',
    titulo: 'Domínio',
    descricao:
      'O endereço do seu app (ex.: meusaas.com.br). É o nome que as pessoas digitam no navegador.',
    icone: 'Globe',
    ordem: 8,
    guiaSlugs: ['cloudflare-registrar', 'registro-br'],
  },
  {
    slug: 'pagamentos',
    titulo: 'Pagamentos',
    descricao:
      'Como cobrar dos seus usuários — assinaturas, vendas avulsas, cartão, Pix.',
    icone: 'CreditCard',
    ordem: 9,
    guiaSlugs: ['stripe', 'asaas', 'mercado-pago'],
  },
  {
    slug: 'email',
    titulo: 'Email transacional',
    descricao:
      'Para enviar emails automáticos do seu app — confirmação de cadastro, recuperação de senha, recibos.',
    icone: 'Mail',
    ordem: 10,
    guiaSlugs: ['resend'],
  },
  {
    slug: 'analytics',
    titulo: 'Analytics e métricas',
    descricao:
      'Para entender quem usa seu app, o que funciona e o que precisa melhorar.',
    icone: 'BarChart3',
    ordem: 11,
    guiaSlugs: ['vercel-analytics', 'posthog'],
  },
]

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug)
}

export function getCategoryByGuideSlug(guideSlug: string) {
  return categories.find((c) => c.guiaSlugs.includes(guideSlug))
}
