/* eslint-disable @next/next/no-img-element */
import { giphy, tenor, type Topic } from "@/data/topics";
import { cn } from "@/lib/utils";

/**
 * Capa animada do tópico (GIF do GIPHY ou do Tenor). Usa <img> comum: o otimizador do Next
 * não preserva animação. Quem prefere menos movimento vê o quadro parado.
 */
export function TopicCover({ topic, size = "small", className, eager }: { topic: Topic; size?: "small" | "full"; className?: string; eager?: boolean }) {
  const { id, slug = "" } = topic.cover;
  const cdn = topic.cover.source === "tenor" ? { full: (i: string) => tenor.full(i, slug), small: (i: string) => tenor.small(i, slug), still: (i: string) => tenor.still(i, slug) } : giphy;
  const src = size === "full" ? cdn.full(id) : cdn.small(id);
  return (
    <div className={cn("relative overflow-hidden bg-surface-2", className)}>
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={cdn.still(id)} />
        <img
          src={src}
          alt={topic.cover.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          style={topic.cover.position ? { objectPosition: topic.cover.position } : undefined}
        />
      </picture>
    </div>
  );
}
