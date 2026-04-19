import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { categories } from '@/data/categories'
import { CategoryCard } from '@/components/CategoryCard'
import { Button } from '@/components/ui/button'

export function HomePage() {
  const ordenadas = [...categories].sort((a, b) => a.ordem - b.ordem)

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        {/* Gradient glow background */}
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(255, 102, 0, 0.18) 0%, transparent 60%), radial-gradient(ellipse 40% 50% at 30% 80%, rgba(97, 0, 183, 0.12) 0%, transparent 60%)',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/10 px-3.5 py-1 text-xs font-medium text-brand">
              <Sparkles className="h-3.5 w-3.5" />
              Para quem nunca criou um app
            </span>
            <h1 className="font-display mt-8 text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Tudo que você precisa
              <br />
              para criar seu{' '}
              <span className="text-brand-gradient font-bold">SaaS</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Um mapa com as contas, os serviços e os passos pra você sair do zero —
              sem ficar perdido no meio do caminho.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" variant="brand" asChild>
                <Link to="/categoria/editor-com-ia">
                  Começar pelo início
                  <ArrowRight />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/sobre">Como funciona</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categorias */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col gap-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Tudo organizado por categoria
          </h2>
          <p className="text-muted-foreground">
            Escolha por onde quer começar. Cada categoria tem guias com passo a passo.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ordenadas.map((categoria) => (
            <CategoryCard key={categoria.slug} category={categoria} />
          ))}
        </div>
      </section>
    </div>
  )
}
