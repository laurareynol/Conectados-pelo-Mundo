"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

const KEY = "cpm:utm";

function read(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

/**
 * Propaga os parâmetros utm_* durante a visita:
 * - UTMs presentes na URL substituem as guardadas no sessionStorage;
 * - ao navegar internamente, as UTMs guardadas voltam para a URL, sem sobrescrever
 *   parâmetros que o link já tenha;
 * - links externos (outros sites) não são alterados, nem o canonical.
 */
function Keeper() {
  const pathname = usePathname();
  const params = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const fromUrl: Record<string, string> = {};
    params.forEach((v, k) => { if (k.startsWith("utm_")) fromUrl[k] = v; });

    if (Object.keys(fromUrl).length) {
      try { sessionStorage.setItem(KEY, JSON.stringify(fromUrl)); } catch { /* armazenamento indisponível */ }
      return;
    }

    const stored = read();
    if (!Object.keys(stored).length) return;
    const next = new URLSearchParams(params.toString());
    let changed = false;
    for (const [k, v] of Object.entries(stored)) {
      if (!next.has(k)) { next.set(k, v); changed = true; }
    }
    if (changed) router.replace(`${pathname}?${next.toString()}${window.location.hash}`, { scroll: false });
  }, [pathname, params, router]);

  return null;
}

export function UtmKeeper() {
  return <Suspense fallback={null}><Keeper /></Suspense>;
}
