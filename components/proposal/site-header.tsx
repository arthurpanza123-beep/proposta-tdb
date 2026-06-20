import { Logo } from "./logo"

const links = [
  { label: "Proposta", href: "#proposta" },
  { label: "Entregas", href: "#entregas" },
  { label: "Rotina", href: "#rotina" },
  { label: "Por que justo?", href: "#justificativa" },
  { label: "Investimento", href: "#investimento" },
]

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <Logo className="h-9" />

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-heading text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#investimento"
          className="font-heading text-xs uppercase tracking-widest text-foreground/90 border border-border px-4 py-2 transition-colors hover:bg-foreground hover:text-background"
        >
          Fechar projeto
        </a>
      </div>
    </header>
  )
}
