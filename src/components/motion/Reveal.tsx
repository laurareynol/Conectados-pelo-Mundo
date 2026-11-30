"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

type Tag = "div" | "section" | "ul" | "ol" | "li" | "header" | "article";

/** Aparece ao entrar na tela. Com `stagger`, os filhos <RevealItem> entram em sequência. */
export function Reveal({
  as = "div",
  stagger = 0,
  delay = 0,
  className,
  children,
  id,
  "aria-labelledby": labelledBy,
}: {
  as?: Tag;
  stagger?: number;
  delay?: number;
  className?: string;
  children: React.ReactNode;
  id?: string;
  "aria-labelledby"?: string;
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  const variants: Variants = stagger
    ? { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }
    : { hidden: item.hidden, show: { ...(item.show as object), transition: { duration: 0.45, ease, delay } } };
  return (
    <Comp
      id={id}
      aria-labelledby={labelledBy}
      className={className}
      variants={variants}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({ as = "div", className, children }: { as?: Tag; className?: string; children: React.ReactNode }) {
  const Comp = motion[as];
  return (
    <Comp className={className} variants={item}>
      {children}
    </Comp>
  );
}
