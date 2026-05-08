import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@fonoaudiologia.com";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";
  const adminName = process.env.ADMIN_NAME ?? "Dra. Fonoaudióloga";

  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { name: adminName },
    create: { email: adminEmail, passwordHash, name: adminName },
  });

  const services = [
    {
      title: "Avaliação Fonoaudiológica",
      description:
        "Diagnóstico completo de aspectos da fala, linguagem, voz, audição e motricidade orofacial para identificar necessidades de tratamento.",
      icon: "stethoscope",
      order: 1,
    },
    {
      title: "Terapia Infantil",
      description:
        "Acompanhamento especializado para crianças com atrasos de fala, dificuldades de linguagem, gagueira e trocas fonéticas.",
      icon: "baby",
      order: 2,
    },
    {
      title: "Terapia para Adultos",
      description:
        "Reabilitação de distúrbios de comunicação em adultos, incluindo afasia, disartria e sequelas neurológicas.",
      icon: "users",
      order: 3,
    },
    {
      title: "Motricidade Orofacial",
      description:
        "Tratamento de alterações nas funções de respiração, mastigação, deglutição e fala relacionadas aos músculos da face.",
      icon: "smile",
      order: 4,
    },
    {
      title: "Terapia de Voz",
      description:
        "Cuidado especializado para profissionais da voz, tratamento de rouquidão, nódulos e disfonias funcionais.",
      icon: "mic",
      order: 5,
    },
    {
      title: "Linguagem e Aprendizagem",
      description:
        "Apoio a crianças e adolescentes com dificuldades de leitura, escrita, dislexia e transtornos de aprendizagem.",
      icon: "book-open",
      order: 6,
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { id: `seed-${service.icon}` },
      update: service,
      create: { id: `seed-${service.icon}`, ...service },
    });
  }

  const testimonials = [
    {
      id: "seed-testimonial-1",
      name: "Mariana S.",
      content:
        "O acompanhamento com a doutora foi transformador para o meu filho. Em poucos meses notamos uma evolução enorme na fala e na confiança dele.",
      rating: 5,
      approved: true,
    },
    {
      id: "seed-testimonial-2",
      name: "Carlos R.",
      content:
        "Profissional extremamente atenciosa e dedicada. O ambiente do consultório é acolhedor e a abordagem é muito clara e humanizada.",
      rating: 5,
      approved: true,
    },
    {
      id: "seed-testimonial-3",
      name: "Juliana M.",
      content:
        "Recuperei minha voz após meses de rouquidão. As sessões foram fundamentais para o meu trabalho como professora. Recomendo muito!",
      rating: 5,
      approved: true,
    },
  ];

  for (const t of testimonials) {
    await prisma.testimonial.upsert({
      where: { id: t.id },
      update: t,
      create: t,
    });
  }

  const content: Record<string, string> = {
    "site.name": "Dra. Fonoaudióloga",
    "site.tagline": "Cuidado especializado em comunicação humana",
    "home.hero.title": "Comunicação que transforma vidas",
    "home.hero.subtitle":
      "Atendimento fonoaudiológico humanizado para crianças, adolescentes e adultos. Avaliação completa, terapia personalizada e resultados que se ouvem.",
    "home.hero.cta": "Agendar consulta",
    "home.hero.image":
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200&q=80",
    "home.about.title": "Sobre a profissional",
    "home.about.text":
      "Com formação sólida e mais de uma década de experiência clínica, ofereço atendimento individualizado, baseado em evidências científicas e em uma escuta cuidadosa de cada paciente e sua família. Meu compromisso é com a qualidade da comunicação e o bem-estar de quem confia no meu trabalho.",
    "sobre.title": "Sobre Mim",
    "sobre.bio":
      "Sou fonoaudióloga formada por uma das principais universidades do país, com especialização em audiologia, motricidade orofacial e linguagem infantil. Atuo há mais de dez anos atendendo pacientes de todas as idades, sempre com uma abordagem humanizada, ética e baseada em evidências científicas. Acredito que a comunicação é uma das nossas habilidades mais preciosas e dedico minha prática a ajudar cada pessoa a expressar todo o seu potencial.",
    "sobre.formacao":
      "Graduação em Fonoaudiologia | Especialização em Audiologia Clínica | Especialização em Motricidade Orofacial | Aperfeiçoamento em Linguagem Infantil | Membro do Conselho Federal de Fonoaudiologia",
    "sobre.abordagem":
      "Trabalho com avaliação cuidadosa, terapia individualizada e orientação familiar. Cada paciente tem um plano único, construído a partir das suas necessidades e objetivos. Valorizo a parceria com pais, professores e outros profissionais da saúde para garantir os melhores resultados.",
    "contato.telefone": "(11) 99999-9999",
    "contato.email": "contato@fonoaudiologia.com",
    "contato.endereco": "Av. Paulista, 1000 - Sala 200, Bela Vista, São Paulo - SP",
    "contato.horario":
      "Segunda a sexta: 8h às 18h | Sábado: 8h às 12h",
    "contato.whatsapp": "5511999999999",
    "contato.instagram": "https://instagram.com/fonoaudiologia",
    "contato.facebook": "https://facebook.com/fonoaudiologia",
  };

  for (const [key, value] of Object.entries(content)) {
    await prisma.siteContent.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
  }

  console.log("Seed concluído com sucesso.");
  console.log(`Admin: ${adminEmail} / ${adminPassword}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
