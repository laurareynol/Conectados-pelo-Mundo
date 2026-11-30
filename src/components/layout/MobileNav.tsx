"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { useSession } from "@/store/AppStore";
import { isActive, navItems } from "./nav";

/**
 * Barra de navegação inferior no celular. Some ao rolar para baixo (mais espaço
 * para ler) e volta ao rolar para cima ou ao chegar no fim da página.
 */
export function MobileNav() {
  const { t } = useI18n();
  const pathname = usePathname();
  const items = navItems(t);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 24;
      if (Math.abs(y - lastY.current) > 6) {
        setHidden(y > lastY.current && y > 120 && !atBottom);
        lastY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setHidden(false), [pathname]);
  const { signedIn } = useSession();
  if (!signedIn) return null;

  return (
    <nav
      aria-label={t.nav.mobileNav}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-out lg:hidden",
        hidden && "translate-y-full",
      )}
    >
      <ul className="grid grid-cols-5">
        {items.map(({ href, label, icon: Icon, match }) => {
          const active = isActive(pathname, href, match);
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? "page" : undefined} className={cn("flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors", active ? "text-primary" : "text-fg/65")}>
                <span className="relative flex h-7 w-14 items-center justify-center">
                  {active && (
                    <motion.span layoutId="mobile-nav-pill" className="absolute inset-0 rounded-full bg-primary-soft" transition={{ type: "spring", stiffness: 500, damping: 38 }} />
                  )}
                  <Icon className="relative h-5 w-5" strokeWidth={active ? 2.4 : 2} aria-hidden />
                </span>
                <span className="max-w-full truncate px-1">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
