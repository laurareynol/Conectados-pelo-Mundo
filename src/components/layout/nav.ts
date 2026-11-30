import { Briefcase, Home, LayoutDashboard, ListChecks, MessagesSquare, ShieldCheck, Users, Bookmark, UserRound } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Navegação conforme o mapa do site: painel + quatro pilares
 * (Planejar, Trabalho, Moradia, Comunidade). Conversas fazem parte do pilar Comunidade.
 */
export const navItems = (t: Dictionary) => [
  { href: "/painel", label: t.nav.dashboard, icon: LayoutDashboard, match: [] as string[] },
  { href: "/planejador", label: t.nav.planner, icon: ListChecks, match: [] as string[] },
  { href: "/trabalho", label: t.nav.work, icon: Briefcase, match: [] as string[] },
  { href: "/moradia", label: t.nav.housing, icon: Home, match: [] as string[] },
  { href: "/comunidade", label: t.nav.community, icon: Users, match: ["/conversas", "/pessoas"] },
];

/** Segurança: eixo transversal, acessível a partir de todos os pilares. */
export const safetyItem = (t: Dictionary) => ({ href: "/seguranca", label: t.nav.safety, icon: ShieldCheck, match: [] as string[] });

/** Páginas de apoio. */
export const secondaryNav = (t: Dictionary) => [
  { href: "/conversas", label: t.nav.messages, icon: MessagesSquare },
  { href: "/salvos", label: t.nav.saved, icon: Bookmark },
  { href: "/perfil", label: t.nav.profile, icon: UserRound },
];

export const isActive = (pathname: string, href: string, match: string[] = []) =>
  [href, ...match].some((h) => pathname === h || pathname.startsWith(`${h}/`));

/**
 * Navegação de quem ainda não entrou: apresenta o produto e leva às partes abertas
 * (planejador local, vagas, destinos, comunidade e segurança).
 */
export const publicNav = (t: Dictionary) => [
  { href: "/#como-funciona", label: t.auth.howItWorks, match: [] as string[] },
  { href: "/planejador", label: t.nav.planner, match: [] as string[] },
  { href: "/trabalho", label: t.nav.work, match: [] as string[] },
  { href: "/moradia", label: t.nav.housing, match: [] as string[] },
  { href: "/comunidade", label: t.nav.community, match: ["/pessoas"] },
  { href: "/seguranca", label: t.nav.safety, match: [] as string[] },
];
