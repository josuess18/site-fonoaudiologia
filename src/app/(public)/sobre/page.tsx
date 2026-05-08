import Link from "next/link";
import { GraduationCap, Heart, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAllContent, pick } from "@/lib/content";

export const metadata = {
  title: "Sobre",
  description: "Conheça a profissional, sua formação e abordagem terapêutica.",
};

export default async function SobrePage() {
  const content = await getAllContent();

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-background section-tight">
        <div className="container-narrow text-center">
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
            {pick(content, "sobre.title", "Sobre Mim")}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Conheça a profissional, a formação e a abordagem que fazem toda a diferença.
          </p>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container-narrow space-y-14">
          <article>
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-brand-700">
              <Heart className="h-4 w-4" /> Trajetória
            </div>
            <h2 className="font-serif text-3xl font-semibold">Minha história</h2>
            <p className="mt-4 whitespace-pre-line leading-relaxed text-foreground/85">
              {pick(content, "sobre.bio", "")}
            </p>
          </article>

          <article>
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-brand-700">
              <GraduationCap className="h-4 w-4" /> Formação
            </div>
            <h2 className="font-serif text-3xl font-semibold">Qualificações</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {pick(content, "sobre.formacao", "")
                .split("|")
                .map((item, idx) => item.trim())
                .filter(Boolean)
                .map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl border border-border/60 bg-secondary/40 p-4 text-sm leading-relaxed"
                  >
                    <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" />
                    {item}
                  </li>
                ))}
            </ul>
          </article>

          <article>
            <div className="mb-3 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-brand-700">
              <Sparkles className="h-4 w-4" /> Abordagem
            </div>
            <h2 className="font-serif text-3xl font-semibold">Como trabalho</h2>
            <p className="mt-4 leading-relaxed text-foreground/85">
              {pick(content, "sobre.abordagem", "")}
            </p>
          </article>

          <div className="rounded-2xl border border-border/60 bg-brand-50 p-8 text-center">
            <h3 className="font-serif text-2xl font-semibold">Vamos começar juntas(os)?</h3>
            <p className="mt-2 text-muted-foreground">
              Marque uma avaliação e dê o primeiro passo.
            </p>
            <Button asChild className="mt-5">
              <Link href="/contato">
                Agendar consulta
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
