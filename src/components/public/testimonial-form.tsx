"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Star, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { testimonialSchema } from "@/lib/validators";
import type { z } from "zod";

type FormData = z.infer<typeof testimonialSchema>;

export function TestimonialForm() {
  const [rating, setRating] = useState(5);
  const [done, setDone] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: { rating: 5 },
  });

  async function onSubmit(data: FormData) {
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, rating }),
      });
      if (!res.ok) throw new Error("Falha ao enviar");
      toast.success("Obrigada pelo seu depoimento! Após análise ele será publicado.");
      reset();
      setRating(5);
      setDone(true);
    } catch {
      toast.error("Não foi possível enviar. Tente novamente.");
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <p className="text-sm text-emerald-900">
          Recebemos seu depoimento. Em breve será publicado!
        </p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => setDone(false)}
        >
          Enviar outro
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="t-name">Seu nome</Label>
        <Input id="t-name" placeholder="Como podemos te chamar" {...register("name")} />
        {errors.name ? <p className="text-xs text-destructive">{errors.name.message}</p> : null}
      </div>

      <div className="space-y-1.5">
        <Label>Sua avaliação</Label>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              className="transition-transform hover:scale-110"
              aria-label={`${n} estrelas`}
            >
              <Star
                className={
                  n <= rating
                    ? "h-7 w-7 fill-amber-400 text-amber-400"
                    : "h-7 w-7 text-muted-foreground/30"
                }
              />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="t-content">Seu depoimento</Label>
        <Textarea
          id="t-content"
          rows={5}
          placeholder="Compartilhe sua experiência..."
          {...register("content")}
        />
        {errors.content ? <p className="text-xs text-destructive">{errors.content.message}</p> : null}
      </div>

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Enviar depoimento
      </Button>
    </form>
  );
}
