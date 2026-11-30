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
  // GIF em pé numa capa mais larga que ele: o GIF aparece inteiro, sobre uma cópia desfocada dele mesmo.
  const contain = topic.cover.fullFit === "contain";
  return (
    <div className={cn("relative overflow-hidden bg-surface-2", className)}>
      {contain && (
        <img src={cdn.still(id)} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-2xl" />
      )}
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={cdn.still(id)} />
        <img
          src={src}
          alt={topic.cover.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={cn("absolute inset-0 h-full w-full", contain ? "object-contain" : "object-cover")}
          style={contain ? { objectPosition: size === "full" ? (topic.cover.fullPosition ?? "center") : "center" } : topic.cover.position ? { objectPosition: topic.cover.position } : undefined}
        />
      </picture>
    </div>
  );
}
