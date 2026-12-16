"use client";

import { Check, ChevronDown, Pencil, Plus, RotateCcw, Scale, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NextStep } from "@/components/features/NextStep";
import { nextTasks } from "@/lib/recommendations";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Card";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Field, Input, Select, Textarea } from "@/components/ui/Field";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { PillarNav } from "@/components/layout/PillarNav";
import { Progress } from "@/components/ui/Progress";
import { EmptyState, Skeleton } from "@/components/ui/States";
import { useToast } from "@/components/ui/Toast";
import { getTemplate } from "@/data/planner";
import type { Priority, TaskCategory } from "@/data/types";
import { useI18n } from "@/i18n/I18nProvider";
import { taskTitle } from "@/lib/planner";
import { useCelebrate } from "@/lib/useCelebrate";
import { cn } from "@/lib/utils";
import { usePlannerProgress, useStore } from "@/store/AppStore";
import type { PlannerTask } from "@/store/types";

const priorities: Priority[] = ["high", "medium", "low"];
const categories: TaskCategory[] = ["planning", "work", "contract", "housing", "connectivity", "documents", "community", "safety", "wellbeing"];

export default function PlannerPage() {
  const { t, fmt } = useI18n();
  const { state, hydrated, addTask, resetPlanner } = useStore();
  const progress = usePlannerProgress();
  const toast = useToast();
  const p = t.planner;

  const [status, setStatus] = useState<"all" | "pending" | "done">("all");
  const [priority, setPriority] = useState<Priority | "all">("all");
  const [category, setCategory] = useState<TaskCategory | "all">("all");
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<TaskCategory>("planning");
  const [newPriority, setNewPriority] = useState<Priority>("medium");
  const [addError, setAddError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);

  // Nana aponta o próximo passo e comemora quando uma tarefa é concluída.
  const celebrate = useCelebrate(progress.done, hydrated);

  useEffect(() => {
    if (!hydrated) return;
    const hash = window.location.hash.replace("#task-", "");
    if (hash) {
      setOpenId(hash);
      setTimeout(() => document.getElementById(`task-${hash}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    }
  }, [hydrated]);

  const filtered = state.planner.filter(
    (x) =>
      (status === "all" || (status === "done" ? x.done : !x.done)) &&
      (priority === "all" || x.priority === priority) &&
      (category === "all" || x.category === category),
  );

  const submitNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTitle.trim().length < 3) { setAddError(p.addError); return; }
    const task = addTask(newTitle.trim(), newCategory, newPriority);
    setNewTitle("");
    setAddError(null);
    setOpenId(task.id);
  };

  return (
    <div className="container pb-10">
      <PillarNav pillar="planner" />
      <PageHeader
        title={p.title}
        subtitle={p.subtitle}
        actions={<Button variant="outline" size="sm" onClick={() => setConfirmReset(true)}><RotateCcw className="h-4 w-4" aria-hidden />{p.reset}</Button>}
      />

      <Notice tone="warning" title={t.common.important}>{p.disclaimer}</Notice>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <Section className="p-5">
            {hydrated ? (
              <>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-display text-title-2">{fmt(p.progress, { percent: progress.percent })}</p>
                  <p className="text-sm text-muted">{fmt(t.dashboard.tasksDone, { done: progress.done, total: progress.total })}</p>
                </div>
                <Progress className="mt-3 h-3" value={progress.percent} label={fmt(p.progress, { percent: progress.percent })} tone={progress.percent === 100 ? "success" : "primary"} />
                {/* A Nana aponta para a próxima tarefa; clicar abre a tarefa na lista. */}
                <NextStep
                  task={nextTasks(state.planner, state.profile, 1)[0]}
                  celebrate={celebrate}
                  className="mt-5 border-t border-border pt-4"
                  onSelect={(task) => {
                    setStatus("all");
                    setOpenId(task.id);
                    setTimeout(() => document.getElementById(`task-${task.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
                  }}
                />
              </>
            ) : (
              <Skeleton className="h-14 w-full" />
            )}
          </Section>

          <div className="mt-4 flex flex-wrap items-end gap-3" role="group" aria-label={t.common.filters}>
            <div role="radiogroup" aria-label={p.status} className="inline-flex rounded-xl border border-border bg-surface p-1">
              {(["all", "pending", "done"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={status === s}
                  onClick={() => setStatus(s)}
                  className={cn("rounded-lg px-3 py-1.5 text-sm font-medium", status === s ? "bg-primary text-primary-fg" : "text-muted hover:text-fg")}
                >
                  {s === "all" ? p.statusAll : s === "pending" ? p.statusPending : p.statusDone}
                </button>
              ))}
            </div>
            <div className="w-40">
              <label htmlFor="f-priority" className="mb-1 block text-xs font-medium text-muted">{p.priority}</label>
              <Select id="f-priority" value={priority} onChange={(e) => setPriority(e.target.value as Priority | "all")} className="h-10">
                <option value="all">{t.common.all}</option>
                {priorities.map((x) => <option key={x} value={x}>{t.labels.priority[x]}</option>)}
              </Select>
            </div>
            <div className="w-48">
              <label htmlFor="f-category" className="mb-1 block text-xs font-medium text-muted">{p.category}</label>
              <Select id="f-category" value={category} onChange={(e) => setCategory(e.target.value as TaskCategory | "all")} className="h-10">
                <option value="all">{t.common.all}</option>
                {categories.map((x) => <option key={x} value={x}>{t.labels.taskCategory[x]}</option>)}
              </Select>
            </div>
          </div>

          <div className="mt-4">
            {!hydrated ? (
              <div className="space-y-2">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
            ) : filtered.length === 0 ? (
              <EmptyState title={p.emptyFiltered} text={p.emptyFilteredText} />
            ) : (
              <ul className="border-t border-border">
                <AnimatePresence initial={false}>
                  {filtered.map((task) => (
                    <TaskItem key={task.id} task={task} open={openId === task.id} onToggleOpen={() => setOpenId(openId === task.id ? null : task.id)} />
                  ))}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Section as="section" aria-labelledby="add-title" className="p-5">
            <h2 id="add-title" className="font-semibold">{p.addTitle}</h2>
            <form onSubmit={submitNew} className="mt-3 space-y-3" noValidate>
              <Field label={p.addLabel} error={addError}>
                {(f) => <Input {...f} value={newTitle} onChange={(e) => { setNewTitle(e.target.value); setAddError(null); }} placeholder={p.addPlaceholder} maxLength={80} />}
              </Field>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                <Field label={p.category}>
                  {(f) => (
                    <Select {...f} value={newCategory} onChange={(e) => setNewCategory(e.target.value as TaskCategory)}>
                      {categories.map((x) => <option key={x} value={x}>{t.labels.taskCategory[x]}</option>)}
                    </Select>
                  )}
                </Field>
                <Field label={p.priority}>
                  {(f) => (
                    <Select {...f} value={newPriority} onChange={(e) => setNewPriority(e.target.value as Priority)}>
                      {priorities.map((x) => <option key={x} value={x}>{t.labels.priority[x]}</option>)}
                    </Select>
                  )}
                </Field>
              </div>
              <Button type="submit" className="w-full"><Plus className="h-4 w-4" aria-hidden />{p.addButton}</Button>
            </form>
          </Section>
          <Notice tone="safety" title={t.common.tip}>{p.tip}</Notice>
          {hydrated && <p className="px-1 text-sm text-muted">{fmt(p.remaining, { n: progress.total - progress.done })}</p>}
        </aside>
      </div>

      <ConfirmDialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title={p.resetConfirmTitle}
        text={p.resetConfirm}
        confirmLabel={p.reset}
        danger
        onConfirm={() => { resetPlanner(); toast(p.resetToast, "info"); }}
      />
    </div>
  );
}

function TaskItem({ task, open, onToggleOpen }: { task: PlannerTask; open: boolean; onToggleOpen: () => void }) {
  const { t, l, fmt } = useI18n();
  const { toggleTask, updateTask, removeTask } = useStore();
  // Excluir pede confirmação: a tarefa leva junto as anotações da pessoa.
  const [confirmDelete, setConfirmDelete] = useState(false);
  const toast = useToast();
  const p = t.planner;
  const tpl = getTemplate(task.templateId);
  const title = taskTitle(task, l);
  const [notes, setNotes] = useState(task.notes);
  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(title);
  const [savedHint, setSavedHint] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panelId = `panel-${task.id}`;

  useEffect(() => setNotes(task.notes), [task.notes]);

  const onNotes = (value: string) => {
    setNotes(value);
    setSavedHint(false);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { updateTask(task.id, { notes: value }); setSavedHint(true); }, 600);
  };

  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -16, transition: { duration: 0.15 } }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      id={`task-${task.id}`}
      className="scroll-mt-24 border-b border-border"
    >
      <div className="flex items-center gap-3 py-3 sm:py-4">
        <button
          type="button"
          role="checkbox"
          aria-checked={task.done}
          aria-label={fmt(p.markDone, { task: title })}
          onClick={() => toggleTask(task.id)}
          className={cn("relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 before:absolute before:-inset-2 before:content-[''] transition-colors duration-200 active:scale-90", task.done ? "border-success bg-success text-white dark:text-bg" : "border-border hover:border-primary")}
        >
          <AnimatePresence>
            {task.done && (
              <motion.span initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: "spring", stiffness: 600, damping: 20 }}>
                <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
        <div className="min-w-0 flex-1">
          <p className={cn("text-sm font-medium sm:text-[15px]", task.done && "text-muted line-through")}>{title}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
            <span>{t.labels.priority[task.priority]}</span>
            <span>{t.labels.taskCategory[task.category]}</span>
            {task.custom && <span>{p.customBadge}</span>}
            {task.notes && <span>{p.notes}</span>}
            {tpl?.sensitive && <Badge tone="warning"><Scale className="h-3 w-3" aria-hidden />{t.common.important}</Badge>}
          </p>
        </div>
        <button type="button" onClick={onToggleOpen} aria-expanded={open} aria-controls={panelId} className="inline-flex h-9 items-center gap-1 rounded-lg px-2 text-sm text-muted hover:bg-surface-2 hover:text-fg">
          <span className="hidden sm:inline">{open ? p.hideDetails : p.showDetails}</span>
          <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
          <span className="sr-only sm:hidden">{open ? p.hideDetails : p.showDetails}</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="panel"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
        <div id={panelId} className="space-y-4 pb-5 pl-10">
          {tpl && (
            <div>
              <p className="text-sm font-semibold">{p.whyMatters}</p>
              <p className="mt-1 text-sm leading-relaxed">{l(tpl.description)}</p>
              {tpl.sensitive && <Notice tone="warning" className="mt-3">{p.disclaimer}</Notice>}
            </div>
          )}

          {task.custom && (
            editing ? (
              <form
                className="flex gap-2"
                onSubmit={(e) => { e.preventDefault(); if (draftTitle.trim().length >= 3) { updateTask(task.id, { title: draftTitle.trim() }); setEditing(false); } }}
              >
                <label htmlFor={`title-${task.id}`} className="sr-only">{p.editTitle}</label>
                <Input id={`title-${task.id}`} value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} autoFocus maxLength={80} />
                <Button type="submit" size="md">{t.common.save}</Button>
              </form>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setEditing(true)}><Pencil className="h-4 w-4" aria-hidden />{p.editTitle}</Button>
            )
          )}

          <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
            <Field label={p.notes} hint={savedHint ? p.notesSaved : undefined}>
              {(f) => <Textarea {...f} value={notes} onChange={(e) => onNotes(e.target.value)} placeholder={p.notesPlaceholder} maxLength={2000} />}
            </Field>
            <div className="space-y-3">
              <Field label={p.priority}>
                {(f) => (
                  <Select {...f} value={task.priority} onChange={(e) => updateTask(task.id, { priority: e.target.value as Priority })}>
                    {priorities.map((x) => <option key={x} value={x}>{t.labels.priority[x]}</option>)}
                  </Select>
                )}
              </Field>
              <Button variant="ghost" size="sm" className="w-full text-danger hover:bg-danger-soft" onClick={() => setConfirmDelete(true)}>
                <Trash2 className="h-4 w-4" aria-hidden />{p.deleteTask}
              </Button>
            </div>
          </div>
        </div>
        </motion.div>
      )}
      </AnimatePresence>
      <ConfirmDialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        title={p.deleteConfirmTitle}
        text={p.deleteConfirm}
        confirmLabel={p.deleteTask}
        danger
        onConfirm={() => { removeTask(task.id); toast(p.deleteToast, "info"); }}
      />
    </motion.li>
  );
}
