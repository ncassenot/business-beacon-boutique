import { createFileRoute } from "@tanstack/react-router";
import {
  BatteryCharging,
  Laptop,
  Package,
  Printer,
  ScanBarcode,
  ScanLine,
  Server,
  Weight,
  AppWindow,
} from "lucide-react";
import automacao from "@/assets/automacao.jpg";
import { PageIntro } from "@/components/site/PageIntro";
import { CtaBand } from "@/components/site/CtaBand";
import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export const Route = createFileRoute("/produtos")({
  head: () => ({
    meta: [
      { title: "Produtos — Tri Shop Informática" },
      {
        name: "description",
        content:
          "Computadores, notebooks, servidores, impressoras, automação comercial, balanças, no-breaks e suprimentos em Santa Maria/RS.",
      },
      { property: "og:title", content: "Produtos — Tri Shop Informática" },
      {
        property: "og:description",
        content: "Equipamentos de informática e automação comercial. Consulte pelo WhatsApp.",
      },
    ],
  }),
  component: ProdutosPage,
});

const categories = [
  { icon: Laptop, name: "Computadores e notebooks" },
  { icon: Server, name: "Servidores" },
  { icon: Printer, name: "Impressoras e plotters" },
  { icon: ScanLine, name: "Scanners" },
  { icon: ScanBarcode, name: "Automação comercial" },
  { icon: Weight, name: "Balanças" },
  { icon: BatteryCharging, name: "No-breaks e estabilizadores" },
  { icon: Package, name: "Suprimentos em geral" },
  { icon: AppWindow, name: "Softwares" },
];

function ProdutosPage() {
  return (
    <>
      <PageIntro eyebrow="Produtos" title="Equipamentos escolhidos por quem também faz a manutenção.">
        Consulte disponibilidade e preço direto com nossa equipe de vendas pelo WhatsApp.
      </PageIntro>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.name}>
              <a
                href={whatsappLink(`Olá! Gostaria de consultar produtos de: ${c.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-5 shadow-card transition-colors hover:border-whatsapp"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <c.icon className="h-5 w-5" />
                </span>
                <span className="flex-1 font-semibold">{c.name}</span>
                <span className="flex items-center gap-1.5 text-xs font-semibold text-whatsapp">
                  <WhatsAppIcon className="h-4 w-4" />
                  Consultar
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <img
            src={automacao}
            alt="Balcão de loja com impressora térmica, leitor de código de barras e balança"
            width={1200}
            height={912}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover shadow-card"
          />
          <div>
            <p className="eyebrow text-signal">Automação comercial</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">O caixa da sua loja, completo.</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Impressoras de cupom, leitores de código de barras, balanças e computadores para o
              ponto de venda, com instalação e assistência técnica da mesma equipe.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Procurando um equipamento específico?"
        text="Diga o que você precisa e a gente indica a melhor opção para o seu uso."
        message="Olá! Estou procurando um equipamento e gostaria de uma indicação."
      />
    </>
  );
}
