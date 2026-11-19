import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageIntro } from "@/components/site/PageIntro";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { company } from "@/lib/site";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Tri Shop Informática" },
      {
        name: "description",
        content: `Fale com a Tri Shop Informática pelo WhatsApp ${company.whatsappDisplay}. ${company.address}, Santa Maria/RS.`,
      },
      { property: "og:title", content: "Contato — Tri Shop Informática" },
      {
        property: "og:description",
        content: "WhatsApp, telefone, e-mail e endereço da Tri Shop em Santa Maria/RS.",
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <>
      <PageIntro eyebrow="Contato" title="Fale com a Tri Shop.">
        O jeito mais rápido é pelo WhatsApp. Se preferir, ligue, mande um e-mail ou venha até a loja.
      </PageIntro>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-5">
          <div className="rounded-xl bg-primary p-8 text-primary-foreground">
            <p className="eyebrow text-signal">WhatsApp</p>
            <p className="mt-3 font-display text-3xl font-black">{company.whatsappDisplay}</p>
            <p className="mt-2 text-primary-foreground/70">Respondemos em horário comercial.</p>
            <WhatsAppButton className="mt-6 w-full sm:w-auto" />
          </div>
          <ul className="divide-y divide-border rounded-xl border border-border bg-card shadow-card">
            <li>
              <a href={company.phoneHref} className="flex items-center gap-4 p-5 hover:bg-secondary">
                <Phone className="h-5 w-5 text-signal" />
                <span>
                  <span className="block text-sm text-muted-foreground">Telefone</span>
                  <span className="font-semibold">{company.phoneDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex items-center gap-4 p-5 hover:bg-secondary">
                <Mail className="h-5 w-5 text-signal" />
                <span className="min-w-0">
                  <span className="block text-sm text-muted-foreground">E-mail</span>
                  <span className="block truncate font-semibold">{company.email}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={company.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-5 hover:bg-secondary"
              >
                <MapPin className="h-5 w-5 text-signal" />
                <span>
                  <span className="block text-sm text-muted-foreground">Endereço</span>
                  <span className="font-semibold">
                    {company.address} — {company.city}/{company.state}, CEP {company.zip}
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div className="min-h-[380px] overflow-hidden rounded-xl border border-border shadow-card">
          <iframe
            title="Mapa da Tri Shop Informática"
            src={company.mapsEmbed}
            className="h-full min-h-[380px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
