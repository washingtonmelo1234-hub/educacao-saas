import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Category } from '@/data/types'
import { getGuidesByCategory } from '@/data/guides'
import { Card, CardContent } from '@/components/ui/card'
import { Icon } from '@/components/Icon'

type CategoryCardProps = {
  category: Category
}

export function CategoryCard({ category }: CategoryCardProps) {
  const guias = getGuidesByCategory(category.slug)
  const completos = guias.filter((g) => g.status === 'completo').length

  return (
    <Link
      to={`/categoria/${category.slug}`}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
    >
      <Card className="h-full transition-all hover:border-brand/40 hover:shadow-md">
        <CardContent className="flex h-full flex-col gap-4 p-6">
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Icon name={category.icone} className="h-5 w-5" />
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              {completos}/{guias.length} pronto{guias.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              {category.titulo}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {category.descricao}
            </p>
          </div>

          <div className="flex items-center gap-1 text-sm font-medium text-brand">
            Ver guias
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
