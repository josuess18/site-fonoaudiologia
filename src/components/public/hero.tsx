import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroProps {
  title: string;
  subtitle: string;
  cta: string;
  image: string;
}

export function Hero({ title, subtitle, cta, image }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-background to-sand-50">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-200/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-sand-200/40 blur-3xl" />
      </div>
      <div className="container grid items-center gap-10 py-16 md:grid-cols-2 md:py-24 lg:gap-16">
        <div className="animate-fade-in">
          <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
            Atendimento humanizado e especializado
          </span>
          <h1 className="mt-5 font-serif text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
            {subtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/contato">
                <Calendar className="h-4 w-4" />
                {cta}
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/servicos">
                Conheça os serviços
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-200/40 to-sand-200/30 blur-2xl" />
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] border border-border/60 shadow-xl">
            <Image
              src={image}
              alt="Profissional de fonoaudiologia"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
