"use client";

import { Check, CheckCircle2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NextStep } from "@/components/features/NextStep";
import { DestinationPhoto } from "@/components/features/DestinationPhoto";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { JobCard } from "@/components/features/JobCard";
import { SavedList, useResolvedSaved } from "@/components/features/SavedList";
import { Avatar } from "@/components/ui/Avatar";
import { LinkButton } from "@/components/ui/Button";
import { CardHeader, Section } from "@/components/ui/Card";
import { Progress, ProgressRing } from "@/components/ui/Progress";
import { EmptyState, Skeleton } from "@/components/ui/States";
import type { TaskCategory } from "@/data/types";
import { useI18n } from "@/i18n/I18nProvider";
import { useFeed } from "@/lib/community";
import { taskTitle } from "@/lib/planner";
import { interestDestinations, nextTasks, personalSuggestions, recommendedJobs, recommendedPosts } from "@/lib/recommendations";
import { useCelebrate } from "@/lib/useCelebrate";
import { usePlannerProgress, useStore } from "@/store/AppStore";

const categoryOrder: TaskCategory[] = ["planning", "work", "contract", "housing", "connectivity", "documents", "community", "safety", "wellbeing"];

export default function DashboardPage() {
  const { t, l, fmt, formatList, locale } = useI18n();
  const { state, hydrated, toggleTask, dismissWelcome } = useStore();
  const progress = usePlannerProgress();
  const celebrate = useCelebrate(progress.done, hydrated);
  const feed = useFeed();
  const saved = useResolvedSaved();
  const d = t.dashboard;
  const profile = state.profile;

  const [hour, setHour] = useState<number | null>(null);
  useEffect(() => setHour(new Date().getHours()), []);
  const greeting = hour === null ? "" : hour < 12 ? d.greeting.morning : hour < 18 ? d.greeting.afternoon : d.greeting.evening;

  if (!hydrated) {
    return (
      <div className="container space-y-4 py-10" aria-busy="true">
        <span className="sr-only">{t.common.loading}</span>
        <Skeleton className="h-9 w-64" />
        <div className="grid gap-4 lg:grid-cols-3"><Skeleton className="h-48" /><Skeleton className="h-48" /><Skeleton className="h-48" /></div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  const tasks = nextTasks(state.planner, profile);
  const suggestions = personalSuggestions(profile);
  const jobs = recommendedJobs(profile);
  const posts = recommendedPosts(profile, feed, 3, locale);
  const dests = interestDestinations(profile);

  const byCategory = categoryOrder
    .map((c) => {
      const list = state.planner.filter((x) => x.category === c);
      return { c, total: list.length, done: list.filter((x) => x.done).length };
    })
    .filter((x) => x.total > 0);

  return (
    <div className="container py-8 sm:py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={profile?.name || t.common.you} color={profile?.avatarColor} src={profile?.avatar} size="lg" />
          <div>
            <h1 className="text-title-2 tracking-[-0.02em] sm:text-title-1" suppressHydrationWarning>
              {greeting}{profile?.name ? `, ${profile.name}` : ""}
            </h1>
            <p className="text-muted">{d.subtitle}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <LinkButton href="/conversas" variant="ghost">{t.nav.messages}</LinkButton>
          <LinkButton href="/planejador" variant="outline">{d.openPlanner}</LinkButton>
        </div>
      </div>

      {!profile && (
        <div className="mt-6 flex flex-col gap-4 rounded-xl bg-primary-soft p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">{d.noProfileTitle}</h2>
            <p className="text-sm text-muted">{d.noProfileText}</p>
          </div>
          <LinkButton href="/onboarding">{d.noProfileCta}</LinkButton>
        </div>
      )}

      {profile && state.prefs.welcomePending && (
        <Section as="section" aria-labelledby="welcome-title" className="relative mt-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-primary">{d.welcomeTitle}</p>
              <h2 id="welcome-title" className="mt-1 text-lg font-semibold">{d.welcomeText}</h2>
              {profile.concerns.length > 0 && <p className="mt-1 text-sm text-muted">{fmt(d.suggestionsBasedOn, { items: formatList(profile.concerns.map((c) => c === "other" && profile.concernOther ? profile.concernOther : t.labels.concern[c])) })}</p>}
            </div>
            <button type="button" onClick={dismissWelcome} className="-m-2 rounded-lg p-2.5 text-muted hover:bg-surface-2" aria-label={d.dismiss}><X className="h-5 w-5" /></button>
          </div>
        </Section>
      )}

      <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-2">
        <div className="grid content-start gap-8">
        {/* Progresso */}
        <Section as="section" aria-labelledby="progress-title" className="p-5">
          <CardHeader id="progress-title" title={d.progressTitle} />
          <div className="mt-4 flex items-center gap-5">
            <ProgressRing value={progress.percent} label={`${d.progressTitle}: ${progress.percent}%`} />
            <div className="flex-1">
              <p className="text-sm">{fmt(d.tasksDone, { done: progress.done, total: progress.total })}</p>
              <Link href="/planejador" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                {d.openPlanner}
              </Link>
            </div>
          </div>
          {/* A Nana aponta para a próxima tarefa, não para o vazio. */}
          <NextStep task={tasks[0]} celebrate={celebrate} className="mt-5 border-t border-border pt-4" />
        </Section>

        {/* Momento */}
        <Section as="section" aria-labelledby="moment-title" className="p-5">
          <CardHeader id="moment-title" title={d.profileTitle} action={<Link href="/perfil" className="text-sm font-medium text-primary hover:underline">{d.editProfile}</Link>} />
          <dl className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between gap-3"><dt className="text-muted">{d.profileStage}</dt><dd className="text-right font-medium">{profile ? t.labels.stage[profile.stage].title : d.notDefined}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">{d.profileTimeframe}</dt><dd className="text-right font-medium">{profile ? t.labels.timeframe[profile.timeframe] : d.notDefined}</dd></div>
            <div className="flex justify-between gap-3"><dt className="text-muted">{d.profileDestination}</dt><dd className="text-right font-medium">{profile?.destination || (profile?.regions.length ? profile.regions.map((r) => t.labels.region[r]).join(", ") : d.notDefined)}</dd></div>
          </dl>
        </Section>

        </div>

        {/* Checklist por área */}
        <Section as="section" aria-labelledby="checklist-title" className="p-5">
          <CardHeader id="checklist-title" title={d.checklistTitle} description={d.checklistText} action={<Link href="/planejador" className="text-sm font-medium text-primary hover:underline">{d.checklistOpen}</Link>} />
          <ul className="mt-4 space-y-2.5">
            {byCategory.map(({ c, done, total }) => (
              <li key={c}>
                <div className="mb-1 flex justify-between text-xs"><span>{t.labels.taskCategory[c]}</span><span className="tabular-nums text-muted">{done} {d.checklistOf} {total}</span></div>
                <Progress value={(done / total) * 100} label={`${t.labels.taskCategory[c]}: ${done} ${d.checklistOf} ${total}`} tone={done === total ? "success" : "primary"} className="h-1.5" />
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-[1.3fr_1fr]">
        {/* Próximas tarefas */}
        <Section as="section" aria-labelledby="next-title" className="p-5">
          <CardHeader id="next-title" title={d.nextTasksTitle} action={<Link href="/planejador" className="text-sm font-medium text-primary hover:underline">{t.common.seeAll}</Link>} />
          {tasks.length === 0 ? (
            <p className="mt-4 flex items-center gap-2 rounded-xl bg-success-soft p-4 text-sm"><CheckCircle2 className="h-5 w-5 text-success" aria-hidden />{d.nextTasksEmpty}</p>
          ) : (
            <ul className="mt-3 divide-y divide-border">
              <AnimatePresence initial={false} mode="popLayout">
                {tasks.map((task) => {
                  const title = taskTitle(task, l);
                  return (
                    <motion.li
                      key={task.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
                      className="flex items-center gap-3 py-3"
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={task.done}
                        aria-label={fmt(t.planner.markDone, { task: title })}
                        onClick={() => toggleTask(task.id)}
                        className="group relative flex h-6 w-6 items-center justify-center rounded-full border-2 before:absolute before:-inset-2.5 before:content-[''] border-border text-transparent transition-colors duration-150 hover:border-success hover:text-success active:scale-90"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden />
                      </button>
                      <span className="flex-1 text-sm font-medium">{title}</span>
                      <span className="whitespace-nowrap text-xs text-muted">{fmt(d.priorityTag, { p: t.labels.priority[task.priority] })}</span>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          )}
        </Section>

        {/* Sugestões */}
        <Section as="section" aria-labelledby="sugg-title" className="p-5">
          <CardHeader id="sugg-title" title={d.suggestionsTitle} />
          <ul className="mt-3">
            {suggestions.map((s) => (
              <li key={s.id}>
                <Link href={s.href} className="block border-t border-border py-3 first:border-t-0 hover:text-primary">
                  <span>
                    <span className="block text-sm font-semibold">{l(s.title)}</span>
                    <span className="block text-sm text-muted">{l(s.text)}</span>
                    <span className="mt-1 block text-sm font-semibold text-primary">{l(s.cta)}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      {/* Vagas */}
      <section aria-labelledby="jobs-title" className="mt-8">
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <h2 id="jobs-title" className="text-lg font-semibold">{d.jobsTitle}</h2>
            <p className="text-sm text-muted">{d.jobsReason}</p>
          </div>
          <Link href="/trabalho" className="text-sm font-medium text-primary hover:underline">{t.common.seeAll}</Link>
        </div>
        <Reveal stagger={0.08} className="grid gap-4 md:grid-cols-3">{jobs.map((j) => <RevealItem key={j.id} className="flex [&>*]:w-full"><JobCard job={j} /></RevealItem>)}</Reveal>
      </section>

      <div className="mt-10 grid gap-x-12 gap-y-8 lg:grid-cols-[1.3fr_1fr]">
        {/* Conteúdos */}
        <Section as="section" aria-labelledby="content-title" className="p-5">
          <CardHeader id="content-title" title={d.contentTitle} action={<Link href="/comunidade" className="text-sm font-medium text-primary hover:underline">{t.common.seeAll}</Link>} />
          <ul className="mt-3 divide-y divide-border">
            {posts.map((p) => (
              <li key={p.id}>
                <Link href={`/comunidade?post=${p.id}`} className="flex gap-3 py-3 hover:opacity-80">
                  <span className="min-w-0">
                    <span className="block text-sm font-medium" lang={p.lang}>{p.title}</span>
                    <span className="text-xs text-muted">{t.labels.postCategory[p.category]}, {fmt(p.comments.length === 1 ? t.community.commentsOne : t.community.comments, { n: p.comments.length })}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {dests.map((dst) => (
              <Link key={dst.id} href={`/moradia/${dst.id}`} className="group overflow-hidden rounded-xl border border-border transition-colors duration-150 hover:border-primary">
                <DestinationPhoto destination={dst} width={500} zoom className="h-24 w-full" sizes="(min-width: 640px) 20vw, 100vw" />
                <span className="block px-3 py-2.5 text-sm font-medium">{l(dst.city)}</span>
              </Link>
            ))}
          </div>
        </Section>

        {/* Salvos */}
        <Section as="section" aria-labelledby="saved-title" className="p-5">
          <CardHeader id="saved-title" title={d.savedTitle} action={saved.length > 0 ? <Link href="/salvos" className="text-sm font-medium text-primary hover:underline">{t.common.seeAll}</Link> : undefined} />
          {saved.length === 0 ? (
            <EmptyState className="mt-3 py-8" title={t.saved.emptyTitle} text={d.savedEmpty} />
          ) : (
            <div className="mt-2"><SavedList items={saved} limit={5} /></div>
          )}
        </Section>
      </div>
    </div>
  );
}
