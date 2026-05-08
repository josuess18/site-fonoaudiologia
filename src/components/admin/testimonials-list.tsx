"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Check, Star, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { formatDateTime } from "@/lib/utils";

type Testimonial = {
  id: string;
  name: string;
  content: string;
  rating: number;
  approved: boolean;
  createdAt: string | Date;
};

export function TestimonialsList({ testimonials }: { testimonials: Testimonial[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);

  const pending = testimonials.filter((t) => !t.approved);
  const approved = testimonials.filter((t) => t.approved);

  async function approve(id: string) {
    setBusy(id);
    try {
      const res = await fetch(`/api/testimonials/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved: true }),
      });
      if (!res.ok) throw new Error();
      toast.success("Depoimento aprovado.");
      router.refresh();
    } catch {
      toast.error("Falha ao aprovar.");
    } finally {
      setBusy(null);
    }
  }

  async function unapprove(id: string) {
    setBusy(id);
    try {
      const res = await fetch(`/api/testimonials/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved: false }),
      });
      if (!res.ok) throw new Error();
      toast.success("Depoimento despublicado.");
      router.refresh();
    } catch {
      toast.error("Falha.");
    } finally {
      setBusy(null);
    }
  }

  async function remove(id: string) {
    if (!confirm("Excluir este depoimento? Essa ação não pode ser desfeita.")) return;
    setBusy(id);
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      toast.success("Depoimento excluído.");
      router.refresh();
    } catch {
      toast.error("Falha ao excluir.");
    } finally {
      setBusy(null);
    }
  }

  function renderItem(t: Testimonial, isPending: boolean) {
    return (
      <div
        key={t.id}
        className="rounded-xl border border-border/60 bg-background p-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <p className="font-serif font-semibold">{t.name}</p>
              <Badge variant={isPending ? "warning" : "success"}>
                {isPending ? "Pendente" : "Publicado"}
              </Badge>
            </div>
            <div className="mt-1 flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={
                    i < t.rating
                      ? "h-4 w-4 fill-amber-400 text-amber-400"
                      : "h-4 w-4 text-muted-foreground/30"
                  }
                />
              ))}
              <span className="ml-2 text-xs text-muted-foreground">
                {formatDateTime(t.createdAt)}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 gap-1">
            {isPending ? (
              <Button
                size="sm"
                onClick={() => approve(t.id)}
                disabled={busy === t.id}
              >
                {busy === t.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                Aprovar
              </Button>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={() => unapprove(t.id)}
                disabled={busy === t.id}
              >
                Despublicar
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => remove(t.id)}
              disabled={busy === t.id}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-foreground/85">{t.content}</p>
      </div>
    );
  }

  return (
    <Tabs defaultValue="pending">
      <TabsList>
        <TabsTrigger value="pending">
          Pendentes
          {pending.length > 0 ? (
            <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-xs text-white">
              {pending.length}
            </span>
          ) : null}
        </TabsTrigger>
        <TabsTrigger value="approved">Publicados ({approved.length})</TabsTrigger>
      </TabsList>

      <TabsContent value="pending" className="space-y-3">
        {pending.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border/60 py-12 text-center text-muted-foreground">
            Nenhum depoimento aguardando aprovação.
          </p>
        ) : (
          pending.map((t) => renderItem(t, true))
        )}
      </TabsContent>

      <TabsContent value="approved" className="space-y-3">
        {approved.length === 0 ? (
          <p className="rounded-lg border border-dashed border-border/60 py-12 text-center text-muted-foreground">
            Nenhum depoimento publicado.
          </p>
        ) : (
          approved.map((t) => renderItem(t, false))
        )}
      </TabsContent>
    </Tabs>
  );
}
