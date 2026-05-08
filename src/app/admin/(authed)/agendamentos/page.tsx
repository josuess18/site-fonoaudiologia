import { PageHeader } from "@/components/admin/page-header";
import { AppointmentsTable } from "@/components/admin/appointments-table";
import { prisma } from "@/lib/prisma";

export default async function AgendamentosPage() {
  const appointments = await prisma.appointment.findMany({
    orderBy: { createdAt: "desc" },
  });

  const serializable = appointments.map((a) => ({
    ...a,
    preferredDate: a.preferredDate.toISOString(),
    createdAt: a.createdAt.toISOString(),
  }));

  return (
    <>
      <PageHeader
        title="Agendamentos"
        description="Gerencie as solicitações recebidas pelo site."
      />
      <AppointmentsTable appointments={serializable} />
    </>
  );
}
