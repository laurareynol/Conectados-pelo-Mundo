"use client";

import Link from "next/link";
import { Nana } from "@/components/brand/Nana";
import { LinkButton } from "@/components/ui/Button";
import { Skeleton } from "@/components/ui/States";
import { useI18n } from "@/i18n/I18nProvider";
import { useSession } from "@/store/AppStore";
import { publicNav } from "./nav";

/**
 * Áreas da conta (painel, perfil, salvos, conversas). Sem sessão, mostra o convite
 * para entrar ou criar conta e aponta as partes abertas do produto.
 */
export function AuthGate({ children }: { children: React.ReactNode }) {
  const { t } = useI18n();
  const { hydrated, signedIn, hasProfile } = useSession();
  const a = t.auth;

  if (!hydrated) return <div className="container py-12"><Skeleton className="h-64" /></div>;
  if (signedIn) return <>{children}</>;

  return (
    <div className="container flex max-w-2xl flex-col items-center py-16 text-center">
      <Nana pose="acenando" className="h-36 w-36" />
      <h1 className="mt-6 text-title-2">{a.gateTitle}</h1>
      <p className="mt-3 text-muted">{a.gateText}</p>
      <div className="mt-8 flex flex-col gap-2 sm:flex-row">
        <LinkButton href={hasProfile ? "/entrar" : "/onboarding"} size="lg" variant="accent">{hasProfile ? a.signIn : a.signUp}</LinkButton>
        <LinkButton href={hasProfile ? "/onboarding" : "/entrar"} size="lg" variant="outline">{hasProfile ? a.signUp : a.signIn}</LinkButton>
      </div>
      <p className="mt-10 text-sm font-semibold">{a.explore}</p>
      <ul className="mt-2 flex flex-wrap justify-center gap-x-5">
        {publicNav(t).filter((x) => !x.href.startsWith("/#")).map((x) => (
          <li key={x.href}><Link href={x.href} className="inline-flex min-h-[44px] items-center text-sm text-primary underline-offset-4 hover:underline">{x.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
