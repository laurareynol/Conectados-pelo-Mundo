/* eslint-disable @next/next/no-img-element */
import { giphy, type Topic } from "@/data/topics";
import { cn } from "@/lib/utils";

/**
 * Capa animada do tópico (GIF do GIPHY). Usa <img> comum: o otimizador do Next
 * não preserva animação. Quem prefere menos movimento vê o quadro parado.
 */
export function TopicCover({ topic, size = "small", className, eager }: { topic: Topic; size?: "small" | "full"; className?: string; eager?: boolean }) {
  const src = size === "full" ? giphy.full(topic.cover.id) : giphy.small(topic.cover.id);
  return (
    <div className={cn("relative overflow-hidden bg-surface-2", className)}>
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={giphy.still(topic.cover.id)} />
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
