import type { ReactNode } from "react";

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-5 pt-16 pb-12 md:pt-24">
        <p className="eyebrow animate-rise text-signal">{eyebrow}</p>
        <h1 className="animate-rise mt-4 max-w-3xl text-4xl font-extrabold md:text-6xl">{title}</h1>
        {children && (
          <div className="animate-rise mt-6 max-w-2xl text-lg text-muted-foreground">{children}</div>
        )}
      </div>
    </section>
  );
}
