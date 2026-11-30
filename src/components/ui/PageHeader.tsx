"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Nana, type NanaPose } from "../brand/Nana";

const ease = [0.22, 1, 0.36, 1] as const;

export function PageHeader({ eyebrow, title, subtitle, actions, className, nana, nanaPlay, nanaSide = "end" }: {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  /** Pose da Nana para esta tela (uma por tela, conforme o manual). */
  nana?: NanaPose;
  nanaPlay?: string | number;
  /**
   * "start": Nana à esquerda; ações à direita, na linha do subtítulo.
   * "end": título à esquerda, ações e Nana à direita.
   */
  nanaSide?: "start" | "end";
}) {
  const reduce = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, ease, delay },
  });

  const text = (
    <div className="max-w-2xl">
      {eyebrow && <motion.p {...enter(0)} className="mb-2 text-sm font-medium text-primary">{eyebrow}</motion.p>}
      <motion.h1 {...enter(0.04)} className="text-title-2 tracking-[-0.02em] sm:text-title-1">{title}</motion.h1>
      {subtitle && <motion.p {...enter(0.1)} className="mt-3 text-lg leading-relaxed text-muted">{subtitle}</motion.p>}
    </div>
  );

  if (nanaSide === "start") {
    // Título sozinho em cima; subtítulo e ações dividem a linha de baixo, alinhados entre si.
    return (
      <header className={cn("flex items-center gap-6 pb-10 pt-10 sm:pt-12", className)}>
        {nana && <Nana pose={nana} play={nanaPlay} className="hidden h-32 w-32 shrink-0 sm:block" />}
        <div className="min-w-0 flex-1">
          {eyebrow && <motion.p {...enter(0)} className="mb-2 text-sm font-medium text-primary">{eyebrow}</motion.p>}
          <motion.h1 {...enter(0.04)} className="text-title-2 tracking-[-0.02em] sm:text-title-1">{title}</motion.h1>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {subtitle && <motion.p {...enter(0.1)} className="max-w-2xl text-lg leading-relaxed text-muted">{subtitle}</motion.p>}
            {actions && <motion.div {...enter(0.16)} className="flex shrink-0 flex-wrap gap-3">{actions}</motion.div>}
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={cn("flex flex-col gap-5 pb-8 pt-10 sm:flex-row sm:items-end sm:justify-between sm:pt-14", className)}>
      {text}
      {(actions || nana) && (
        <motion.div {...enter(0.16)} className="flex flex-wrap items-end gap-3">
          {actions}
          {nana && <Nana pose={nana} play={nanaPlay} className="hidden h-24 w-24 sm:block" />}
        </motion.div>
      )}
    </header>
  );
}
