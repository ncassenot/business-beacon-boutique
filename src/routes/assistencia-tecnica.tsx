import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, FileSignature, Store, Truck } from "lucide-react";
import campo from "@/assets/atendimento-campo.jpg";
import { PageIntro } from "@/components/site/PageIntro";
import { CtaBand } from "@/components/site/CtaBand";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export const Route = createFileRoute("/assistencia-tecnica")({
  head: () => ({
    meta: [
      { title: "Assistência técnica — Tri Shop Informática" },
      {
        name: "description",
        content:
          "Manutenção de computadores, impressoras e scanners Epson e HP em Santa Maria: balcão, hora marcada, on site e contrato de manutenção.",
      },
      { property: "og:title", content: "Assistência técnica — Tri Shop Informática" },
      {
        property: "og:description",
        content: "Balcão, hora marcada, atendimento on site e contrato de manutenção em Santa Maria/RS.",
      },
    ],
  }),
  component: AssistenciaPage,
});

const modes = [
  {
    icon: Store,
    title: "Atendimento em balcão",
    text: "Traga seu equipamento até a loja para avaliação e orçamento.",
    message: "Olá! Quero levar um equipamento para avaliação no balcão.",
  },
  {
    icon: CalendarClock,
    title: "Hora marcada (serviço rápido)",
    text: "Agende um horário na Tri Shop e saia com o problema resolvido mais rápido.",
    message: "Olá! Gostaria de agendar um horário para serviço rápido.",
  },
  {
    icon: Truck,
    title: "Avulso em campo (on site)",
    text: "Nosso técnico vai até a sua empresa ou casa para resolver no local.",
    message: "Olá! Preciso de um técnico no local (atendimento on site).",
  },
  {
    icon: FileSignature,
    title: "Contrato de manutenção",
    text: "Atendimento contínuo, com plantão e máquina reserva enquanto a sua está em reparo.",
    message: "Olá! Gostaria de um orçamento de contrato de manutenção.",
  },
];

const equipment = [
  "Computadores e notebooks",
  "Impressoras Epson e HP",
  "Scanners",
  "Equipamentos de automação comercial",
  "Manutenção preventiva",
  "Reparo de placas eletrônicas",
];

function AssistenciaPage() {
  return (
    <>
      <PageIntro eyebrow="Assistência técnica" title="Do preventivo ao reparo de placas eletrônicas.">
        Técnicos treinados na fábrica e um laboratório completo para manter toda a linha de
        impressoras, scanners e microcomputadores Epson e HP funcionando.
      </PageIntro>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-extrabold md:text-4xl">Quatro formas de atendimento</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {modes.map((m, i) => (
            <div key={m.title} className="flex flex-col rounded-xl border border-border bg-card p-7 shadow-card">
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <m.icon className="h-6 w-6" />
                </span>
                <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{m.title}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{m.text}</p>
              <div className="mt-6">
                <WhatsAppButton size="default" label="Chamar no WhatsApp" message={m.message} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-signal">O que consertamos</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Laboratório completo e equipado</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {equipment.map((e) => (
                <li key={e} className="flex items-center gap-3 border-b border-border pb-3">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-signal" />
                  {e}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-muted-foreground">
              Usa seus equipamentos profissionalmente e não pode deixá-los parados? Fale com a gente
              e receba uma proposta sob medida, com qualidade e preço competitivo.
            </p>
          </div>
          <img
            src={campo}
            alt="Técnico da Tri Shop em atendimento no local"
            width={1200}
            height={912}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover shadow-card"
          />
        </div>
      </section>

      <CtaBand
        title="Conte o problema, a gente resolve."
        text="Mande uma foto ou descreva o defeito pelo WhatsApp para agilizar o orçamento."
        message="Olá! Meu equipamento está com problema e gostaria de um orçamento."
      />
    </>
  );
}
