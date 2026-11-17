import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { company, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/70">
            Informática, automação comercial e assistência técnica para Santa Maria e região.
          </p>
        </div>
        <div>
          <p className="eyebrow text-primary-foreground/50">Páginas</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/empresa" className="hover:text-signal">A empresa</Link></li>
            <li><Link to="/assistencia-tecnica" className="hover:text-signal">Assistência técnica</Link></li>
            <li><Link to="/produtos" className="hover:text-signal">Produtos</Link></li>
            <li><Link to="/contato" className="hover:text-signal">Contato</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow text-primary-foreground/50">Fale com a gente</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
              <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
                {company.address} — {company.city}/{company.state}
              </a>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-signal">
                {company.phoneDisplay} (telefone e WhatsApp)
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
              <a href={`mailto:${company.email}`} className="break-all hover:text-signal">
                {company.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-6xl px-5 py-5 pr-24 font-mono text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} {company.name} · Santa Maria/RS
        </p>
      </div>
    </footer>
  );
}
