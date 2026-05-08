import Link from "next/link";
import {
  CalendarDays,
  MessageSquareQuote,
  Stethoscope,
  Clock,
  ArrowRight,
} from "lucide-react";
import { StatCard } from "@/components/admin/stat-card";
import { PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";

const statusLabels: Record<string, string> = {
  PENDING: "Pendente",
  CONFIRMED: "Confirmado",
  CANCELLED: "Cancelado",
  COMPLETED: "Concluído",
};

const statusVariant: Record<string, "default" | "success" | "destructive" | "warning" | "secondary"> = {
  PENDING: "warning",
  CONFIRMED: "success",
  CANCELLED: "destructive",
  COMPLETED: "secondary",
};

export default async function AdminHome() {
  const [pendingAppts, totalAppts, pendingTestimonials, activeServices, recentAppts] = await Promise.all([
    prisma.appointment.count({ where: { status: "PENDING" } }),
    prisma.appointment.count(),
    prisma.testimonial.count({ where: { approved: false } }),
    prisma.service.count({ where: { active: true } }),
    prisma.appointment.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Visão geral da sua clínica e da atividade do site."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Pendentes"
          value={pendingAppts}
          icon={Clock}
          tone="warning"
          hint="agendamentos aguardando"
        />
        <StatCard
          label="Total agendamentos"
          value={totalAppts}
          icon={CalendarDays}
        />
        <StatCard
          label="Depoimentos"
          value={pendingTestimonials}
          icon={MessageSquareQuote}
          tone={pendingTestimonials > 0 ? "warning" : "default"}
          hint={pendingTestimonials > 0 ? "aguardando aprovação" : "tudo em dia"}
        />
        <StatCard
          label="Serviços ativos"
          value={activeServices}
          icon={Stethoscope}
          tone="success"
        />
      </div>

      <Card className="mt-6">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="text-lg">Últimos agendamentos</CardTitle>
          <Button asChild variant="ghost" size="sm">
            <Link href="/admin/agendamentos">
              Ver todos <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {recentAppts.length === 0 ? (
            <p className="py-12 text-center text-sm text-muted-foreground">
              Nenhum agendamento ainda. Quando alguém solicitar pelo site, aparecerá aqui.
            </p>
          ) : (
            <div className="divide-y divide-border/60">
              {recentAppts.map((a) => (
                <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-medium">{a.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {a.email} · {a.phone}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm">{formatDateTime(a.preferredDate)}</p>
                    <Badge variant={statusVariant[a.status]} className="mt-1">
                      {statusLabels[a.status]}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </>
  );
}
