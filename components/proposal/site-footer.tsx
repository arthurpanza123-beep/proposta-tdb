import { Logo } from "./logo"

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-secondary/40 noise">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="font-marker text-4xl leading-tight text-foreground text-balance md:text-6xl">
          Bora botar a TDB
          <br />
          da quebrada pro mundo.
        </p>
        <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-muted-foreground">
          Topando, eu já começo a montar a identidade e a rotina de conteúdo. É só
          chamar que a gente alinha tudo.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="https://wa.me/5511999999999?text=Fala!%20Quero%20fechar%20a%20proposta%20da%20TDB."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-foreground px-7 py-4 font-heading text-sm uppercase tracking-widest text-background transition-colors hover:bg-accent"
          >
            Chamar no WhatsApp →
          </a>
          <span className="font-heading text-sm uppercase tracking-widest text-muted-foreground">
            R$ 350 por integrante · pacote completo
          </span>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <Logo className="text-2xl" />
          <p className="font-heading text-xs uppercase tracking-widest text-muted-foreground">
            Proposta comercial · Turma do Bairro · 2026
          </p>
        </div>
      </div>
    </footer>
  )
}
