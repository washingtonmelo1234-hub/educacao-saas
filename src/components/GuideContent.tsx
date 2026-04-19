import { ExternalLink, Check, X, ArrowUpRight, CircleCheck, Info } from 'lucide-react'
import type { Guide } from '@/data/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

type GuideContentProps = {
  guide: Guide
}

export function GuideContent({ guide }: GuideContentProps) {
  if (guide.status === 'em-breve') {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/30 p-12 text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
          Em breve
        </p>
        <h2 className="mt-3 text-2xl font-semibold text-foreground">
          Esse guia está sendo escrito
        </h2>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          {guide.resumo}
        </p>
      </div>
    )
  }

  return (
    <article className="space-y-12">
      {guide.oQueE && (
        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">O que é</h2>
          {guide.oQueE.split('\n\n').map((paragrafo, i) => (
            <p
              key={i}
              className="mt-3 text-base leading-relaxed text-muted-foreground first:mt-0"
            >
              {paragrafo}
            </p>
          ))}
        </section>
      )}

      {guide.porQuePrecisa && (
        <section>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Por que você precisa
          </h2>
          {guide.porQuePrecisa.split('\n\n').map((paragrafo, i) => (
            <p
              key={i}
              className="mt-3 text-base leading-relaxed text-muted-foreground first:mt-0"
            >
              {paragrafo}
            </p>
          ))}
        </section>
      )}

      {guide.contasNecessarias && guide.contasNecessarias.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            Contas e requisitos
          </h2>
          <ul className="space-y-3">
            {guide.contasNecessarias.map((conta) => (
              <li
                key={conta.nome}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
              >
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{conta.nome}</span>
                    <Badge variant={conta.obrigatoria ? 'brand' : 'secondary'}>
                      {conta.obrigatoria ? 'Obrigatória' : 'Opcional'}
                    </Badge>
                  </div>
                  {conta.observacao && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {conta.observacao}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {guide.servicoRecomendado && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            Serviço recomendado
          </h2>
          <Card className="border-brand/40 bg-brand/5">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle className="text-xl">
                    {guide.servicoRecomendado.nome}
                  </CardTitle>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {guide.servicoRecomendado.descricao}
                  </p>
                </div>
                <Button variant="brand" size="sm" asChild>
                  <a
                    href={guide.servicoRecomendado.link}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Abrir site
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
              {guide.servicoRecomendado.precoInicial && (
                <p className="mt-2 text-sm">
                  <span className="font-medium text-foreground">Preço:</span>{' '}
                  <span className="text-muted-foreground">
                    {guide.servicoRecomendado.precoInicial}
                  </span>
                </p>
              )}
            </CardHeader>
            {guide.servicoRecomendado.prosCons && (
              <CardContent className="pt-0">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                      <Check className="h-4 w-4" />
                      Vantagens
                    </h4>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {guide.servicoRecomendado.prosCons.pros.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="text-emerald-500">•</span>
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-amber-700 dark:text-amber-400">
                      <X className="h-4 w-4" />
                      Atenção
                    </h4>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {guide.servicoRecomendado.prosCons.contras.map((c) => (
                        <li key={c} className="flex gap-2">
                          <span className="text-amber-500">•</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        </section>
      )}

      {guide.alternativas && guide.alternativas.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            Alternativas
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {guide.alternativas.map((alt) => (
              <Card key={alt.nome}>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-foreground">{alt.nome}</h3>
                    <a
                      href={alt.link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-muted-foreground hover:text-brand"
                      aria-label={`Abrir site do ${alt.nome}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {alt.descricao}
                  </p>
                  {alt.precoInicial && (
                    <p className="mt-2 text-xs font-medium text-muted-foreground">
                      {alt.precoInicial}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {guide.passoAPasso && guide.passoAPasso.length > 0 && (
        <section>
          <h2 className="mb-6 text-xl font-semibold text-foreground">
            Passo a passo
          </h2>
          <ol className="space-y-5">
            {guide.passoAPasso.map((step, idx) => (
              <li key={idx} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-foreground">
                  {idx + 1}
                </span>
                <div className="flex-1 pb-2">
                  <h3 className="font-semibold text-foreground">{step.titulo}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.descricao}
                  </p>
                  {step.link && (
                    <a
                      href={step.link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-brand/40 bg-brand/10 px-3 py-1.5 text-sm font-medium text-brand transition-colors hover:bg-brand/20"
                    >
                      {step.link.titulo}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {step.dica && (
                    <div className="mt-3 flex gap-2 rounded-md border-l-2 border-brand bg-muted/50 p-3 text-sm">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                      <span className="text-foreground">
                        <span className="font-medium">Dica: </span>
                        {step.dica}
                      </span>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {guide.linksUteis && guide.linksUteis.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-foreground">
            Links úteis
          </h2>
          <ul className="space-y-2">
            {guide.linksUteis.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
                >
                  {link.titulo}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
