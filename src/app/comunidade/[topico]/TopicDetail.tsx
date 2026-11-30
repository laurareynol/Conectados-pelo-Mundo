"use client";

import { ArrowLeft, MessageSquarePlus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Nana } from "@/components/brand/Nana";
import { Composer } from "@/components/features/Composer";
import { PostCard } from "@/components/features/PostCard";
import { TopicCover } from "@/components/features/TopicCover";
import { Button } from "@/components/ui/Button";
import { EmptyState, Skeleton } from "@/components/ui/States";
import { getTopic, topics } from "@/data/topics";
import type { PostType } from "@/data/types";
import { useI18n } from "@/i18n/I18nProvider";
import { useFeed } from "@/lib/community";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/AppStore";

export function TopicDetail({ slug }: { slug: string }) {
  const { t, l, fmt } = useI18n();
  const { hydrated } = useStore();
  const feed = useFeed();
  const reduce = useReducedMotion();
  const topic = getTopic(slug);
  const c = t.community;
  const [type, setType] = useState<PostType | "all">("all");
  const [composerOpen, setComposerOpen] = useState(false);

  const posts = useMemo(
    () =>
      feed
        .filter((p) => topic && p.category === topic.category && (!p.pendingReview || p.authorId === "me") && (type === "all" || p.type === type))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [feed, topic, type],
  );

  if (!topic) {
    return (
      <div className="container py-16">
        <EmptyState nana="acenando" title={t.states.notFoundTitle} action={<Link href="/comunidade" className="font-semibold text-primary hover:underline">{c.allTopics}</Link>} />
      </div>
    );
  }

  const title = t.labels.postCategory[topic.category];
  const others = topics.filter((x) => x.slug !== topic.slug);

  return (
    <div className="pb-10">
      {/* Capa animada do tópico, com o título por cima */}
      <section className="container pt-6">
        <Link href="/comunidade" className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-muted hover:text-fg">
          <ArrowLeft className="h-4 w-4" aria-hidden />{c.allTopics}
        </Link>
        <motion.div
          className="relative mt-2 overflow-hidden rounded-2xl"
          initial={reduce ? false : { opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <TopicCover topic={topic} size="full" eager className="aspect-[16/10] sm:aspect-[21/8]" />
          {/* Véu escuro só na base, para o título ter contraste sobre o GIF */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#163A3D]/90 via-[#163A3D]/50 to-transparent px-5 pb-5 pt-16 sm:px-8 sm:pb-7">
            <h1 className="text-title-2 text-[#FAF6F1] sm:text-title-1">{title}</h1>
            <p className="mt-1 max-w-2xl text-[#FAF6F1]/90 sm:text-lg">{l(topic.description)}</p>
          </div>
        </motion.div>
        <p className="mt-2 text-xs text-muted">
          {c.gifCredit} {topic.cover.source === "tenor" ? "Tenor" : "GIPHY"}: <a href={topic.cover.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-fg">{topic.cover.alt}</a>
        </p>
      </section>

      <div className="container mt-10 grid gap-10 lg:grid-cols-[1fr_280px]">
        <section aria-labelledby="topic-posts" className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="topic-posts" className="text-title-2">{fmt(posts.length === 1 ? c.topicCountOne : c.topicCount, { n: posts.length })}</h2>
            <Button onClick={() => setComposerOpen(true)} aria-expanded={composerOpen} aria-controls="composer">
              <MessageSquarePlus className="h-4 w-4" aria-hidden />{c.publishHere}
            </Button>
          </div>

          <div className="mt-4">
            <Composer open={composerOpen} onClose={() => setComposerOpen(false)} defaultCategory={topic.category} lockCategory />
          </div>

          <div role="tablist" aria-label={c.filterType} className="flex gap-1 border-b border-border">
            {(["all", "question", "story"] as const).map((x) => (
              <button
                key={x}
                role="tab"
                type="button"
                aria-selected={type === x}
                onClick={() => setType(x)}
                className={cn("-mb-px min-h-[44px] whitespace-nowrap border-b-2 px-4 text-sm font-medium transition-colors", type === x ? "border-primary text-primary" : "border-transparent text-muted hover:text-fg")}
              >
                {x === "all" ? t.common.all : t.labels.postType[x]}
              </button>
            ))}
          </div>

          <div className="mt-2">
            {!hydrated ? (
              <Skeleton className="mt-4 h-40" />
            ) : posts.length === 0 ? (
              <EmptyState className="mt-6" nana="acenando" title={c.topicEmpty} action={<Button onClick={() => setComposerOpen(true)}>{c.publishHere}</Button>} />
            ) : (
              posts.map((p) => <PostCard key={p.id} post={p} showTopic={false} />)
            )}
          </div>
        </section>

        <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
          <section aria-labelledby="rules-title">
            <div className="flex items-end gap-3">
              <h2 id="rules-title" className="flex-1 font-display text-lg font-bold">{c.topicRules}</h2>
              {/* Nana acenando: recebe quem chega ao tópico, ao lado dos combinados */}
              <Nana pose="acenando" intensity="calm" className="h-16 w-16 shrink-0" />
            </div>
            <ol className="mt-3 space-y-3 border-t border-border pt-3">
              {topic.rules.map((r, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed">
                  <span className="font-display font-bold text-primary">{i + 1}</span>
                  <span>{l(r)}</span>
                </li>
              ))}
            </ol>
            <Link href="/seguranca#regras" className="mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-primary hover:underline">{c.rulesLink}</Link>
          </section>

          <nav aria-labelledby="other-topics">
            <h2 id="other-topics" className="font-display text-lg font-bold">{c.topicsTitle}</h2>
            <ul className="mt-3 divide-y divide-border border-t border-border">
              {others.map((x) => (
                <li key={x.slug}>
                  <Link href={`/comunidade/${x.slug}`} className="group flex items-center gap-3 py-2.5">
                    <TopicCover topic={x} className="h-10 w-14 shrink-0 rounded-md" />
                    <span className="text-sm font-medium group-hover:text-primary">{t.labels.postCategory[x.category]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </div>
  );
}
