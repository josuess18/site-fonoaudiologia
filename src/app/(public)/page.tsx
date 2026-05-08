import Link from "next/link";
import { ArrowRight, Calendar, Heart, Sparkles } from "lucide-react";
import { Hero } from "@/components/public/hero";
import { ServiceCard } from "@/components/public/service-card";
import { TestimonialCard } from "@/components/public/testimonial-card";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import { getAllContent, pick } from "@/lib/content";

export default async function HomePage() {
  const [content, services, testimonials] = await Promise.all([
    getAllContent(),
    prisma.service.findMany({
      where: { active: true },
      orderBy: { order: "asc" },
      take: 6,
    }),
    prisma.testimonial.findMany({
      where: { approved: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
  ]);

  return (
    <>
      <Hero
        title={pick(content, "home.hero.title", "Comunicação que transforma vidas")}
        subtitle={pick(content, "home.hero.subtitle", "")}
        cta={pick(content, "home.hero.cta", "Agendar consulta")}
        image={pick(
          content,
          "home.hero.image",
          "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200&q=80",
        )}
      />

      <section className="section bg-background">
        <div className="container grid gap-12 md:grid-cols-2 md:items-center">
          <div className="order-2 md:order-1">
            <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-brand-700">
              <Heart className="h-4 w-4" />
              Sobre a profissional
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight md:text-4xl">
              {pick(content, "home.about.title", "Atendimento humanizado e personalizado")}
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              {pick(content, "home.about.text", "")}
            </p>
            <Button asChild className="mt-6" variant="outline">
              <Link href="/sobre">
                Saiba mais
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="order-1 grid grid-cols-2 gap-4 md:order-2">
            <div className="rounded-2xl border border-border/60 bg-brand-50 p-6">
              <p className="font-serif text-3xl font-semibold text-brand-700">+10</p>
              <p className="mt-1 text-sm text-muted-foreground">anos de experiência clínica</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-sand-50 p-6">
              <p className="font-serif text-3xl font-semibold text-sand-700">+500</p>
              <p className="mt-1 text-sm text-muted-foreground">pacientes atendidos</p>
            </div>
            <div className="col-span-2 rounded-2xl border border-border/60 bg-secondary p-6">
              <p className="font-serif text-base font-semibold">Abordagem baseada em evidências</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Cada plano de tratamento é construído com base nas mais recentes pesquisas científicas e ajustado às necessidades únicas de cada paciente.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-secondary/40">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-brand-700">
              <Sparkles className="h-4 w-4" />
              Especialidades
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight md:text-4xl">
              Áreas de atuação
            </h2>
            <p className="mt-4 text-muted-foreground">
              Atendimento completo em fonoaudiologia, com foco em resultados duradouros e bem-estar do paciente.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.id} title={s.title} description={s.description} icon={s.icon} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link href="/servicos">Ver todos os serviços</Link>
            </Button>
          </div>
        </div>
      </section>

      {testimonials.length > 0 ? (
        <section className="section bg-background">
          <div className="container">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
                O que dizem nossos pacientes
              </h2>
              <p className="mt-4 text-muted-foreground">
                Histórias reais de quem confiou no nosso trabalho.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <TestimonialCard key={t.id} name={t.name} content={t.content} rating={t.rating} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button asChild variant="ghost">
                <Link href="/depoimentos">
                  Ler todos os depoimentos
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      ) : null}

      <section className="section bg-gradient-to-br from-brand-600 to-brand-800 text-white">
        <div className="container text-center">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Pronta(o) para iniciar a sua jornada?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-brand-100">
            Agende sua consulta de avaliação. Em até 48 horas confirmamos a melhor data e horário para você.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <Link href="/contato">
              <Calendar className="h-4 w-4" />
              Agendar consulta
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
