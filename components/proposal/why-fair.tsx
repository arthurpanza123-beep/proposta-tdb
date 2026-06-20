import { Check, X, Film } from "lucide-react"

export function WhyFair() {
  return (
    <section id="justificativa" className="relative overflow-hidden border-t border-border py-24 noise">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-4 flex items-center gap-3 font-heading text-xs uppercase tracking-[0.35em] text-accent">
          <span className="h-px w-10 bg-accent" />
          A real dos números
        </p>
        <h2 className="font-marker text-4xl leading-[0.95] text-foreground text-balance md:text-6xl">
          Por que esse preço
          <br />é justo?
        </h2>
        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
          Não é favor nem é caro. É conta de cabeça fria. Olha o que cada um gastaria
          contratando isso separado — e o que paga fechando comigo na fidelização.
        </p>

        {/* Comparativo */}
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {/* Mercado */}
          <div className="relative flex flex-col border border-border bg-secondary/30 p-8">
            <span className="font-heading text-xs uppercase tracking-widest text-muted-foreground">
              Contratando separado
            </span>
            <p className="mt-4 font-heading text-5xl font-bold text-muted-foreground md:text-6xl">
              R$ 800
              <span className="ml-1 text-base font-normal tracking-widest">/pessoa</span>
            </p>
            <p className="mt-2 font-heading text-sm uppercase tracking-widest text-muted-foreground">
              = R$ 4.000 pra turma toda
            </p>
            <ul className="mt-8 space-y-3 font-sans text-sm text-muted-foreground">
              {[
                "Editor que some quando dá problema",
                "Sem identidade visual junto",
                "Site e YouTube cobrados à parte",
                "Cada um negociando sozinho",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Comigo */}
          <div className="relative flex flex-col border-2 border-accent bg-accent/5 p-8">
            <span className="absolute -top-3 left-8 bg-accent px-3 py-1 font-heading text-[0.65rem] uppercase tracking-widest text-accent-foreground">
              Fechando comigo
            </span>
            <span className="font-heading text-xs uppercase tracking-widest text-accent">
              Pacote completo · fidelizado
            </span>
            <p className="mt-4 font-heading text-5xl font-bold text-foreground md:text-6xl">
              R$ 350
              <span className="ml-1 text-base font-normal tracking-widest text-muted-foreground">
                /pessoa
              </span>
            </p>
            <p className="mt-2 font-heading text-sm uppercase tracking-widest text-accent">
              = R$ 1.750 pra turma toda
            </p>
            <ul className="mt-8 space-y-3 font-sans text-sm text-foreground">
              {[
                "Edição + gestão total de conteúdo",
                "Identidade visual da marca inclusa",
                "Site e prévias no YouTube no pacote",
                "Time fixo, pensando no projeto inteiro",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Âncora R$400 */}
        <div className="mt-5 border border-border bg-secondary/20 p-6 md:p-8">
          <p className="font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
            Olha que nem se eu cobrasse{" "}
            <span className="font-semibold text-foreground">R$ 400 por pessoa</span> —
            o que daria <span className="font-semibold text-foreground">R$ 2.000</span>{" "}
            — ainda seria <span className="text-accent">metade</span> do que vocês
            gastariam separados. Mas pra fechar com a turma, fica em{" "}
            <span className="font-semibold text-foreground">R$ 350</span>.
          </p>
        </div>

        {/* Custo por vídeo */}
        <div className="mt-14 flex flex-col gap-8 border border-border bg-secondary/30 p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <p className="flex items-center gap-3 font-heading text-xs uppercase tracking-[0.35em] text-accent">
              <Film className="h-4 w-4" />
              Quebrando por vídeo
            </p>
            <p className="mt-4 font-sans text-base leading-relaxed text-muted-foreground md:text-lg">
              Só de Reels e TikToks são no mínimo{" "}
              <span className="font-semibold text-foreground">60 vídeos por mês</span>{" "}
              (2 a 4 por dia). Dividindo o pacote por isso, cada vídeo sai por menos de
              um lanche — e isso{" "}
              <span className="text-foreground">
                sem nem contar o site, a identidade visual e as prévias do YouTube
              </span>
              , que entram de brinde.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-1 md:items-end">
            <span className="font-heading text-xs uppercase tracking-widest text-muted-foreground">
              Custo por vídeo
            </span>
            <p className="font-marker text-6xl leading-none text-accent md:text-7xl">
              R$ 29
            </p>
            <span className="font-heading text-xs uppercase tracking-widest text-muted-foreground">
              editor avulso cobra R$ 50 a R$ 80
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
