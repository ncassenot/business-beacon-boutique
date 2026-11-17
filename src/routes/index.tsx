import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, ScanBarcode, Wrench } from "lucide-react";
import hero from "@/assets/hero-bancada.jpg";
import campo from "@/assets/atendimento-campo.jpg";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { CtaBand } from "@/components/site/CtaBand";
import { brands } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tri Shop Informática — Assistência técnica em Santa Maria/RS" },
      {
        name: "description",
        content:
          "Assistência técnica, venda de equipamentos e automação comercial em Santa Maria e região. Chame no WhatsApp.",
      },
      { property: "og:title", content: "Tri Shop Informática — Santa Maria/RS" },
      {
        property: "og:description",
        content: "Assistência técnica, equipamentos e automação comercial para Santa Maria e região.",
      },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "150 km", label: "de raio de atendimento" },
  { value: "37", label: "cidades atendidas na região" },
  { value: "4", label: "formas de atendimento técnico" },
  { value: "10", label: "fabricantes que treinaram nossa equipe" },
];

const services = [
  {
    icon: Wrench,
    title: "Assistência técnica",
    text: "Manutenção de computadores, notebooks, impressoras e scanners, do preventivo ao reparo de placas.",
    to: "/assistencia-tecnica" as const,
  },
  {
    icon: ScanBarcode,
    title: "Automação comercial",
    text: "Impressoras térmicas, leitores, balanças e equipamentos para o caixa da sua loja funcionar sem parar.",
    to: "/produtos" as const,
  },
  {
    icon: Cpu,
    title: "Venda de equipamentos",
    text: "Computadores, servidores, no-breaks e suprimentos, com orientação de quem também faz a manutenção.",
    to: "/produtos" as const,
  },
];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="eyebrow animate-rise text-signal">Santa Maria e região · RS</p>
            <h1 className="animate-rise mt-5 text-5xl leading-[1.02] font-black md:text-7xl">
              Seu equipamento <span className="text-signal">de volta</span> ao trabalho.
            </h1>
            <p className="animate-rise mt-6 max-w-lg text-lg text-primary-foreground/75">
              Assistência técnica, equipamentos de informática e automação comercial, com técnicos
              treinados pelos próprios fabricantes.
            </p>
            <div className="animate-rise mt-9 flex flex-wrap gap-3">
              <WhatsAppButton />
              <Button asChild variant="ink" size="xl">
                <Link to="/assistencia-tecnica">
                  Ver serviços <ArrowRight />
                </Link>
              </Button>
            </div>
          </div>
          <div className="animate-rise relative">
            <img
              src={hero}
              alt="Técnico da Tri Shop consertando um computador na bancada"
              width={1600}
              height={1104}
              className="aspect-[4/3] w-full rounded-xl object-cover shadow-card"
            />
            <div className="absolute -bottom-5 left-5 rounded-lg bg-signal px-4 py-3 text-signal-foreground shadow-card">
              <p className="font-mono text-xs tracking-widest uppercase">Atendimento</p>
              <p className="font-display text-lg font-bold">Balcão · Hora marcada · On site</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 px-5 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-10 pr-4 ${i > 0 ? "md:border-l md:border-border md:pl-8" : ""} ${i % 2 === 1 ? "border-l border-border pl-6 md:pl-8" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl font-black md:text-5xl">{s.value}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="eyebrow text-signal">O que fazemos</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-extrabold md:text-5xl">
          Tudo o que sua empresa precisa em informática, num só lugar.
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.to}
              className="group flex flex-col rounded-xl border border-border bg-card p-7 shadow-card transition-transform hover:-translate-y-1"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 flex-1 text-muted-foreground">{s.text}</p>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-signal">
                Saiba mais <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <img
            src={campo}
            alt="Técnico organizando cabos de rede em um rack no escritório do cliente"
            width={1200}
            height={912}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover shadow-card"
          />
          <div>
            <p className="eyebrow text-signal">Contrato de manutenção</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Sua empresa não pode parar. A gente vai até você.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Para quem usa os equipamentos profissionalmente, montamos um contrato sob medida, com
              plantão e máquina reserva enquanto a sua está em manutenção.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                label="Pedir orçamento de contrato"
                message="Olá! Gostaria de um orçamento de contrato de manutenção para minha empresa."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <p className="eyebrow text-center text-muted-foreground">Equipe treinada por</p>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-10 gap-y-4">
          {brands.map((b) => (
            <li key={b} className="font-display text-2xl font-bold text-muted-foreground/70">
              {b}
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
