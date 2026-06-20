import { Video, Globe, Palette, AtSign, Play, Clapperboard, CalendarDays } from "lucide-react"
import { Reveal } from "./reveal"

const items = [
  {
    icon: Video,
    title: "Gestão de conteúdo diária",
    desc: "De 2 a 4 vídeos editados e postados TODOS OS DIAS, nos horários de pico do engajamento. Corte, legenda, capa e publicação — tudo na mão.",
    tag: "O carro-chefe",
  },
  {
    icon: Globe,
    title: "Site oficial do projeto",
    desc: "Criação completa do site da TDB do zero: música, clipes, membros, agenda e loja. Profissional, no ar e na cara da marca.",
    tag: "Presença própria",
  },
  {
    icon: Palette,
    title: "Identidade visual completa",
    desc: "Logo, paleta, tipografia, capas, padrões e arte de feed. Uma identidade única que faz a TDB ser reconhecida em qualquer lugar.",
    tag: "A cara do projeto",
  },
  {
    icon: AtSign,
    title: "Gestão total do Instagram",
    desc: "Eu cuido do perfil de ponta a ponta: feed, stories, postagens, resposta e organização. Vocês só focam em fazer o som.",
    tag: "Conta cuidada",
  },
  {
    icon: Play,
    title: "Prévias no YouTube",
    desc: "Sempre disponível pra produzir as prévias de YouTube do projeto. Material pronto pra divulgar os lançamentos e crescer a base de fãs.",
    tag: "Sempre disponível",
  },
  {
    icon: Clapperboard,
    title: "Produção e edição contínua",
    desc: "Tô disponível pra rodar as gravações, organizar o material e manter tudo girando sem você precisar se preocupar com nada.",
    tag: "Sempre on",
  },
  {
    icon: CalendarDays,
    title: "Calendário e relatório de conteúdo",
    desc: "Vocês recebem um calendário mostrando o que foi postado no dia, o que vai entrar em seguida e o engajamento das redes. Tudo organizado e transparente.",
    tag: "Acompanhamento",
  },
]

export function Deliverables() {
  return (
    <section id="entregas" className="relative border-t border-border bg-background py-24 noise">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-4 flex items-center gap-3 font-heading text-xs uppercase tracking-[0.35em] text-accent">
            <span className="h-px w-10 bg-accent" />
            O que tá incluso
          </p>
          <h2 className="font-marker text-4xl leading-tight text-foreground text-balance md:text-6xl">
            Não é um serviço. É uma operação inteira.
          </h2>
          <p className="mt-5 font-sans text-base leading-relaxed text-muted-foreground">
            Tudo isso aqui embaixo entra no pacote. É trabalho todo dia, em várias
            frentes ao mesmo tempo, pra TDB parar de parecer amadora e virar marca.
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 3) * 90}
              className="group relative flex flex-col gap-4 bg-card p-7 transition-colors duration-300 hover:bg-secondary"
            >
              <div className="flex items-center justify-between">
                <item.icon
                  className="h-7 w-7 text-foreground transition-transform duration-300 group-hover:scale-110 group-hover:text-accent"
                  strokeWidth={1.5}
                />
                <span className="font-heading text-[10px] uppercase tracking-widest text-accent">
                  {item.tag}
                </span>
              </div>
              <h3 className="font-heading text-xl uppercase tracking-wide text-foreground">
                {item.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
