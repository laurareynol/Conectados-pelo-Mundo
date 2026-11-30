"use client";

import { Search, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { useSession, useStore } from "@/store/AppStore";
import { LinkButton } from "../ui/Button";
import { isActive, navItems, publicNav, safetyItem, secondaryNav } from "./nav";
import { PreferencesControls } from "./PreferencesMenu";

/** Menu de tela cheia no celular: links grandes que entram em sequência. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useI18n();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  // Portal no <body>: fora do cabeçalho, o menu fica acima da barra inferior.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  const { signedIn } = useSession();
  const { signOut } = useStore();
  const main = signedIn ? [...navItems(t), safetyItem(t)] : [{ href: "/", label: t.nav.home, match: [] as string[] }, ...publicNav(t)];
  const item = {
    hidden: { opacity: 0, x: reduce ? 0 : 24 },
    show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const } },
  };

  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          className="fixed inset-0 z-[60] flex flex-col bg-bg lg:hidden"
          initial={{ opacity: 0, y: reduce ? 0 : -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduce ? 0 : -8, transition: { duration: 0.15 } }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <div className="container flex h-16 shrink-0 items-center justify-between">
            <Logo label={`${t.common.appName}, ${t.nav.home}`} />
            <button ref={closeRef} type="button" onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-surface-2" aria-label={t.common.close}>
              <X className="h-6 w-6" aria-hidden />
            </button>
          </div>

          <nav aria-label={t.nav.mainNav} className="container flex-1 overflow-y-auto pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
            {/* Busca fora do cabeçalho: no celular, ela é a primeira linha do menu */}
            <Link href="/busca" onClick={onClose} className="mb-4 flex min-h-[48px] items-center gap-3 rounded-lg border border-border bg-surface px-4 text-base text-muted">
              <Search className="h-5 w-5" aria-hidden />{t.common.search}
            </Link>
            <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.05 } } }} className="divide-y divide-border border-y border-border">
              {main.map((it) => {
                const active = it.href === "/" ? pathname === "/" : !it.href.startsWith("/#") && isActive(pathname, it.href, it.match);
                return (
                  <motion.li key={it.href} variants={item}>
                    <Link
                      href={it.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn("flex min-h-[56px] items-center justify-between font-display text-2xl font-bold", active ? "text-primary" : "text-fg")}
                    >
                      {it.label}
                      {active && <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />}
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>

            {!signedIn && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.3 } }} className="mt-6 grid grid-cols-2 gap-2">
                <LinkButton href="/entrar" variant="outline" size="lg" onClick={onClose}>{t.auth.signIn}</LinkButton>
                <LinkButton href="/onboarding" variant="accent" size="lg" onClick={onClose}>{t.auth.signUp}</LinkButton>
              </motion.div>
            )}
            {signedIn && (
            <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.3 } } }} className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
              {secondaryNav(t).map(({ href, label, icon: Icon }) => (
                <motion.li key={href} variants={item}>
                  <Link href={href} onClick={onClose} className="inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-fg/80 hover:text-fg">
                    <Icon className="h-5 w-5" aria-hidden />{label}
                  </Link>
                </motion.li>
              ))}
              <motion.li variants={item}>
                <button type="button" onClick={() => { signOut(); onClose(); }} className="inline-flex min-h-[44px] items-center text-base font-medium text-fg/80 hover:text-fg">{t.auth.signOut}</button>
              </motion.li>
            </motion.ul>
            )}

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.4 } }} className="mt-8 border-t border-border pt-6">
              <PreferencesControls />
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
