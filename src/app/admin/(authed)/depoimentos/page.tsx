import { PageHeader } from "@/components/admin/page-header";
import { TestimonialsList } from "@/components/admin/testimonials-list";
import { prisma } from "@/lib/prisma";

export default async function DepoimentosAdminPage() {
  const testimonials = await prisma.testimonial.findMany({
    orderBy: { createdAt: "desc" },
  });

  const serializable = testimonials.map((t) => ({
    ...t,
    createdAt: t.createdAt.toISOString(),
  }));

  return (
    <>
      <PageHeader
        title="Depoimentos"
        description="Aprove e gerencie os depoimentos enviados por pacientes."
      />
      <TestimonialsList testimonials={serializable} />
    </>
  );
}
