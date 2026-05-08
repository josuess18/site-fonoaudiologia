import Link from "next/link";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import type { SiteContentMap } from "@/lib/content";
import { pick } from "@/lib/content";

export function Footer({ content }: { content: SiteContentMap }) {
  const siteName = pick(content, "site.name", "Dra. Fonoaudióloga");
  const tagline = pick(content, "site.tagline", "");
  const phone = pick(content, "contato.telefone");
  const email = pick(content, "contato.email");
  const address = pick(content, "contato.endereco");
  const instagram = pick(content, "contato.instagram");
  const facebook = pick(content, "contato.facebook");

  return (
    <footer className="border-t border-border/60 bg-secondary/40">
      <div className="container py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <span className="font-serif text-lg font-bold">F</span>
              </div>
              <span className="font-serif text-lg font-semibold">{siteName}</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{tagline}</p>
            <div className="mt-4 flex items-center gap-3">
              {instagram ? (
                <Link
                  href={instagram}
                  target="_blank"
                  className="rounded-full border border-border p-2 transition-colors hover:bg-background"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </Link>
              ) : null}
              {facebook ? (
                <Link
                  href={facebook}
                  target="_blank"
                  className="rounded-full border border-border p-2 transition-colors hover:bg-background"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </Link>
              ) : null}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold">Navegação</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground">Início</Link></li>
              <li><Link href="/sobre" className="hover:text-foreground">Sobre</Link></li>
              <li><Link href="/servicos" className="hover:text-foreground">Serviços</Link></li>
              <li><Link href="/depoimentos" className="hover:text-foreground">Depoimentos</Link></li>
              <li><Link href="/contato" className="hover:text-foreground">Contato</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold">Contato</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {phone ? (
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{phone}</span>
                </li>
              ) : null}
              {email ? (
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                  <a href={`mailto:${email}`} className="hover:text-foreground">{email}</a>
                </li>
              ) : null}
              {address ? (
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{address}</span>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {siteName}. Todos os direitos reservados.</p>
          <Link href="/admin/login" className="hover:text-foreground">
            Área restrita
          </Link>
        </div>
      </div>
    </footer>
  );
}
