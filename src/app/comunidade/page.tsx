"use client";

import { MessageSquarePlus, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { Composer } from "@/components/features/Composer";
import { FilterSelect } from "@/components/features/FilterSelect";
import { PostCard } from "@/components/features/PostCard";
import { TopicCover } from "@/components/features/TopicCover";
import { PillarNav } from "@/components/layout/PillarNav";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { Select } from "@/components/ui/Field";
import { PageHeader } from "@/components/ui/PageHeader";
import { EmptyState, Skeleton } from "@/components/ui/States";
import { destinations } from "@/data/destinations";
import { userAvatar } from "@/data/photos";
import { topics } from "@/data/topics";
import type { LanguageCode, PostType } from "@/data/types";
import { users } from "@/data/users";
import { useI18n } from "@/i18n/I18nProvider";
import { useFeed } from "@/lib/community";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/AppStore";

const langs: LanguageCode[] = ["pt", "en", "es"];

function CommunityInner() {
  const { t, l, fmt } = useI18n();
  const { hydrated, startConversation } = useStore();
  const feed = useFeed();
  const router = useRouter();
  const params = useSearchParams();
  const focusPost = params.get("post");
  const c = t.community;

  const [type, setType] = useState<PostType | "all">("all");
  const [lang, setLang] = useState<LanguageCode | "">("");
  const [dest, setDest] = useState<string>("");
  const [sort, setSort] = useState<"recent" | "popular">("recent");
  const [composerOpen, setComposerOpen] = useState(false);

  useEffect(() => {
    if (hydrated && focusPost) setTimeout(() => document.getElementById(`post-${focusPost}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }, [hydrated, focusPost]);

  const visible = useMemo(() => feed.filter((p) => !p.pendingReview || p.authorId === "me"), [feed]);
  const results = useMemo(
    () =>
      visible
        .filter((p) => (type === "all" || p.type === type) && (!lang || p.lang === lang) && (!dest || p.destinationId === dest))
        .sort((a, b) => (sort === "popular" ? b.likeCount - a.likeCount : b.createdAt.localeCompare(a.createdAt))),
    [visible, type, lang, dest, sort],
  );

  const clear = () => { setType("all"); setLang(""); setDest(""); };
  const mentors = users.filter((u) => u.mentor).slice(0, 4);

  return (
    <div className="container pb-10">
      <PillarNav pillar="community" />
      <PageHeader
        title={c.title}
        subtitle={c.subtitle}
        nana="acenando"
        nanaSide="start"
        actions={<Button onClick={() => setComposerOpen(true)} aria-expanded={composerOpen} aria-controls="composer"><MessageSquarePlus className="h-4 w-4" aria-hidden />{c.newPost}</Button>}
      />

      <Composer open={composerOpen} onClose={() => setComposerOpen(false)} />

      <Notice tone="info" title={c.visibilityTitle} className="mb-8">{c.visibilityText}</Notice>

      {/* Tópicos: cada um tem página própria, com capa animada */}
      <section aria-labelledby="topics-title">
        <h2 id="topics-title" className="text-title-2">{c.topicsTitle}</h2>
        <p className="mt-2 max-w-xl text-muted">{c.topicsText}</p>
        <Reveal as="ul" stagger={0.05} className="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4">
          {topics.map((topic) => {
            const n = visible.filter((p) => p.category === topic.category).length;
            return (
              <RevealItem as="li" key={topic.slug}>
                <Link href={`/comunidade/${topic.slug}`} className="group block rounded-xl">
                  <TopicCover topic={topic} className="aspect-[4/3] rounded-xl transition-transform duration-300 ease-out group-hover:-translate-y-1" />
                  <h3 className="mt-3 font-display font-bold leading-tight group-hover:text-primary">{t.labels.postCategory[topic.category]}</h3>
                  <p className="mt-0.5 text-sm text-muted">{fmt(n === 1 ? c.topicCountOne : c.topicCount, { n })}</p>
                </Link>
              </RevealItem>
            );
          })}
        </Reveal>
        <p className="mt-4 text-xs text-muted">{c.gifCredit} GIPHY · Tenor</p>
      </section>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_280px]">
        <section aria-labelledby="recent-title" className="min-w-0">
          <h2 id="recent-title" className="text-title-2">{c.recentTitle}</h2>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-border">
            <div role="tablist" aria-label={c.filterType} className="-mb-px flex gap-1 overflow-x-auto">
              {(["all", "question", "story"] as const).map((x) => (
                <button
                  key={x}
                  role="tab"
                  type="button"
                  aria-selected={type === x}
                  onClick={() => setType(x)}
                  className={cn("min-h-[44px] whitespace-nowrap border-b-2 px-4 text-sm font-medium transition-colors", type === x ? "border-primary text-primary" : "border-transparent text-muted hover:text-fg")}
                >
                  {x === "all" ? t.common.all : t.labels.postType[x]}
                </button>
              ))}
            </div>
          </div>

          <form role="search" aria-label={t.common.filters} onSubmit={(e) => e.preventDefault()} className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <FilterSelect id="c-lang" label={c.filterLanguage} value={lang} onChange={setLang} options={langs.map((x) => ({ value: x, label: t.labels.lang[x] }))} />
            <FilterSelect id="c-dest" label={c.filterDestination} value={dest} onChange={setDest} options={destinations.map((d) => ({ value: d.id, label: l(d.city) }))} />
            <div className="col-span-2 sm:col-span-1">
              <label htmlFor="c-sort" className="mb-1 block text-xs font-medium text-muted">{t.common.sortBy}</label>
              <Select id="c-sort" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="h-10">
                <option value="recent">{c.sortRecent}</option>
                <option value="popular">{c.sortPopular}</option>
              </Select>
            </div>
          </form>

          <p className="mt-4 text-sm text-muted" aria-live="polite">{fmt(c.count, { n: results.length })}</p>

          <div className="mt-2">
            {!hydrated ? (
              Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="mb-4 h-40" />)
            ) : results.length === 0 ? (
              <EmptyState
                title={c.emptyTitle}
                text={c.emptyText}
                action={<div className="flex gap-2"><Button variant="outline" onClick={clear}>{t.common.clearFilters}</Button><Button onClick={() => setComposerOpen(true)}>{c.newPost}</Button></div>}
              />
            ) : (
              results.map((p) => <PostCard key={p.id} post={p} defaultOpen={p.id === focusPost} highlight={p.id === focusPost} />)
            )}
          </div>
        </section>

        <aside className="space-y-10 lg:sticky lg:top-24 lg:self-start">
          <section aria-labelledby="people">
            <h2 id="people" className="font-display text-lg font-bold">{c.peopleTitle}</h2>
            <p className="text-sm text-muted">{c.peopleText}</p>
            <ul className="mt-4 divide-y divide-border">
              {mentors.map((u) => (
                <li key={u.id} className="flex items-center gap-3 py-3">
                  <Avatar name={u.name} color={u.color} src={userAvatar(u.id)} />
                  <div className="min-w-0 flex-1">
                    <Link href={`/pessoas/${u.id}`} className="block truncate text-sm font-semibold hover:underline">{u.name}</Link>
                    <p className="truncate text-xs text-muted">{t.labels.area[u.area]}, {u.base}</p>
                  </div>
                  <Button variant="ghost" size="sm" aria-label={`${c.sendMessage}: ${u.name}`} onClick={() => router.push(`/conversas?c=${startConversation(u.id)}`)}>
                    {t.common.send}
                  </Button>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="mod-title" className="border-t border-border pt-6">
            <h2 id="mod-title" className="flex items-center gap-2 text-sm font-semibold"><ShieldCheck className="h-4 w-4 text-primary" aria-hidden />{c.moderationTitle}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{c.moderationText}</p>
            <Link href="/seguranca#regras" className="mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-primary hover:underline">{c.rulesLink}</Link>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default function CommunityPage() {
  return <Suspense fallback={<div className="container py-10"><Skeleton className="h-64" /></div>}><CommunityInner /></Suspense>;
}
