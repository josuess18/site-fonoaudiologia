import * as Icons from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

type LucideIconName = keyof typeof Icons;

function getIcon(name: string) {
  const key = name
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("") as LucideIconName;
  const Icon = Icons[key];
  return (Icon as Icons.LucideIcon | undefined) ?? Icons.Sparkles;
}

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
}

export function ServiceCard({ title, description, icon }: ServiceCardProps) {
  const Icon = getIcon(icon);
  return (
    <Card className="group h-full border-border/60 bg-background/60 transition-all hover:-translate-y-1 hover:border-brand-300 hover:shadow-md">
      <CardHeader>
        <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
          <Icon className="h-6 w-6" />
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription className="mt-2 leading-relaxed">{description}</CardDescription>
      </CardHeader>
    </Card>
  );
}
