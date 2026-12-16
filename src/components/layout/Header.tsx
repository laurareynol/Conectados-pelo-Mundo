"use client";

import { Menu, MessagesSquare, Search } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { useSession } from "@/store/AppStore";
import { LinkButton } from "../ui/Button";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { isActive, navItems, publicNav, safetyItem } from "./nav";
import { SearchDialog } from "./SearchDialog";
import { UserMenu } from "./UserMenu";

export function Header() {
  const { t } = useI18n();
  const { signedIn } = useSession();
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearchOpen(true); }
    };
    // A borda e a sombra só aparecem depois que a página rola.
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("scroll", onScroll); };
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  // Dois momentos: visitante vê a apresentação do produto; quem entrou vê o app.
  const items = signedIn ? [...navItems(t), safetyItem(t)] : publicNav(t);

  return (
    <header className={cn("sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-200", scrolled ? "border-b border-border bg-bg/95 shadow-card" : "border-b border-transparent bg-bg")}>
      {/* Três colunas: marca, navegação no centro e a entrada (ou o avatar) à direita.
          Busca tem botão próprio (e atalho Ctrl K), no rodapé e no menu do celular; idioma e tema, no rodapé e nos menus. */}
      <div className={cn("container flex items-center gap-4 transition-[height] duration-200 lg:grid lg:grid-cols-[1fr_auto_1fr]", scrolled ? "h-14" : "h-16")}>
        <div className="justify-self-start"><Logo label={`${t.common.appName}, ${t.nav.home}`} href={signedIn ? "/painel" : "/"} /></div>

        {/* Navegação: a pílula desliza até a aba ativa */}
        <nav aria-label={t.nav.mainNav} className="hidden lg:flex">
          <ul className="flex items-center gap-0.5 rounded-full bg-surface-2/70 p-1">
            {items.map((item) => {
              const active = !item.href.startsWith("/#") && isActive(pathname, item.href, item.match);
              return (
                <li key={item.href} className="relative">
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-surface shadow-card"
                      transition={{ type: "spring", stiffness: 480, damping: 38 }}
                    />
                  )}
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150",
                      active ? "text-primary" : "text-fg/70 hover:text-fg",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 justify-self-end lg:ml-0">
          {/* Avaliação heurística (flexibilidade e eficiência): a busca precisa estar à vista, não só no atalho. */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t.nav.search}
            title={`${t.nav.search} (Ctrl K)`}
            className="hidden h-10 w-10 items-center justify-center rounded-full text-fg/70 transition-colors hover:bg-surface-2 hover:text-fg lg:inline-flex"
          >
            <Search className="h-5 w-5" aria-hidden />
          </button>
          {signedIn ? (
            <>
              <Link
                href="/conversas"
                aria-label={t.nav.messages}
                title={t.nav.messages}
                aria-current={isActive(pathname, "/conversas") ? "page" : undefined}
                className={cn("inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium transition-colors hover:bg-surface-2", isActive(pathname, "/conversas") ? "text-primary" : "text-fg/70 hover:text-fg")}
              >
                <MessagesSquare className="h-5 w-5" aria-hidden /><span className="hidden xl:inline">{t.nav.messages}</span>
              </Link>
              <div className="hidden sm:block"><UserMenu /></div>
            </>
          ) : (
            <div className="flex items-center gap-1">
              <LinkButton href="/entrar" variant="ghost" size="sm" className="hidden sm:inline-flex">{t.auth.signIn}</LinkButton>
              <LinkButton href="/onboarding" variant="accent" size="sm">{t.auth.signUp}</LinkButton>
            </div>
          )}
          <button type="button" onClick={() => setMenuOpen(true)} className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-surface-2 lg:hidden" aria-label={t.nav.menu} aria-expanded={menuOpen}>
            <Menu className="h-6 w-6" aria-hidden />
          </button>
        </div>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
