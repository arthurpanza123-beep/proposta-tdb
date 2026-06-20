import { Logo } from "./logo"

export function Hero() {
  return (
    <section id="proposta" className="relative isolate min-h-screen overflow-hidden noise">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-favela.png"
          alt=""
          className="h-full w-full animate-slow-zoom object-cover opacity-50 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/30 to-transparent" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-20 pt-32 md:px-8">
        <p
          className="mb-6 flex animate-fade-up items-center gap-3 font-heading text-xs uppercase tracking-[0.35em] text-accent"
          style={{ animationDelay: "0.1s" }}
        >
          <span className="h-px w-10 bg-accent" />
          Proposta comercial · 2026
        </p>

        <h1
          className="animate-fade-up font-marker text-[2.6rem] leading-[0.95] text-foreground text-balance sm:text-6xl md:text-8xl"
          style={{ animationDelay: "0.25s" }}
        >
          A QUEBRADA
          <br />
          MERECE SER
          <br />
          PROFISSIONAL.
        </h1>

        <p
          className="mt-8 max-w-xl animate-fade-up font-sans text-base leading-relaxed text-muted-foreground md:text-lg"
          style={{ animationDelay: "0.45s" }}
        >
          Uma operação completa de conteúdo e identidade visual pra transformar a{" "}
          <Logo className="h-6 align-middle" /> de projeto de quebrada em marca
          de verdade. Som, imagem e presença digital — tudo na mesma linguagem.
        </p>

        <div
          className="mt-10 flex animate-fade-up flex-col gap-4 sm:flex-row sm:items-center"
          style={{ animationDelay: "0.6s" }}
        >
          <a
            href="#entregas"
            className="group inline-flex items-center justify-center gap-3 bg-foreground px-7 py-4 font-heading text-sm uppercase tracking-widest text-background transition-colors hover:bg-accent"
          >
            Ver o que tá incluso
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#investimento"
            className="inline-flex items-center justify-center gap-2 border border-border px-7 py-4 font-heading text-sm uppercase tracking-widest text-foreground transition-colors hover:bg-secondary"
          >
            R$ 350 por integrante
          </a>
        </div>
      </div>
    </section>
  )
}
