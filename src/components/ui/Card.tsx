import { cn } from "@/lib/utils";

type Tag = "div" | "article" | "section" | "li" | "aside";

/** Card: só para unidades fechadas e clicáveis que se repetem (vaga, destino). */
export function Card({ className, as: As = "div", ...props }: React.HTMLAttributes<HTMLElement> & { as?: Tag }) {
  return <As className={cn("rounded-xl border border-border bg-surface shadow-card", className)} {...props} />;
}

// Remove padding de caixa: numa seção sem moldura, o texto encosta na margem da página.
const boxPadding = /^(?:sm:|md:|lg:)?p[xy]?-[\d.]+$/;
const strip = (className?: string) => (className ?? "").split(/\s+/).filter((c) => c && !boxPadding.test(c)).join(" ");

/**
 * Seção sem moldura: separada por um fio no topo e espaço, sem caixa em volta.
 * Use no lugar de Card para blocos de conteúdo (painel, perfil, detalhes).
 */
export function Section({ className, as: As = "section", ...props }: React.HTMLAttributes<HTMLElement> & { as?: Tag }) {
  return <As className={cn("border-t border-border pt-5", strip(className))} {...props} />;
}

export function CardHeader({ title, action, description, id }: { title: React.ReactNode; action?: React.ReactNode; description?: React.ReactNode; id?: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 id={id} className="font-display text-lg font-bold">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}
