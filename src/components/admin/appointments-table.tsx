"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, Check, X, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { formatDateTime } from "@/lib/utils";
import type { AppointmentStatus } from "@/lib/validators";

type Appointment = {
  id: string;
  name: string;
  email: string;
  phone: string;
  preferredDate: string | Date;
  message: string | null;
  status: string;
  adminNotes: string | null;
  createdAt: string | Date;
};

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

export function AppointmentsTable({ appointments }: { appointments: Appointment[] }) {
  const router = useRouter();
  const [selected, setSelected] = useState<Appointment | null>(null);
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<string>("ALL");

  const filtered = filter === "ALL" ? appointments : appointments.filter((a) => a.status === filter);

  function openDetails(a: Appointment) {
    setSelected(a);
    setNotes(a.adminNotes ?? "");
  }

  async function updateStatus(id: string, status: AppointmentStatus) {
    setSaving(true);
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      toast.success(`Status alterado para ${statusLabels[status]}`);
      router.refresh();
      setSelected(null);
    } catch {
      toast.error("Falha ao atualizar.");
    } finally {
      setSaving(false);
    }
  }

  async function saveNotes() {
    if (!selected) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/appointments/${selected.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminNotes: notes }),
      });
      if (!res.ok) throw new Error();
      toast.success("Notas salvas.");
      router.refresh();
      setSelected(null);
    } catch {
      toast.error("Falha ao salvar.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="mb-4 flex items-center gap-3">
        <Label htmlFor="status-filter" className="text-sm">Filtrar:</Label>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger id="status-filter" className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ALL">Todos</SelectItem>
            <SelectItem value="PENDING">Pendentes</SelectItem>
            <SelectItem value="CONFIRMED">Confirmados</SelectItem>
            <SelectItem value="COMPLETED">Concluídos</SelectItem>
            <SelectItem value="CANCELLED">Cancelados</SelectItem>
          </SelectContent>
        </Select>
        <span className="text-sm text-muted-foreground">{filtered.length} resultado(s)</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-border/60 bg-background">
        <table className="w-full text-sm">
          <thead className="bg-muted/40">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-4 py-3 font-medium">Paciente</th>
              <th className="px-4 py-3 font-medium">Contato</th>
              <th className="px-4 py-3 font-medium">Data preferida</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-muted-foreground">
                  Nenhum agendamento encontrado.
                </td>
              </tr>
            ) : (
              filtered.map((a) => (
                <tr key={a.id} className="hover:bg-muted/30">
                  <td className="px-4 py-3 font-medium">{a.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    <div>{a.email}</div>
                    <div className="text-xs">{a.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {formatDateTime(a.preferredDate)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusVariant[a.status]}>{statusLabels[a.status]}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Button size="sm" variant="outline" onClick={() => openDetails(a)}>
                      <Eye className="h-4 w-4" />
                      Detalhes
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Detalhes do agendamento</DialogTitle>
            <DialogDescription>
              Recebido em {selected ? formatDateTime(selected.createdAt) : ""}
            </DialogDescription>
          </DialogHeader>

          {selected ? (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Nome</p>
                  <p className="mt-1 font-medium">{selected.name}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Telefone</p>
                  <p className="mt-1 font-medium">{selected.phone}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Email</p>
                  <p className="mt-1 font-medium">{selected.email}</p>
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Data preferida</p>
                  <p className="mt-1 font-medium">{formatDateTime(selected.preferredDate)}</p>
                </div>
              </div>

              {selected.message ? (
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Mensagem</p>
                  <p className="mt-1 whitespace-pre-line rounded-md bg-muted/40 p-3 text-sm">
                    {selected.message}
                  </p>
                </div>
              ) : null}

              <div className="space-y-1.5">
                <Label htmlFor="admin-notes">Notas internas</Label>
                <Textarea
                  id="admin-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Anotações para uso interno..."
                />
              </div>

              <div className="flex flex-wrap gap-2 border-t border-border/60 pt-4">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={saving}
                  onClick={saveNotes}
                >
                  Salvar notas
                </Button>
                <div className="flex-1" />
                <Button
                  size="sm"
                  variant="outline"
                  disabled={saving || selected.status === "CONFIRMED"}
                  onClick={() => updateStatus(selected.id, "CONFIRMED")}
                >
                  <Check className="h-4 w-4" />
                  Confirmar
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={saving || selected.status === "COMPLETED"}
                  onClick={() => updateStatus(selected.id, "COMPLETED")}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Concluído
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  disabled={saving || selected.status === "CANCELLED"}
                  onClick={() => updateStatus(selected.id, "CANCELLED")}
                >
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
                  Cancelar
                </Button>
              </div>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
