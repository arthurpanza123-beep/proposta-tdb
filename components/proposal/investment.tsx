import { Check } from "lucide-react"

const includes = [
  "2 a 4 vídeos postados por dia",
  "Site oficial completo do projeto",
  "Identidade visual do zero",
  "Gestão total do Instagram",
  "5 vídeos de prévia no YouTube",
  "Produção e edição contínua",
]

// "Valor de mercado" para mostrar o quanto a proposta entrega
const market = [
  { label: "Gestão de redes (mensal)", value: "R$ 1.200+" },
  { label: "Criação de site", value: "R$ 1.500+" },
  { label: "Identidade visual", value: "R$ 1.000+" },
  { label: "Edição de +60 vídeos", value: "R$ 1.800+" },
]

export function Investment() {
  return (
    <section id="investimento" className="relative border-t border-border bg-background py-24 noise">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 flex items-center gap-3 font-heading text-xs uppercase tracking-[0.35em] text-accent">
            <span className="h-px w-10 bg-accent" />
            Investimento
          </p>
          <h2 className="font-marker text-4xl leading-tight text-foreground text-balance md:text-6xl">
            Muito trabalho. Preço de quebrada.
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden border border-border bg-border lg:grid-cols-[1.4fr_1fr]">
          {/* Preço principal */}
          <div className="flex flex-col justify-between gap-8 bg-card p-8 md:p-10">
            <div>
              <p className="font-heading text-sm uppercase tracking-widest text-muted-foreground">
                Pacote completo TDB
              </p>
              <div className="mt-4 flex items-end gap-4">
                <span className="font-marker text-6xl text-foreground md:text-7xl">
                  R$ 1.750
                </span>
                <span className="mb-2 font-sans text-sm text-muted-foreground">
                  no projeto inteiro
                </span>
              </div>

              <div className="mt-6 inline-flex items-center gap-3 border border-accent/40 bg-accent/10 px-5 py-3">
                <span className="font-marker text-3xl text-accent">R$ 350</span>
                <span className="font-heading text-xs uppercase leading-tight tracking-widest text-foreground">
                  por integrante
                  <br />
                  <span className="text-muted-foreground">dividido entre os 5</span>
                </span>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={2.5} />
                  <span className="font-sans text-sm text-foreground">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://wa.me/5511999999999?text=Fala!%20Quero%20fechar%20a%20proposta%20da%20TDB."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-3 bg-foreground px-7 py-4 font-heading text-sm uppercase tracking-widest text-background transition-colors hover:bg-accent sm:w-auto"
            >
              Fechar a proposta
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Comparativo de valor */}
          <div className="flex flex-col gap-6 bg-secondary/60 p-8 md:p-10">
            <p className="font-heading text-sm uppercase tracking-widest text-muted-foreground">
              O que isso valeria separado
            </p>
            <ul className="flex flex-col divide-y divide-border">
              {market.map((m) => (
                <li key={m.label} className="flex items-center justify-between py-3">
                  <span className="font-sans text-sm text-muted-foreground">{m.label}</span>
                  <span className="font-heading text-sm text-foreground line-through decoration-accent/70">
                    {m.value}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-auto border-t border-border pt-5">
              <p className="font-heading text-xs uppercase tracking-widest text-muted-foreground">
                Valor de mercado
              </p>
              <p className="font-marker text-3xl text-muted-foreground line-through decoration-accent">
                R$ 5.500+
              </p>
              <p className="mt-3 font-sans text-sm leading-relaxed text-foreground">
                Vocês pagam <span className="text-accent">R$ 1.750</span> porque eu acredito
                no projeto e quero crescer junto com a TDB.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
