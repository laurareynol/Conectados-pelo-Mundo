"use client";

import { ChevronDown, Moon, Settings2, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { locales, localeMeta, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { useTheme } from "./ThemeProvider";

/** Idioma e tema numa escolha só, para o cabeçalho não ficar cheio de botões. */
export function PreferencesControls({ onPick }: { onPick?: () => void }) {
  const { locale, setLocale, t } = useI18n();
  const { theme, toggle } = useTheme();
  return (
    <div className="space-y-5">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">{t.language.label}</legend>
        <div className="grid grid-cols-3 gap-1.5">
          {locales.map((l: Locale) => (
            <button
              key={l}
              type="button"
              lang={localeMeta[l].htmlLang}
              aria-pressed={l === locale}
              onClick={() => { if (l !== locale) setLocale(l); onPick?.(); }}
              className={cn("min-h-[44px] rounded-lg border px-2 text-sm transition-colors", l === locale ? "border-primary bg-primary-soft font-semibold text-primary" : "border-border hover:bg-surface-2")}
            >
              {localeMeta[l].label}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">{t.theme.label}</legend>
        <div className="grid grid-cols-2 gap-1.5">
          {(["light", "dark"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={theme === mode}
              onClick={() => { if (theme !== mode) toggle(); }}
              className={cn("inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border text-sm transition-colors", theme === mode ? "border-primary bg-primary-soft font-semibold text-primary" : "border-border hover:bg-surface-2")}
            >
              {mode === "light" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
              {mode === "light" ? t.theme.light : t.theme.dark}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

export function PreferencesMenu() {
  const { t, locale } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("pointerdown", onDown); window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="inline-flex h-10 items-center gap-1.5 rounded-lg px-2.5 text-sm font-medium text-fg/80 transition-colors hover:bg-surface-2 hover:text-fg"
      >
        <Settings2 className="h-4 w-4" aria-hidden />
        <span className="uppercase">{locale}</span>
        <span className="sr-only">{t.nav.preferences}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-200", open && "rotate-180")} aria-hidden />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={t.nav.preferences}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 top-12 z-50 w-72 origin-top-right rounded-xl border border-border bg-surface p-4 shadow-lift"
          >
            <PreferencesControls />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
