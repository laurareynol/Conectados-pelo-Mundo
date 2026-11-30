"use client";

import { Photo } from "@/components/ui/Photo";
import { photos, unsplash } from "@/data/photos";
import type { Destination } from "@/data/types";
import { useI18n } from "@/i18n/I18nProvider";

/** Foto real da cidade. Sem foto, fica a cor principal da paleta do destino. */
export function DestinationPhoto({ destination: d, className, width = 800, sizes, zoom, priority }: {
  destination: Destination; className?: string; width?: number; sizes?: string; zoom?: boolean; priority?: boolean;
}) {
  const { l } = useI18n();
  const ref = photos.destinations[d.id];
  return (
    <Photo
      src={ref ? unsplash(ref.src, width) : undefined}
      alt={ref?.alt ?? l(d.city)}
      fallback={d.palette[0]}
      className={className}
      sizes={sizes}
      zoom={zoom}
      priority={priority}
    />
  );
}
