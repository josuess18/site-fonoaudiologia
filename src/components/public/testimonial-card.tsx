import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  name: string;
  content: string;
  rating: number;
}

export function TestimonialCard({ name, content, rating }: Props) {
  return (
    <Card className="h-full border-border/60 bg-background/80">
      <CardContent className="flex h-full flex-col gap-4 p-6">
        <Quote className="h-7 w-7 text-brand-300" />
        <p className="flex-1 text-sm leading-relaxed text-foreground/80">
          {content}
        </p>
        <div>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={
                  i < rating
                    ? "h-4 w-4 fill-amber-400 text-amber-400"
                    : "h-4 w-4 text-muted-foreground/30"
                }
              />
            ))}
          </div>
          <p className="mt-2 font-serif text-base font-semibold">{name}</p>
        </div>
      </CardContent>
    </Card>
  );
}
