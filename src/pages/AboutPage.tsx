import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Sobre o Guia SaaS
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        Um guia prático, em português, para quem quer criar seu próprio SaaS
        mas não sabe por onde começar.
      </p>

      <div className="mt-10 space-y-8 text-base leading-relaxed text-muted-foreground">
        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            O que é
          </h2>
          <p>
            O Guia SaaS <strong className="text-foreground">não cria seu app</strong>.
            Ele mostra o caminho: quais contas abrir, quais serviços contratar
            (com plano grátis sempre que possível), e como conectar tudo. Você
            continua sendo o responsável por construir — a gente só tira o
            "não sei por onde começar" da frente.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Pra quem é
          </h2>
          <p>
            Para quem está dando o primeiro passo na criação de um produto
            digital. Não exige experiência em programação — as ferramentas
            recomendadas usam IA (Cursor, Claude Code, v0) que ajudam a
            escrever o código pra você.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Como usar
          </h2>
          <p>
            A ordem das categorias é uma sugestão de caminho. Comece pelo{' '}
            <Link to="/categoria/editor-com-ia" className="text-brand hover:underline">
              Editor com IA
            </Link>{' '}
            e siga até{' '}
            <Link to="/categoria/analytics" className="text-brand hover:underline">
              Analytics
            </Link>
            . Cada guia é independente — você pode pular o que não fizer sentido
            pro seu caso.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Por que confiar nas recomendações
          </h2>
          <p>
            Os serviços recomendados são os que:{' '}
            <strong className="text-foreground">(1)</strong> têm plano grátis
            generoso,{' '}
            <strong className="text-foreground">(2)</strong> são usados por
            empresas de verdade em produção, e{' '}
            <strong className="text-foreground">(3)</strong> têm documentação
            acessível. Sempre apresentamos alternativas — você decide.
          </p>
        </section>
      </div>

      <div className="mt-12">
        <Button variant="brand" size="lg" asChild>
          <Link to="/">
            Ver todas as categorias
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  )
}
