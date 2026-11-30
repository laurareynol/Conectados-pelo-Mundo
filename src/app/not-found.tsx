"use client";

import { Nana } from "@/components/brand/Nana";
import { LinkButton } from "@/components/ui/Button";
import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <div className="container flex flex-col items-center py-24 text-center">
      <Nana pose="atendimento" className="h-32 w-32" />
      <h1 className="mt-6 text-title-2">{t.states.notFoundTitle}</h1>
      <p className="mt-2 text-muted">{t.states.notFoundText}</p>
      <LinkButton href="/" className="mt-6">{t.states.goHome}</LinkButton>
    </div>
  );
}
