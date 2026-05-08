import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { AppointmentForm } from "@/components/public/appointment-form";
import { getAllContent, pick } from "@/lib/content";

export const metadata = {
  title: "Contato",
  description: "Entre em contato e agende sua consulta.",
};

export default async function ContatoPage() {
  const content = await getAllContent();
  const phone = pick(content, "contato.telefone");
  const email = pick(content, "contato.email");
  const address = pick(content, "contato.endereco");
  const hours = pick(content, "contato.horario");
  const whatsapp = pick(content, "contato.whatsapp");

  return (
    <>
      <section className="bg-gradient-to-br from-brand-50 to-background section-tight">
        <div className="container text-center">
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-5xl">
            Contato e Agendamento
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Estou à disposição para esclarecer dúvidas e agendar a sua avaliação.
          </p>
        </div>
      </section>

      <section className="section bg-background">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-semibold">Informações</h2>

            {phone ? (
              <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-secondary/40 p-5">
                <Phone className="mt-0.5 h-5 w-5 text-brand-700" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Telefone
                  </p>
                  <a href={`tel:${phone.replace(/\D/g, "")}`} className="font-medium hover:text-brand-700">
                    {phone}
                  </a>
                </div>
              </div>
            ) : null}

            {whatsapp ? (
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle className="mt-0.5 h-5 w-5 text-emerald-700" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-800">
                    WhatsApp
                  </p>
                  <p className="font-medium text-emerald-900">Mande uma mensagem</p>
                </div>
              </a>
            ) : null}

            {email ? (
              <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-secondary/40 p-5">
                <Mail className="mt-0.5 h-5 w-5 text-brand-700" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Email
                  </p>
                  <a href={`mailto:${email}`} className="font-medium hover:text-brand-700">
                    {email}
                  </a>
                </div>
              </div>
            ) : null}

            {address ? (
              <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-secondary/40 p-5">
                <MapPin className="mt-0.5 h-5 w-5 text-brand-700" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Endereço
                  </p>
                  <p className="font-medium">{address}</p>
                </div>
              </div>
            ) : null}

            {hours ? (
              <div className="flex items-start gap-3 rounded-2xl border border-border/60 bg-secondary/40 p-5">
                <Clock className="mt-0.5 h-5 w-5 text-brand-700" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Horário de atendimento
                  </p>
                  <p className="font-medium">{hours}</p>
                </div>
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl border border-border/60 bg-background p-6 md:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-semibold">Solicitar agendamento</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Preencha o formulário e entraremos em contato em até 48 horas para confirmar.
            </p>
            <div className="mt-6">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
