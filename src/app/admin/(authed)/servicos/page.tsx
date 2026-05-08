import { PageHeader } from "@/components/admin/page-header";
import { ServicesManager } from "@/components/admin/services-manager";
import { prisma } from "@/lib/prisma";

export default async function ServicosAdminPage() {
  const services = await prisma.service.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });

  return (
    <>
      <PageHeader
        title="Serviços"
        description="Cadastre e organize as áreas de atendimento exibidas no site."
      />
      <ServicesManager services={services} />
    </>
  );
}
