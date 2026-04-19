import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getGuide } from '@/data/guides'
import { getCategory } from '@/data/categories'
import { Badge } from '@/components/ui/badge'
import { GuideContent } from '@/components/GuideContent'
import { NotFoundPage } from '@/pages/NotFoundPage'

export function GuidePage() {
  const { slug } = useParams<{ slug: string }>()
  const guia = slug ? getGuide(slug) : undefined

  if (!guia) {
    return <NotFoundPage />
  }

  const categoria = getCategory(guia.categoriaSlug)

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      {categoria && (
        <Link
          to={`/categoria/${categoria.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          {categoria.titulo}
        </Link>
      )}

      <header className="mt-6 mb-10">
        <div className="mb-3 flex items-center gap-2">
          {guia.status === 'em-breve' ? (
            <Badge variant="secondary">Em breve</Badge>
          ) : (
            <Badge variant="success">Guia completo</Badge>
          )}
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {guia.titulo}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
          {guia.resumo}
        </p>
      </header>

      <GuideContent guide={guia} />
    </div>
  )
}
