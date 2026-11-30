"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Nana } from "@/components/brand/Nana";
import { Button, LinkButton } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";
import { useI18n } from "@/i18n/I18nProvider";
import { defaultProfile } from "@/lib/profile";
import { useStore } from "@/store/AppStore";

/**
 * Entrar (demonstração). Não há servidor: se existe uma conta neste navegador,
 * a sessão é aberta; senão, a pessoa cria a conta ou usa um perfil de demonstração.
 * A senha só é validada no formulário e nunca é guardada.
 */
export default function SignInPage() {
  const { t, locale } = useI18n();
  const { state, signIn, completeOnboarding } = useStore();
  const router = useRouter();
  const a = t.auth;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [noAccount, setNoAccount] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = {
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? undefined : a.emailError,
      password: password.length >= 6 ? undefined : a.passwordError,
    };
    setErrors(errs);
    if (errs.email || errs.password) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPassword("");
      if (state.profile) { signIn(); router.push("/painel"); } else setNoAccount(true);
    }, 350);
  };

  const enterDemo = () => {
    const name = email.split("@")[0]?.replace(/[._-]+/g, " ").trim() || a.demoName;
    completeOnboarding(defaultProfile(locale, name.charAt(0).toUpperCase() + name.slice(1)));
    router.push("/painel");
  };

  return (
    <div className="container grid max-w-5xl items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_0.8fr]">
      <div className="max-w-md">
        <h1 className="text-title-2 tracking-[-0.02em] sm:text-title-1">{a.loginTitle}</h1>
        <p className="mt-3 text-lg text-muted">{a.loginText}</p>

        <form onSubmit={submit} noValidate className="mt-8 space-y-4">
          <Field label={a.email} error={errors.email}>
            {(f) => <Input {...f} type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} />}
          </Field>
          <Field label={a.password} error={errors.password}>
            {(f) => <Input {...f} type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />}
          </Field>
          <Button type="submit" size="lg" variant="accent" loading={loading} className="w-full">{a.submit}</Button>
          <p className="text-xs leading-relaxed text-muted">{a.demoNote}</p>
        </form>

        <AnimatePresence>
          {noAccount && (
            <motion.div
              role="status"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-6 border-t border-border pt-6">
                <h2 className="font-display text-lg font-bold">{a.noAccountTitle}</h2>
                <p className="mt-1 text-sm text-muted">{a.noAccountText}</p>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <LinkButton href="/onboarding">{a.signUp}</LinkButton>
                  <Button variant="outline" onClick={enterDemo}>{a.demoProfile}</Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-8 text-sm">
          {a.newHere} <Link href="/onboarding" className="font-semibold text-primary underline-offset-4 hover:underline">{a.signUp}</Link>
        </p>
      </div>

      {/* Nana acenando: boas-vindas e cadastro, como no manual */}
      <div className="hidden justify-center lg:flex">
        <Nana pose="acenando" className="h-72 w-72" />
      </div>
    </div>
  );
}
