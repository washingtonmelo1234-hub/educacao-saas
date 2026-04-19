export type AccountNeeded = {
  nome: string
  obrigatoria: boolean
  observacao?: string
}

export type ProsCons = {
  pros: string[]
  contras: string[]
}

export type Service = {
  nome: string
  link: string
  descricao: string
  prosCons?: ProsCons
  precoInicial?: string
}

export type Step = {
  titulo: string
  descricao: string
  dica?: string
  link?: LinkItem
}

export type LinkItem = {
  titulo: string
  url: string
}

export type Guide = {
  slug: string
  titulo: string
  categoriaSlug: string
  resumo: string
  status: 'completo' | 'em-breve'
  oQueE?: string
  porQuePrecisa?: string
  contasNecessarias?: AccountNeeded[]
  servicoRecomendado?: Service
  alternativas?: Service[]
  passoAPasso?: Step[]
  linksUteis?: LinkItem[]
}

export type Category = {
  slug: string
  titulo: string
  descricao: string
  icone: string
  ordem: number
  guiaSlugs: string[]
}
