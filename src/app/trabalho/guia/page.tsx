"use client";

import { ArrowRight, CircleMinus, CirclePlus } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { Section } from "@/components/ui/Card";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { PillarNav } from "@/components/layout/PillarNav";
import { SaveButton } from "@/components/ui/SaveButton";
import { workGuides } from "@/data/guides";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";

const levelDots = { low: 1, medium: 2, high: 3 } as const;

export default function GuidePage() {
  const { t, l } = useI18n();
  const g = t.guide;
  const levelLabel = { low: g.low, medium: g.medium, high: g.high };

  return (
    <div className="container pb-10">
      <PillarNav pillar="work" />
      <PageHeader title={g.title} subtitle={g.subtitle} className="pt-4 sm:pt-4" />
      <Notice tone="warning" title={t.common.important}>{g.disclaimer}</Notice>

      <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
        <nav aria-label={g.onThisPage} className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-2 text-sm font-semibold">{g.onThisPage}</p>
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            <li><a href="#viabilidade" className="block rounded-lg px-3 py-1.5 text-sm hover:bg-surface-2">{g.viability.title}</a></li>
            {workGuides.map((x) => (
              <li key={x.id}><a href={`#${x.id}`} className="block rounded-lg px-3 py-1.5 text-sm hover:bg-surface-2">{l(x.title)}</a></li>
            ))}
            <li><a href="#regulamentadas" className="block rounded-lg px-3 py-1.5 text-sm hover:bg-surface-2">{g.regulated.title}</a></li>
            <li><a href="#comparativo" className="block rounded-lg px-3 py-1.5 text-sm hover:bg-surface-2">{g.compareTitle}</a></li>
          </ul>
        </nav>

        <div className="min-w-0 space-y-5">
          <ViabilityCheck />
          {workGuides.map((x) => (
            <Section as="section" key={x.id} id={x.id} aria-labelledby={`${x.id}-t`} className="scroll-mt-24 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 id={`${x.id}-t`} className="text-xl font-bold">{l(x.title)}</h2>
                  <p className="mt-1 text-muted">{l(x.summary)}</p>
                </div>
                <SaveButton type="guide" id={x.id} label={l(x.title)} />
              </div>
              <h3 className="mt-5 text-sm font-semibold">{g.whatIs}</h3>
              <p className="mt-1.5 leading-relaxed">{l(x.whatIs)}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-success-soft p-4">
                  <h3 className="flex items-center gap-1.5 text-sm font-semibold"><CirclePlus className="h-4 w-4 text-success" aria-hidden />{g.pros}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{x.pros.map((p, i) => <li key={i}>{l(p)}</li>)}</ul>
                </div>
                <div className="rounded-xl bg-warning-soft p-4">
                  <h3 className="flex items-center gap-1.5 text-sm font-semibold"><CircleMinus className="h-4 w-4 text-warning" aria-hidden />{g.cons}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{x.cons.map((p, i) => <li key={i}>{l(p)}</li>)}</ul>
                </div>
              </div>
              <div className="mt-4 rounded-xl border border-border p-4">
                <h3 className="text-sm font-semibold">{g.forNomads}</h3>
                <p className="mt-0.5 text-sm text-muted">{l(x.forNomads)}</p>
              </div>
              <Link href={`/trabalho?vinculo=${x.contract}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                {g.seeJobs}<ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Section>
          ))}

          <Section as="section" id="regulamentadas" aria-labelledby="reg-t" className="scroll-mt-24 p-5 sm:p-6">
            <h2 id="reg-t" className="text-xl font-bold">{g.regulated.title}</h2>
            <p className="mt-2 leading-relaxed">{g.regulated.text}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{g.regulated.items.map((x, i) => <li key={i}>{x}</li>)}</ul>
          </Section>

          <Section as="section" id="comparativo" aria-labelledby="cmp-t" className="scroll-mt-24 overflow-hidden">
            <h2 id="cmp-t" className="p-5 pb-3 text-xl font-bold">{g.compareTitle}</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm">
                <thead className="bg-surface-2 text-left">
                  <tr>
                    <th scope="col" className="px-5 py-3 font-semibold">{g.compareModel}</th>
                    <th scope="col" className="px-5 py-3 font-semibold">{g.compareStability}</th>
                    <th scope="col" className="px-5 py-3 font-semibold">{g.compareAutonomy}</th>
                    <th scope="col" className="px-5 py-3 font-semibold">{g.compareBureaucracy}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {workGuides.map((x) => (
                    <tr key={x.id}>
                      <th scope="row" className="px-5 py-3 text-left font-medium">{l(x.title)}</th>
                      {([x.stability, x.autonomy, x.bureaucracy] as const).map((v, i) => (
                        <td key={i} className="px-5 py-3">
                          <span className="inline-flex items-center gap-2">
                            <span className="flex gap-0.5" aria-hidden>
                              {[1, 2, 3].map((n) => <span key={n} className={cn("h-2 w-4 rounded-full", n <= levelDots[v] ? "bg-primary" : "bg-surface-2")} />)}
                            </span>
                            {levelLabel[v]}
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="px-5 py-3 text-xs text-muted">{g.disclaimer}</p>
          </Section>
        </div>
      </div>
    </div>
  );
}

const viabilityKeys = ["remote", "visits", "agreement", "income", "timezone"] as const;
type Answer = "yes" | "no" | "unsure";

/** Checagem de viabilidade (achado A2: a viabilidade depende de visitas presenciais, confiança da gestão e da atividade). */
function ViabilityCheck() {
  const { t } = useI18n();
  const v = t.guide.viability;
  const [answers, setAnswers] = useState<Partial<Record<(typeof viabilityKeys)[number], Answer>>>({});
  const answered = viabilityKeys.filter((k) => answers[k]).length;
  // "visits" é a única pergunta em que "não" é a resposta favorável.
  const ok = (k: (typeof viabilityKeys)[number]) => (k === "visits" ? answers[k] === "no" : answers[k] === "yes");
  const pending = viabilityKeys.filter((k) => answers[k] && !ok(k));
  const score = viabilityKeys.filter(ok).length;
  const result = answered < viabilityKeys.length ? null : score === 5 ? v.resultReady : score >= 3 ? v.resultAdjust : v.resultPrepare;
  return (
    <Section as="section" id="viabilidade" aria-labelledby="via-t" className="scroll-mt-24 p-5 sm:p-6">
      <h2 id="via-t" className="text-xl font-bold">{v.title}</h2>
      <p className="mt-1 text-muted">{v.text}</p>
      <ol className="mt-4 space-y-3">
        {viabilityKeys.map((k, i) => (
          <li key={k} className="rounded-xl border border-border p-3">
            <fieldset>
              <legend className="text-sm font-medium">{i + 1}. {v.questions[k]}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {(["yes", "no", "unsure"] as const).map((a) => (
                  <label key={a} className={cn("cursor-pointer rounded-full border px-3 py-1 text-sm", answers[k] === a ? "border-primary bg-primary-soft text-primary" : "border-border")}>
                    <input type="radio" name={`via-${k}`} value={a} className="sr-only" checked={answers[k] === a} onChange={() => setAnswers((s) => ({ ...s, [k]: a }))} />
                    {v.answers[a]}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      <div aria-live="polite">
        {result && (
          <div className="mt-4 rounded-xl bg-surface-2 p-4">
            <p className="font-semibold">{result}</p>
            {pending.length > 0 && (
              <>
                <p className="mt-2 text-sm">{v.pendingTitle}</p>
                <ul className="mt-1 list-disc space-y-1 pl-5 text-sm">{pending.map((k) => <li key={k}>{v.tips[k]}</li>)}</ul>
              </>
            )}
          </div>
        )}
      </div>
      <p className="mt-3 text-xs text-muted">{v.note}</p>
    </Section>
  );
}
