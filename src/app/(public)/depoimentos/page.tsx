import { TestimonialCard } from "@/components/public/testimonial-card";
import { TestimonialForm } from "@/components/public/testimonial-form";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Depoimentos",
  description: "Depoimentos reais de pacientes que passaram por aqui.",
};

export default async function DepoimentosPage() {
  const testimonials = await prisma.testimonial.findMany({
    where: { approved: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-background section-tight">
        <div className="container text-center">
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Depoimentos
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Histórias reais de quem confiou no nosso trabalho.
          </p>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container">
          {testimonials.length === 0 ? (
            <p className="text-center text-muted-foreground">
              Ainda não temos depoimentos publicados. Seja o primeiro a compartilhar sua experiência abaixo!
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <TestimonialCard key={t.id} name={t.name} content={t.content} rating={t.rating} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section bg-secondary/40">
        <div className="container max-w-2xl">
          <h2 className="text-center font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Compartilhe sua experiência
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
            Seu depoimento ajuda outras pessoas a encontrarem o cuidado que precisam.
          </p>
          <div className="mt-8 rounded-2xl border border-border/60 bg-background p-6 md:p-8">
            <TestimonialForm />
          </div>
        </div>
      </section>
    </>
  );
}
