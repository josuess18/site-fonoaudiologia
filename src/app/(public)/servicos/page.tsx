import Link from "next/link";
import { Calendar } from "lucide-react";
import { ServiceCard } from "@/components/public/service-card";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";

export const metadata = {
  title: "Serviços",
  description: "Especialidades e áreas de atuação em fonoaudiologia.",
};

export default async function ServicosPage() {
  const services = await prisma.service.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-background section-tight">
        <div className="container text-center">
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Nossos Serviços
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Atendimento completo em fonoaudiologia, com avaliação cuidadosa e terapia personalizada para cada idade e necessidade.
          </p>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container">
          {services.length === 0 ? (
            <p className="text-center text-muted-foreground">
              Em breve novos serviços por aqui.
            </p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <ServiceCard
                  key={s.id}
                  title={s.title}
                  description={s.description}
                  icon={s.icon}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section bg-secondary/40">
        <div className="container text-center">
          <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">
            Não encontrou o que procurava?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Entre em contato. Cada caso é avaliado individualmente para definir o melhor caminho.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/contato">
              <Calendar className="h-4 w-4" />
              Falar com a profissional
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
