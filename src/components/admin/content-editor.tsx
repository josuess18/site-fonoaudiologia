"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type Field = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "url";
  hint?: string;
};

type Section = {
  id: string;
  title: string;
  description: string;
  fields: Field[];
};

const SECTIONS: Section[] = [
  {
    id: "site",
    title: "Geral",
    description: "Nome do site e tagline (aparece em vários lugares).",
    fields: [
      { key: "site.name", label: "Nome do site" },
      { key: "site.tagline", label: "Tagline / subtítulo" },
    ],
  },
  {
    id: "home",
    title: "Página Inicial",
    description: "Textos do hero e da seção sobre na home.",
    fields: [
      { key: "home.hero.title", label: "Título principal (hero)" },
      { key: "home.hero.subtitle", label: "Subtítulo (hero)", type: "textarea" },
      { key: "home.hero.cta", label: "Texto do botão CTA" },
      { key: "home.hero.image", label: "URL da imagem do hero", type: "url", hint: "Use uma imagem em alta resolução, formato vertical (4:5)." },
      { key: "home.about.title", label: "Título da seção 'Sobre' na home" },
      { key: "home.about.text", label: "Texto da seção 'Sobre' na home", type: "textarea" },
    ],
  },
  {
    id: "sobre",
    title: "Página Sobre",
    description: "Conteúdo da página /sobre.",
    fields: [
      { key: "sobre.title", label: "Título da página" },
      { key: "sobre.bio", label: "Biografia / minha história", type: "textarea" },
      {
        key: "sobre.formacao",
        label: "Formação e qualificações",
        type: "textarea",
        hint: "Separe cada qualificação com o caractere | (pipe).",
      },
      { key: "sobre.abordagem", label: "Como trabalho / abordagem", type: "textarea" },
    ],
  },
  {
    id: "contato",
    title: "Contato",
    description: "Informações de contato exibidas em todo o site.",
    fields: [
      { key: "contato.telefone", label: "Telefone" },
      { key: "contato.email", label: "Email" },
      { key: "contato.endereco", label: "Endereço completo", type: "textarea" },
      { key: "contato.horario", label: "Horário de atendimento" },
      {
        key: "contato.whatsapp",
        label: "WhatsApp (apenas números, com DDD e país)",
        hint: "Ex.: 5511999999999",
      },
      { key: "contato.instagram", label: "URL do Instagram", type: "url" },
      { key: "contato.facebook", label: "URL do Facebook", type: "url" },
    ],
  },
];

export function ContentEditor({ content }: { content: Record<string, string> }) {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(content);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState<Set<string>>(new Set());

  function onChange(key: string, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    setDirty((d) => new Set(d).add(key));
  }

  async function save() {
    if (dirty.size === 0) {
      toast.info("Nada a salvar.");
      return;
    }
    setSaving(true);
    try {
      const payload: Record<string, string> = {};
      for (const k of dirty) payload[k] = values[k] ?? "";
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      toast.success(`${dirty.size} campo(s) atualizado(s).`);
      setDirty(new Set());
      router.refresh();
    } catch {
      toast.error("Falha ao salvar.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <Tabs defaultValue="site">
        <TabsList className="mb-4 flex-wrap">
          {SECTIONS.map((s) => (
            <TabsTrigger key={s.id} value={s.id}>
              {s.title}
            </TabsTrigger>
          ))}
        </TabsList>

        {SECTIONS.map((s) => (
          <TabsContent key={s.id} value={s.id}>
            <Card>
              <CardHeader>
                <CardTitle>{s.title}</CardTitle>
                <CardDescription>{s.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {s.fields.map((f) => (
                  <div key={f.key} className="space-y-1.5">
                    <Label htmlFor={f.key}>
                      {f.label}
                      {dirty.has(f.key) ? (
                        <span className="ml-2 text-xs font-normal text-amber-600">(alterado)</span>
                      ) : null}
                    </Label>
                    {f.type === "textarea" ? (
                      <Textarea
                        id={f.key}
                        rows={4}
                        value={values[f.key] ?? ""}
                        onChange={(e) => onChange(f.key, e.target.value)}
                      />
                    ) : (
                      <Input
                        id={f.key}
                        type={f.type === "url" ? "url" : "text"}
                        value={values[f.key] ?? ""}
                        onChange={(e) => onChange(f.key, e.target.value)}
                      />
                    )}
                    {f.hint ? (
                      <p className="text-xs text-muted-foreground">{f.hint}</p>
                    ) : null}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      <div className="sticky bottom-4 mt-6 flex justify-end">
        <Button onClick={save} disabled={saving || dirty.size === 0} size="lg">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Salvar alterações {dirty.size > 0 ? `(${dirty.size})` : ""}
        </Button>
      </div>
    </div>
  );
}
