import { Logo } from "./logo"
import { Reveal } from "./reveal"

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-secondary/40 noise">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <Reveal>
          <p className="font-marker text-4xl leading-tight text-foreground text-balance md:text-6xl">
            Bora botar a TDB
            <br />
            da quebrada pro mundo.
          </p>
          <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-muted-foreground">
            Topando, eu já começo a montar a identidade e a rotina de conteúdo. É só
            alinhar os detalhes e a gente bota pra rodar.
          </p>

          <div className="mt-10 inline-flex flex-col gap-1 border-l-2 border-accent pl-5">
            <span className="font-marker text-3xl text-accent">R$ 350</span>
            <span className="font-heading text-sm uppercase tracking-widest text-muted-foreground">
              por integrante · pacote completo
            </span>
          </div>
        </Reveal>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <Logo className="h-10" />
          <p className="font-heading text-xs uppercase tracking-widest text-muted-foreground">
            Proposta comercial · Turma do Bairro · 2026
          </p>
        </div>
      </div>
    </footer>
  )
}
