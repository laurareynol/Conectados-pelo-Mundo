"use client";

import { motion, useAnimationFrame, useInView, useReducedMotion } from "motion/react";
import { useEffect, useId, useMemo, useRef } from "react";
import { cn } from "@/lib/utils";
import { nanaPoses, type NanaPose } from "./artwork";
import { rigs, type Pt, type RigPart } from "./nanaRig";

/**
 * Nana, a mascote. Cada pose tem um uso fixo (manual de marca, p. 12):
 * acenando = boas-vindas (cadastro, entrar, Comunidade); atendimento = ajuda e erro;
 * alerta = segurança; apontando = próximo passo; duvida = perguntas; comemorando = conquista.
 * Uma pose por bloco: numa página longa (como a inicial), cada seção pode ter a sua.
 *
 * Animação por partes: o corpo respira, a cauda balança sozinha e braços e
 * acessórios fazem o gesto da pose ao aparecer, de tempos em tempos, ao passar o
 * mouse ou tocar, e quando `play` muda.
 */

type Intensity = "full" | "calm";

const TAU = Math.PI * 2;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const easeOutBack = (x: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * (x - 1) ** 3 + c1 * (x - 1) ** 2; };
/** Envelope que sobe e desce dentro de [0, d]: zero fora do gesto. */
const env = (g: number, d: number) => (g >= 0 && g < d ? Math.sin((g / d) * Math.PI) : 0);
const decay = (g: number, d: number) => (g >= 0 && g < d ? 1 - g / d : 0);

interface Frame {
  fig: { y: number; sx: number; sy: number };
  tail: number;
  arm: number;
  arm2: number;
  acc: { x: number; y: number; rot: number; scale: number; opacity: number };
}

/** Estado de cada parte no instante `t` (s), com `g` = segundos desde o último gesto. */
function frameFor(pose: NanaPose, t: number, g: number, k: number, intro: number): Frame {
  const breath = 1 + 0.012 * k * Math.sin((TAU * t) / 3.4);
  const f: Frame = {
    fig: { y: 0, sx: 1, sy: breath },
    // Cauda com ritmo irregular: duas ondas somadas.
    tail: k * (3.2 * Math.sin((TAU * t) / 2.7) + 1.4 * Math.sin((TAU * t) / 1.3 + 1)),
    arm: 0,
    arm2: 0,
    acc: { x: 0, y: 0, rot: 0, scale: 1, opacity: 1 },
  };

  switch (pose) {
    case "acenando":
      f.arm = 2 * k * Math.sin((TAU * t) / 3) + 13 * Math.sin(TAU * g * 2.4) * decay(g, 1.7);
      break;
    case "apontando":
      // Toques curtos na direção apontada.
      f.arm = 1.5 * k * Math.sin((TAU * t) / 3.2) - 6 * Math.abs(Math.sin(TAU * g * 1.8)) * decay(g, 1.4);
      f.fig.y = -4 * env(g, 1.4);
      break;
    case "alerta":
      f.arm = 10 * Math.sin(TAU * g * 3) * decay(g, 1.1);
      f.acc.scale = easeOutBack(intro);
      f.acc.y = 4 * k * Math.sin((TAU * t) / 2.2);
      f.acc.rot = 9 * Math.sin(TAU * g * 2.5) * decay(g, 1);
      break;
    case "duvida":
      f.acc.y = -6 * k * Math.sin((TAU * t) / 2.4) - 16 * env(g, 0.6);
      f.acc.rot = 7 * k * Math.sin((TAU * t) / 2.4 + 1.2) + 20 * Math.sin(TAU * g * 1.6) * decay(g, 1);
      f.fig.sx = 1 + 0.02 * env(g, 0.8);
      break;
    case "atendimento":
      f.arm = 4 * k * Math.sin((TAU * t) / 1.9) * (0.6 + 0.4 * Math.sin((TAU * t) / 5)) + 12 * Math.sin(TAU * g * 1.6) * decay(g, 1.3);
      break;
    case "comemorando": {
      // Pulo com antecipação, impulso, aterrissagem e acomodação.
      if (g >= 0 && g < 0.15) {
        const p = Math.sin((g / 0.15) * (Math.PI / 2));
        f.fig = { y: 0, sx: 1 + 0.05 * p, sy: 1 - 0.08 * p };
      } else if (g >= 0.15 && g < 0.55) {
        const p = (g - 0.15) / 0.4;
        f.fig = { y: -50 * Math.sin(p * Math.PI), sx: 0.97 + 0.03 * p, sy: 1.06 - 0.06 * p };
      } else if (g >= 0.55 && g < 0.72) {
        const p = Math.sin(((g - 0.55) / 0.17) * Math.PI);
        f.fig = { y: 0, sx: 1 + 0.04 * p, sy: 1 - 0.06 * p };
      }
      const pump = 14 * Math.sin(TAU * g * 3.2) * decay(g, 1.2);
      f.arm = -3 * k * Math.sin((TAU * t) / 1.6) - pump;
      f.arm2 = 3 * k * Math.sin((TAU * t) / 1.6) + pump;
      // Na comemoração a cauda abana mais rápido e mais aberto.
      f.tail = k * 4 * Math.sin((TAU * t) / 1.4) + 8 * Math.sin(TAU * g * 3) * decay(g, 1.2);
      break;
    }
  }
  return f;
}

const polyD = (pts: Pt[]) => "M" + pts.map(([x, y]) => `${x} ${y}`).join("L") + "Z";
const rot = (a: number, [x, y]: Pt) => `rotate(${a.toFixed(2)} ${x} ${y})`;

export function Nana({
  pose,
  className,
  title,
  play,
  tone = "primary",
  intensity = "full",
}: {
  pose: NanaPose;
  className?: string;
  /** Texto alternativo. Sem título, a Nana é decorativa. */
  title?: string;
  /** Mude o valor para tocar o gesto de novo (ex.: ao concluir uma tarefa). */
  play?: string | number;
  /** primary: petróleo sobre fundo claro; sand: areia sobre petróleo (manual, p. 12). */
  tone?: "primary" | "light" | "sand";
  /** "calm" reduz os movimentos e só faz o gesto quando há interação. */
  intensity?: Intensity;
}) {
  const art = nanaPoses[pose];
  const rig = rigs[pose];
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.4 });

  const figRef = useRef<SVGGElement>(null);
  const tailRef = useRef<SVGGElement>(null);
  const armRef = useRef<SVGGElement>(null);
  const arm2Ref = useRef<SVGGElement>(null);
  const accRef = useRef<SVGGElement>(null);
  const eyeRefs = useRef<(SVGGElement | null)[]>([]);

  // Separa os subcaminhos: corpo (com os olhos vazados), acessórios e olhos.
  const { bodyD, accD, eyeD } = useMemo(() => {
    const subs = art.d.split(/(?=M)/);
    const acc = new Set(rig.accessory ?? []);
    return {
      bodyD: subs.filter((_, i) => !acc.has(i)).join(""),
      accD: rig.accessoryHidden ? "" : subs.filter((_, i) => acc.has(i)).join(""),
      eyeD: (rig.eyes ?? []).map((e) => subs[e.index]),
    };
  }, [art.d, rig]);

  const [vx, vy, vw, vh] = art.viewBox.split(" ").map(Number);
  const cx = vx + vw / 2;
  const by = vy + vh;
  const parts = ([["tail", rig.tail], ["arm", rig.arm], ["arm2", rig.arm2]] as [string, RigPart | undefined][]).filter((p): p is [string, RigPart] => !!p[1]);
  const big = `M${vx - 400} ${vy - 400}H${vx + vw + 400}V${vy + vh + 400}H${vx - 400}Z`;
  const restClip = big + parts.map(([, p]) => polyD(p.poly)).join("");

  // Agenda de gestos e piscadas.
  const clock = useRef(0);
  const gestureAt = useRef(-99);
  const introAt = useRef<number | null>(null);
  const nextAuto = useRef(0);
  const blinkAt = useRef(-99);
  const nextBlink = useRef(2);
  const k = intensity === "calm" ? 0.5 : 1;

  const trigger = () => {
    gestureAt.current = clock.current;
    if (introAt.current === null) introAt.current = clock.current;
  };

  useEffect(() => {
    if (inView) {
      const id = setTimeout(trigger, 350);
      return () => clearTimeout(id);
    }
  }, [inView]);
  useEffect(() => {
    if (play !== undefined && play !== 0) trigger();
  }, [play]);

  useAnimationFrame((ms) => {
    if (reduce || !inView) return;
    const t = ms / 1000;
    clock.current = t;

    if (intensity === "full" && t > nextAuto.current && gestureAt.current !== -99) {
      if (t - gestureAt.current > 3) trigger();
      nextAuto.current = t + (pose === "comemorando" ? 4.5 : 6) + Math.random() * 3;
    }
    if (t > nextBlink.current) {
      blinkAt.current = t;
      nextBlink.current = t + 2.5 + Math.random() * 3;
    }

    const g = gestureAt.current !== -99 ? t - gestureAt.current : -1;
    const intro = introAt.current === null ? 0 : clamp01((t - introAt.current) / 0.55);
    const f = frameFor(pose, t, g, k, intro);

    figRef.current?.setAttribute("transform", `translate(${cx} ${by + f.fig.y}) scale(${f.fig.sx} ${f.fig.sy}) translate(${-cx} ${-by})`);
    if (rig.tail) tailRef.current?.setAttribute("transform", rot(f.tail, rig.tail.pivot));
    if (rig.arm) armRef.current?.setAttribute("transform", rot(f.arm, rig.arm.pivot));
    if (rig.arm2) arm2Ref.current?.setAttribute("transform", rot(f.arm2, rig.arm2.pivot));
    if (rig.accessoryPivot && accRef.current) {
      const [px, py] = rig.accessoryPivot;
      accRef.current.setAttribute("transform", `translate(${f.acc.x} ${f.acc.y}) translate(${px} ${py}) rotate(${f.acc.rot.toFixed(2)}) scale(${f.acc.scale.toFixed(3)}) translate(${-px} ${-py})`);
      accRef.current.setAttribute("opacity", f.acc.opacity.toFixed(2));
    }
    // Piscar: a pálpebra (forma do olho preenchida) cresce e volta em 160 ms.
    const b = t - blinkAt.current < 0.16 ? Math.sin(((t - blinkAt.current) / 0.16) * Math.PI) : 0;
    rig.eyes?.forEach((e, i) => {
      const [ex, ey] = e.center;
      eyeRefs.current[i]?.setAttribute("transform", `translate(${ex} ${ey}) scale(1 ${b.toFixed(3)}) translate(${-ex} ${-ey})`);
    });
  });

  const partRef = (name: string) => (name === "tail" ? tailRef : name === "arm" ? armRef : arm2Ref);
  const accStart = rig.accessoryPivot && pose === "alerta" && !reduce ? `translate(${rig.accessoryPivot[0]} ${rig.accessoryPivot[1]}) scale(0) translate(${-rig.accessoryPivot[0]} ${-rig.accessoryPivot[1]})` : undefined;

  return (
    <motion.div
      ref={wrap}
      className={cn(tone === "primary" ? "text-primary" : tone === "sand" ? "text-[#FAF6F1]" : "text-bg", className)}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") trigger(); }}
      onPointerDown={trigger}
    >
      <svg
        viewBox={art.viewBox}
        role={title ? "img" : undefined}
        aria-hidden={title ? undefined : true}
        aria-label={title}
        fill="currentColor"
        className="h-full w-full overflow-visible"
      >
        <defs>
          <clipPath id={`${uid}-rest`}><path d={restClip} clipRule="evenodd" /></clipPath>
          {parts.map(([name, p]) => (
            <clipPath key={name} id={`${uid}-${name}`}><path d={polyD(p.grab)} /></clipPath>
          ))}
        </defs>
        <g ref={figRef}>
          {/* Partes atrás do corpo: a base fica escondida e a articulação não aparece. */}
          {parts.map(([name]) => (
            <g key={name} ref={partRef(name)}>
              <g clipPath={`url(#${uid}-${name})`}>
                <path transform={art.transform} d={bodyD} fillRule="evenodd" />
              </g>
            </g>
          ))}
          <g clipPath={`url(#${uid}-rest)`}>
            <path transform={art.transform} d={bodyD} fillRule="evenodd" />
          </g>
          {eyeD.map((d, i) => (
            <g key={i} ref={(el) => { eyeRefs.current[i] = el; }} transform={`translate(0 0) scale(1 0)`}>
              <path transform={art.transform} d={d} />
            </g>
          ))}
          {accD && (
            <g ref={accRef} transform={accStart}>
              <path transform={art.transform} d={accD} fillRule="evenodd" />
            </g>
          )}
        </g>
      </svg>
    </motion.div>
  );
}

export type { NanaPose };
