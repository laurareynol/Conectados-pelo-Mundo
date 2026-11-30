"use client";

import Link from "next/link";
import { Nana } from "@/components/brand/Nana";
import { useI18n } from "@/i18n/I18nProvider";
import { taskTitle } from "@/lib/planner";
import type { PlannerTask } from "@/store/types";

/**
 * Nana "apontando" fica à esquerda e aponta para a próxima tarefa pendente.
 * Quando uma tarefa acaba de ser concluída (ou não resta nenhuma), troca para "comemorando".
 */
export function NextStep({ task, celebrate, onSelect, className }: {
  task?: PlannerTask;
  celebrate: number;
  /** No planejador, abre a tarefa na própria página em vez de navegar. */
  onSelect?: (task: PlannerTask) => void;
  className?: string;
}) {
  const { t, l } = useI18n();
  const happy = !task || celebrate > 0;
  return (
    <div className={`flex items-center gap-4 ${className ?? ""}`}>
      <Nana pose={happy ? "comemorando" : "apontando"} play={celebrate} className="h-20 w-20 shrink-0" />
      <div className="min-w-0">
        {task ? (
          <>
            <p className="text-sm text-muted">{t.common.nextStep}</p>
            {onSelect ? (
              <button type="button" onClick={() => onSelect(task)} className="text-left font-display text-lg font-bold leading-snug text-primary underline-offset-4 hover:underline">
                {taskTitle(task, l)}
              </button>
            ) : (
              <Link href={`/planejador#task-${task.id}`} className="font-display text-lg font-bold leading-snug text-primary underline-offset-4 hover:underline">
                {taskTitle(task, l)}
              </Link>
            )}
          </>
        ) : (
          <p className="text-sm font-medium">{t.dashboard.nextTasksEmpty}</p>
        )}
      </div>
    </div>
  );
}
