import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-medium uppercase tracking-wide text-brand">
        404
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 text-muted-foreground">
        O guia ou categoria que você procura não existe (ainda).
      </p>
      <Button variant="brand" className="mt-6" asChild>
        <Link to="/">Voltar para o início</Link>
      </Button>
    </div>
  )
}
