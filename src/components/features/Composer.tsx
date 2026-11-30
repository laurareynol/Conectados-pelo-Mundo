"use client";

import { ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { useToast } from "@/components/ui/Toast";
import { destinations } from "@/data/destinations";
import { topics } from "@/data/topics";
import type { LanguageCode, PostCategory, PostType } from "@/data/types";
import { useI18n } from "@/i18n/I18nProvider";
import { needsModeration } from "@/lib/community";
import { cn } from "@/lib/utils";
import { useStore } from "@/store/AppStore";

const langs: LanguageCode[] = ["pt", "en", "es"];

/** Formulário de nova publicação. Num tópico, a categoria já vem escolhida. */
export function Composer({ open, onClose, defaultCategory = "planning", lockCategory }: {
  open: boolean;
  onClose: () => void;
  defaultCategory?: PostCategory;
  lockCategory?: boolean;
}) {
  const { t, l, locale } = useI18n();
  const { addPost } = useStore();
  const toast = useToast();
  const c = t.community;
  const [type, setType] = useState<PostType>("question");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [category, setCategory] = useState<PostCategory>(defaultCategory);
  const [lang, setLang] = useState<LanguageCode>(locale);
  const [dest, setDest] = useState("");
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (open) { setLang(locale); setCategory(defaultCategory); } }, [open, locale, defaultCategory]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = { title: title.trim().length < 8 ? c.errorTitle : undefined, body: body.trim().length < 20 ? c.errorBody : undefined };
    setErrors(errs);
    if (errs.title || errs.body) return;
    setLoading(true);
    const flagged = needsModeration(`${title} ${body}`);
    setTimeout(() => {
      addPost({ type, title: title.trim(), body: body.trim(), category, lang, destinationId: dest || undefined, pendingReview: flagged });
      if (flagged) toast(c.moderation, "info");
      setLoading(false);
      setTitle(""); setBody(""); setDest("");
      onClose();
    }, 400);
  };

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.section
          key="composer"
          aria-labelledby="composer-title"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="mb-8 rounded-xl border border-border bg-surface p-5 sm:p-6">
            <h2 id="composer-title" className="mb-4 text-lg font-bold">{c.formTitle}</h2>
            <form id="composer" onSubmit={submit} className="space-y-4" noValidate>
              <fieldset>
                <legend className="mb-2 text-sm font-medium">{c.type}</legend>
                <div className="flex gap-2">
                  {(["question", "story"] as const).map((x) => (
                    <label key={x} className={cn("flex min-h-[44px] flex-1 cursor-pointer items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary", type === x ? "border-primary bg-primary-soft text-primary" : "border-border hover:bg-surface-2")}>
                      <input type="radio" name="ptype" className="sr-only" checked={type === x} onChange={() => setType(x)} />
                      {t.labels.postType[x]}
                    </label>
                  ))}
                </div>
              </fieldset>
              <Field label={c.postTitle} error={errors.title}>
                {(f) => <Input {...f} autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder={c.postTitlePlaceholder} maxLength={120} />}
              </Field>
              <Field label={c.body} error={errors.body} hint={`${body.length}/1500 ${t.common.character}`}>
                {(f) => <Textarea {...f} value={body} onChange={(e) => setBody(e.target.value)} placeholder={c.bodyPlaceholder} maxLength={1500} className="min-h-[140px]" />}
              </Field>
              <div className="grid gap-3 sm:grid-cols-3">
                {!lockCategory && (
                  <Field label={c.category}>
                    {(f) => <Select {...f} value={category} onChange={(e) => setCategory(e.target.value as PostCategory)}>{topics.map((x) => <option key={x.slug} value={x.category}>{t.labels.postCategory[x.category]}</option>)}</Select>}
                  </Field>
                )}
                <Field label={c.language}>
                  {(f) => <Select {...f} value={lang} onChange={(e) => setLang(e.target.value as LanguageCode)}>{langs.map((x) => <option key={x} value={x}>{t.labels.lang[x]}</option>)}</Select>}
                </Field>
                <Field label={c.destination} optional={t.common.optional}>
                  {(f) => (
                    <Select {...f} value={dest} onChange={(e) => setDest(e.target.value)}>
                      <option value="">{c.noDestination}</option>
                      {destinations.map((d) => <option key={d.id} value={d.id}>{l(d.city)}</option>)}
                    </Select>
                  )}
                </Field>
              </div>
              <p className="flex items-center gap-1.5 text-xs text-muted">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
                {c.rulesNote} <Link href="/seguranca#regras" className="font-medium text-primary hover:underline" onClick={onClose}>{c.rulesLink}</Link>.
              </p>
              <div className="flex justify-end gap-2 border-t border-border pt-4">
                <Button variant="ghost" onClick={onClose}>{t.common.cancel}</Button>
                <Button type="submit" loading={loading}>{c.publish}</Button>
              </div>
            </form>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
