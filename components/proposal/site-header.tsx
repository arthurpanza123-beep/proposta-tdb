"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Logo } from "./logo"

const links = [
  { label: "Proposta", href: "#proposta" },
  { label: "Entregas", href: "#entregas" },
  { label: "Rotina", href: "#rotina" },
  { label: "Por que justo?", href: "#justificativa" },
  { label: "Investimento", href: "#investimento" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <Logo className="h-8 md:h-9" />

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
          className="hidden font-heading text-xs uppercase tracking-widest text-foreground/90 border border-border px-4 py-2 transition-colors hover:bg-foreground hover:text-background md:inline-block"
        >
          Fechar projeto
        </a>

        {/* Botão mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors hover:bg-secondary md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <nav className="border-t border-border bg-background/95 backdrop-blur-sm md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-5 py-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/60 py-4 font-heading text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#investimento"
              onClick={() => setOpen(false)}
              className="mt-4 mb-2 inline-flex items-center justify-center bg-foreground px-4 py-3 font-heading text-xs uppercase tracking-widest text-background"
            >
              Fechar projeto
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
