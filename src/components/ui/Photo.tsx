"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Foto real vinda do CDN do Unsplash. Se a imagem não carregar, fica o fundo
 * na cor indicada (da paleta do destino ou da marca), sem quebrar o layout.
 */
export function Photo({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  priority,
  fallback = "rgb(var(--surface-2))",
  zoom,
  position,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallback?: string;
  /** Aproxima levemente quando o card pai (com a classe `group`) recebe hover. */
  zoom?: boolean;
  /** object-position do recorte, ex.: "center top" para manter rostos fora do card. */
  position?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("relative overflow-hidden", className)} style={{ backgroundColor: fallback }}>
      {src && !failed && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          // Se a imagem carregou antes da hidratação, o onLoad não dispara: confere no mount.
          ref={(img) => { if (img?.complete && img.naturalWidth > 0) setLoaded(true); }}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={position ? { objectPosition: position } : undefined}
          className={cn(
            "object-cover transition-[opacity,transform] duration-500 ease-out",
            loaded ? "opacity-100" : "opacity-0",
            zoom && "group-hover:scale-[1.04]",
          )}
        />
      )}
    </div>
  );
}
