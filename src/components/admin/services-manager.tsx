"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import * as Icons from "lucide-react";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { serviceSchema } from "@/lib/validators";
import { cn } from "@/lib/utils";

type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  active: boolean;
};

type FormData = z.infer<typeof serviceSchema>;

const ICON_OPTIONS = [
  "stethoscope",
  "baby",
  "users",
  "smile",
  "mic",
  "book-open",
  "heart",
  "brain",
  "ear",
  "message-circle",
  "graduation-cap",
  "sparkles",
];

function getIcon(name: string) {
  const key = name
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("") as keyof typeof Icons;
  const Icon = Icons[key];
  return (Icon as Icons.LucideIcon | undefined) ?? Icons.Sparkles;
}

export function ServicesManager({ services }: { services: Service[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<Service | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(serviceSchema),
    defaultValues: { active: true, order: 0, icon: "sparkles" },
  });

  const selectedIcon = watch("icon") || "sparkles";

  function openCreate() {
    setEditing(null);
    reset({ title: "", description: "", icon: "sparkles", order: services.length, active: true });
    setOpen(true);
  }

  function openEdit(s: Service) {
    setEditing(s);
    reset({
      title: s.title,
      description: s.description,
      icon: s.icon,
      order: s.order,
      active: s.active,
    });
    setOpen(true);
  }

  async function onSubmit(data: FormData) {
    setBusy(true);
    try {
      const url = editing ? `/api/services/${editing.id}` : "/api/services";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      toast.success(editing ? "Serviço atualizado." : "Serviço criado.");
      setOpen(false);
      router.refresh();
    } catch {
      toast.error("Falha ao salvar.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Excluir este serviço?")) return;
    setBusy(true);
    try {
      const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Serviço excluído.");
      router.refresh();
    } catch {
      toast.error("Falha.");
    } finally {
      setBusy(false);
    }
  }

  async function toggleActive(s: Service) {
    setBusy(true);
    try {
      await fetch(`/api/services/${s.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ active: !s.active }),
      });
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Novo serviço
        </Button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {services.length === 0 ? (
          <p className="col-span-full rounded-lg border border-dashed border-border/60 py-12 text-center text-muted-foreground">
            Nenhum serviço cadastrado. Crie o primeiro!
          </p>
        ) : (
          services.map((s) => {
            const Icon = getIcon(s.icon);
            return (
              <div
                key={s.id}
                className="flex items-start gap-4 rounded-xl border border-border/60 bg-background p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-semibold">{s.title}</h3>
                    <Badge variant={s.active ? "success" : "secondary"}>
                      {s.active ? "Ativo" : "Inativo"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">#{s.order}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {s.description}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5">
                    <Button size="sm" variant="outline" onClick={() => openEdit(s)}>
                      <Pencil className="h-4 w-4" />
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toggleActive(s)}
                      disabled={busy}
                    >
                      {s.active ? "Desativar" : "Ativar"}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => remove(s.id)}
                      disabled={busy}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Editar serviço" : "Novo serviço"}</DialogTitle>
            <DialogDescription>
              Os serviços aparecem na home e na página de Serviços.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="title">Título</Label>
              <Input id="title" {...register("title")} />
              {errors.title ? <p className="text-xs text-destructive">{errors.title.message}</p> : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Descrição</Label>
              <Textarea id="description" rows={3} {...register("description")} />
              {errors.description ? (
                <p className="text-xs text-destructive">{errors.description.message}</p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label>Ícone</Label>
              <div className="grid grid-cols-6 gap-2">
                {ICON_OPTIONS.map((iconName) => {
                  const Icon = getIcon(iconName);
                  return (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => setValue("icon", iconName, { shouldValidate: true })}
                      className={cn(
                        "flex aspect-square items-center justify-center rounded-lg border transition-colors",
                        selectedIcon === iconName
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border hover:bg-muted",
                      )}
                      title={iconName}
                    >
                      <Icon className="h-5 w-5" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="order">Ordem</Label>
                <Input id="order" type="number" min={0} {...register("order")} />
              </div>
              <div className="flex items-end gap-3">
                <Switch
                  checked={watch("active")}
                  onChange={(e) => setValue("active", e.currentTarget.checked)}
                  label={watch("active") ? "Ativo" : "Inativo"}
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={busy}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {editing ? "Salvar alterações" : "Criar serviço"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
