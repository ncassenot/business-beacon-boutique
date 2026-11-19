import { createFileRoute } from "@tanstack/react-router";
import { Headset, MapPinned, ShieldCheck } from "lucide-react";
import hero from "@/assets/hero-bancada.jpg";
import { PageIntro } from "@/components/site/PageIntro";
import { CtaBand } from "@/components/site/CtaBand";
import { brands } from "@/lib/site";

export const Route = createFileRoute("/empresa")({
  head: () => ({
    meta: [
      { title: "A empresa — Tri Shop Informática" },
      {
        name: "description",
        content:
          "Conheça a Tri Shop Informática: atendimento em Santa Maria e cerca de 37 cidades da região, com técnicos treinados pelos fabricantes.",
      },
      { property: "og:title", content: "A empresa — Tri Shop Informática" },
      {
        property: "og:description",
        content: "Atendimento em Santa Maria e região, com técnicos treinados pelos fabricantes.",
      },
    ],
  }),
  component: EmpresaPage,
});

const pillars = [
  {
    icon: MapPinned,
    title: "Presença regional",
    text: "Atendemos Santa Maria e região, num raio de aproximadamente 150 km, abrangendo cerca de 37 cidades vizinhas.",
  },
  {
    icon: ShieldCheck,
    title: "Técnicos qualificados",
    text: "Resolvemos problemas de software e hardware com uma equipe treinada pelos próprios fabricantes.",
  },
  {
    icon: Headset,
    title: "Venda personalizada",
    text: "Nossa equipe de vendas dá atenção total ao cliente e indica a solução certa para cada segmento da região.",
  },
];

function EmpresaPage() {
  return (
    <>
      <PageIntro eyebrow="A empresa" title="Tecnologia com atendimento de perto, em Santa Maria.">
        A Tri Shop Informática une venda de equipamentos e assistência técnica para que empresas e
        pessoas da região tenham quem confiar quando o assunto é informática.
      </PageIntro>

      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-20 md:grid-cols-3">
        {pillars.map((p) => (
          <div key={p.title} className="rounded-xl border border-border bg-card p-7 shadow-card">
            <p.icon className="h-7 w-7 text-signal" />
            <h2 className="mt-5 text-xl font-bold">{p.title}</h2>
            <p className="mt-2 text-muted-foreground">{p.text}</p>
          </div>
        ))}
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow text-signal">Treinamento de fábrica</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              Quem conserta conhece o equipamento por dentro.
            </h2>
            <p className="mt-5 text-primary-foreground/75">
              Todos os nossos técnicos foram treinados por fabricantes como:
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {brands.map((b) => (
                <li
                  key={b}
                  className="rounded-full border border-primary-foreground/20 px-4 py-1.5 font-mono text-sm"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <img
            src={hero}
            alt="Bancada de manutenção da Tri Shop"
            width={1600}
            height={1104}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover"
          />
        </div>
      </section>

      <CtaBand title="Quer conversar com a gente?" text="Tire dúvidas, peça um orçamento ou agende um atendimento direto pelo WhatsApp." />
    </>
  );
}
