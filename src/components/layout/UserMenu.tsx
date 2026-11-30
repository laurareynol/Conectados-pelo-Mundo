"use client";

import { Bookmark, LogOut, MessagesSquare, UserRound } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { useStore } from "@/store/AppStore";
import { Avatar } from "../ui/Avatar";
import { PreferencesInline } from "./PreferencesMenu";

/** Menu do avatar (quem entrou): perfil, salvos, conversas e sair. */
export function UserMenu() {
  const { t } = useI18n();
  const { state, signOut } = useStore();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const profile = state.profile;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("pointerdown", onDown); window.removeEventListener("keydown", onKey); };
  }, [open]);

  const links = [
    { href: "/perfil", label: t.nav.profile, icon: UserRound },
    { href: "/salvos", label: `${t.nav.saved}${state.saved.length ? ` (${state.saved.length})` : ""}`, icon: Bookmark },
    { href: "/conversas", label: t.nav.messages, icon: MessagesSquare },
  ];

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-haspopup="menu" className="ml-1 rounded-full" aria-label={t.nav.profile}>
        <Avatar name={profile?.name || t.common.you} color={profile?.avatarColor ?? "#486061"} src={profile?.avatar} size="sm" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 top-12 z-50 w-60 origin-top-right rounded-xl border border-border bg-surface p-2 shadow-lift"
          >
            {profile?.name && <p className="px-3 pb-2 pt-1 text-sm font-semibold">{profile.name}</p>}
            {links.map(({ href, label, icon: Icon }) => (
              <Link key={href} role="menuitem" href={href} onClick={() => setOpen(false)} className="flex min-h-[44px] items-center gap-3 rounded-lg px-3 text-sm hover:bg-surface-2">
                <Icon className="h-4 w-4 text-muted" aria-hidden />{label}
              </Link>
            ))}
            <PreferencesInline className="mt-1 border-t border-border px-1 pt-2" />
            <button
              type="button"
              role="menuitem"
              onClick={() => { setOpen(false); signOut(); router.push("/"); }}
              className="mt-1 flex min-h-[44px] w-full items-center gap-3 rounded-lg border-t border-border px-3 text-sm hover:bg-surface-2"
            >
              <LogOut className="h-4 w-4 text-muted" aria-hidden />{t.auth.signOut}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
