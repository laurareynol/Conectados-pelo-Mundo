"use client";

import { Moon, Sun } from "lucide-react";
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

/**
 * Idioma e tema em uma linha só (rodapé e menu do avatar): três botões de idioma
 * e um botão que alterna o tema.
 */
export function PreferencesInline({ className }: { className?: string }) {
  const { locale, setLocale, t } = useI18n();
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? t.theme.light : t.theme.dark;
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div role="group" aria-label={t.language.label} className="flex rounded-lg border border-border p-0.5">
        {locales.map((l: Locale) => (
          <button
            key={l}
            type="button"
            lang={localeMeta[l].htmlLang}
            aria-pressed={l === locale}
            aria-label={localeMeta[l].label}
            onClick={() => { if (l !== locale) setLocale(l); }}
            className={cn("min-h-[36px] min-w-[40px] rounded-md px-2 text-xs font-semibold uppercase transition-colors", l === locale ? "bg-primary-soft text-primary" : "text-muted hover:text-fg")}
          >
            {l}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={`${t.theme.toggle}: ${next}`}
        title={next}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:text-fg"
      >
        {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden /> : <Moon className="h-4 w-4" aria-hidden />}
      </button>
    </div>
  );
}
