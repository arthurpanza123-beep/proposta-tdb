const slots = [
  { time: "12:00", label: "Almoço", desc: "Pico do meio-dia, todo mundo no celular." },
  { time: "16:00", label: "Tarde", desc: "Segunda janela de alcance do dia." },
  { time: "18:00", label: "Saída", desc: "Fim de expediente, feed bombando." },
  { time: "20:00", label: "Prime", desc: "Horário nobre, maior engajamento." },
]

export function Schedule() {
  return (
    <section id="rotina" className="relative border-t border-border bg-secondary/40 py-24 noise">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-end">
          <div>
            <p className="mb-4 flex items-center gap-3 font-heading text-xs uppercase tracking-[0.35em] text-accent">
              <span className="h-px w-10 bg-accent" />
              Rotina de postagem
            </p>
            <h2 className="font-marker text-4xl leading-tight text-foreground text-balance md:text-6xl">
              Postando todo dia, na hora certa.
            </h2>
            <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-muted-foreground">
              Nada de postar de qualquer jeito. O conteúdo sai nos 4 horários que mais
              dão alcance — de 2 a 4 vídeos por dia, sempre no ritmo do algoritmo.
            </p>

            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <p className="font-marker text-4xl text-foreground">2–4</p>
                <p className="font-heading text-xs uppercase tracking-widest text-muted-foreground">
                  vídeos / dia
                </p>
              </div>
              <div>
                <p className="font-marker text-4xl text-foreground">+60</p>
                <p className="font-heading text-xs uppercase tracking-widest text-muted-foreground">
                  vídeos / mês
                </p>
              </div>
              <div>
                <p className="font-marker text-4xl text-foreground">7</p>
                <p className="font-heading text-xs uppercase tracking-widest text-muted-foreground">
                  dias / semana
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {slots.map((slot) => (
              <div key={slot.time} className="bg-card p-7">
                <p className="font-marker text-5xl text-foreground">{slot.time}</p>
                <p className="mt-3 font-heading text-sm uppercase tracking-widest text-accent">
                  {slot.label}
                </p>
                <p className="mt-1 font-sans text-sm text-muted-foreground">{slot.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
