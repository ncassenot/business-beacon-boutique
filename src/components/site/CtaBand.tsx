import { company } from "@/lib/site";
import { WhatsAppButton } from "./WhatsAppButton";

export function CtaBand({
  title = "Precisa de ajuda com seu equipamento?",
  text = "Mande uma mensagem com o que está acontecendo. A gente responde e já passa um orçamento.",
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="relative overflow-hidden rounded-2xl bg-primary px-8 py-12 text-primary-foreground md:px-14 md:py-16">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-3xl font-extrabold md:text-4xl">{title}</h2>
            <p className="mt-3 max-w-xl text-primary-foreground/75">{text}</p>
          </div>
          <div className="flex flex-col items-start gap-2 md:items-end">
            <WhatsAppButton message={message} />
            <span className="font-mono text-xs text-primary-foreground/60">{company.whatsappDisplay}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
