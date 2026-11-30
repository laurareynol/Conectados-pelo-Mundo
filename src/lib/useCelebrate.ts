"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Devolve um contador que muda sempre que `done` aumenta (tarefa concluída) e volta
 * a 0 depois de `ms`. Serve para a Nana trocar para a pose "comemorando" e tocar de novo.
 */
export function useCelebrate(done: number, ready: boolean, ms = 2600) {
  const [celebrate, setCelebrate] = useState(0);
  const prev = useRef<number | null>(null);

  useEffect(() => {
    if (!ready) return;
    if (prev.current !== null && done > prev.current) setCelebrate((n) => n + 1);
    prev.current = done;
  }, [ready, done]);

  useEffect(() => {
    if (!celebrate) return;
    const id = setTimeout(() => setCelebrate(0), ms);
    return () => clearTimeout(id);
  }, [celebrate, ms]);

  return celebrate;
}
