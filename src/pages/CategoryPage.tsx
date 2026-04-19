import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getCategory } from '@/data/categories'
import { getGuidesByCategory } from '@/data/guides'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Icon } from '@/components/Icon'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const categoria = slug ? getCategory(slug) : undefined

  if (!categoria) {
    return <NotFoundPage />
  }

  const guias = getGuidesByCategory(categoria.slug)

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para todas as categorias
      </Link>

      <header className="mt-6 flex items-start gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-brand/10 text-brand">
          <Icon name={categoria.icone} className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {categoria.titulo}
          </h1>
          <p className="mt-2 text-base text-muted-foreground sm:text-lg">
            {categoria.descricao}
          </p>
        </div>
      </header>

      <section className="mt-10">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Guias disponíveis
        </h2>
        <div className="space-y-3">
          {guias.map((guia) => (
            <Link
              key={guia.slug}
              to={`/guia/${guia.slug}`}
              className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
            >
              <Card className="transition-all hover:border-brand/40 hover:shadow-sm">
                <CardContent className="flex items-center justify-between gap-4 p-5">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-foreground">
                        {guia.titulo}
                      </h3>
                      {guia.status === 'em-breve' ? (
                        <Badge variant="secondary">Em breve</Badge>
                      ) : (
                        <Badge variant="success">Pronto</Badge>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {guia.resumo}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-brand" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
