"use client";

import {
  ArrowRight,
  FileCheck2,
  Home,
  ListChecks,
  Scale,
  ShieldCheck,
  Users,
  Wallet,
  Wifi,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Nana } from "@/components/brand/Nana";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { LinkButton } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { testimonials } from "@/data/content";
import { photos, unsplash, userAvatar } from "@/data/photos";
import { useI18n } from "@/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { useSession } from "@/store/AppStore";

/** Depoimentos fictícios → foto do perfil fictício correspondente. */
const testimonialAvatar: Record<string, string> = {
  t1: "julia",
  t2: "diego",
  t3: "rafael",
};

export default function HomePage() {
  const { t, l } = useI18n();
  const { signedIn } = useSession();
  const router = useRouter();
  const h = t.home;
  const startHref = signedIn ? "/painel" : "/onboarding";

  // A página inicial apresenta o produto; quem já entrou vai direto para o painel.
  useEffect(() => {
    if (signedIn) router.replace("/painel");
  }, [signedIn, router]);

  const dimensions = [
    { icon: ListChecks, ...h.dimensions.planning },
    { icon: Wallet, ...h.dimensions.work },
    { icon: Scale, ...h.dimensions.contract },
    { icon: Home, ...h.dimensions.housing },
    { icon: Wifi, ...h.dimensions.connectivity },
    { icon: FileCheck2, ...h.dimensions.documents },
    { icon: Users, ...h.dimensions.community },
    { icon: ShieldCheck, ...h.dimensions.safety },
  ];
  const pillars = [
    { href: "/planejador", photo: photos.home.planning, ...h.pillars.planning },
    { href: "/trabalho", photo: photos.housing.coworking, ...h.pillars.work },
    {
      href: "/moradia",
      photo: photos.destinations.florianopolis,
      ...h.pillars.housing,
    },
    {
      href: "/comunidade",
      photo: photos.housing.community,
      ...h.pillars.community,
    },
  ];
  const reality = [
    h.realityPoints.costs,
    h.realityPoints.mobility,
    h.realityPoints.visa,
    h.realityPoints.health,
    h.realityPoints.stability,
    h.realityPoints.work,
  ];

  return (
    <>
      {/* HERO: texto à esquerda, foto real com o planejador interativo por cima */}
      <section className="overflow-hidden">
        <div className="container grid items-center gap-12 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-24">
          <Reveal stagger={0.08}>
            <RevealItem as="div">
              <h1 className="text-hero tracking-[-0.025em]">{h.title}</h1>
            </RevealItem>
            <RevealItem as="div">
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                {h.subtitle}
              </p>
            </RevealItem>
            <RevealItem
              as="div"
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <LinkButton
                href={startHref}
                size="lg"
                variant="accent"
                className="group"
              >
                {h.ctaPrimary}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden
                />
              </LinkButton>
              <LinkButton href="/trabalho" size="lg" variant="outline">
                {h.ctaSecondary}
              </LinkButton>
            </RevealItem>
            <RevealItem as="div">
              <p className="mt-6 max-w-md text-sm text-muted">{h.principles}</p>
            </RevealItem>
          </Reveal>

          <HeroVisual />
        </div>
      </section>

      {/* O QUE É */}
      <section className="border-t border-border" aria-labelledby="what-title">
        <div className="container grid gap-12 py-20 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <h2 id="what-title" className="text-title-2 sm:text-title-1">
              {h.whatTitle}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {h.whatText1}
            </p>
            <p className="mt-4 leading-relaxed text-muted">{h.whatText2}</p>
            <p className="mt-6 text-sm font-medium">{h.dimensionsNote}</p>
          </Reveal>
          <Reveal
            as="div"
            stagger={0.05}
            className="grid gap-x-10 sm:grid-cols-2"
          >
            {dimensions.map(({ icon: Icon, title, text }) => (
              <RevealItem
                key={title}
                className="group border-t border-border py-5"
              >
                <p className="flex items-center gap-2 font-display font-bold">
                  <Icon
                    className="h-4 w-4 text-primary transition-transform duration-200 group-hover:scale-125"
                    aria-hidden
                  />
                  {title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {text}
                </p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* PILARES: duas linhas alternando larga e estreita; Planejar abre por ser o ponto de partida */}
      <section className="bg-surface-2/70" aria-labelledby="pillars-title">
        <div className="container py-20">
          <Reveal className="max-w-2xl">
            <h2 id="pillars-title" className="text-title-2 sm:text-title-1">
              {h.pillarsTitle}
            </h2>
            <p className="mt-3 text-muted">{h.pillarsText}</p>
          </Reveal>
          {[pillars.slice(0, 2), pillars.slice(2, 4)].map((row, r) => (
            <Reveal
              key={r}
              stagger={0.08}
              className={cn(
                "mt-5 grid gap-5 md:grid-cols-2",
                r === 0
                  ? "mt-10 lg:grid-cols-[1.5fr_1fr]"
                  : "lg:grid-cols-[1fr_1.5fr]",
              )}
            >
              {row.map(({ href, title, text, cta, photo }) => (
                <RevealItem key={href} className="flex [&>*]:w-full">
                  <Link
                    href={href}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift"
                  >
                    <Photo
                      src={unsplash(photo?.src ?? "", 1000)}
                      alt={photo?.alt ?? ""}
                      zoom
                      className="h-52 w-full sm:h-60"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold">{title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {text}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                        {cta}
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden
                        />
                      </span>
                    </div>
                  </Link>
                </RevealItem>
              ))}
            </Reveal>
          ))}
        </div>
      </section>

      {/* REALIDADE: areia sobre petróleo, como no manual */}
      <section
        className="bg-[#163A3D] text-[#FAF6F1] dark:bg-surface"
        aria-labelledby="reality-title"
      >
        <div className="container grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <Nana pose="alerta" tone="sand" className="mb-6 h-28 w-28" />
            <h2
              id="reality-title"
              className="text-title-2 text-[#FAF6F1] sm:text-title-1"
            >
              {h.realityTitle}
            </h2>
            <p className="mt-5 leading-relaxed text-[#FAF6F1]/80">
              {h.realityText}
            </p>
            <LinkButton
              href="/seguranca"
              variant="inverseOutline"
              className="mt-7"
            >
              {h.realityCta}
            </LinkButton>
            <p className="mt-8 text-xs leading-relaxed text-[#FAF6F1]/65">
              {h.realitySource}
            </p>
          </Reveal>
          <Reveal
            as="div"
            stagger={0.06}
            className="grid gap-x-10 sm:grid-cols-2"
          >
            {reality.map(({ title, text }) => (
              <RevealItem
                key={title}
                className="border-t border-[#FAF6F1]/20 py-5"
              >
                <p className="font-display font-bold">{title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#FAF6F1]/80">
                  {text}
                </p>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </section>

      {/* COMO FUNCIONA: sequência real, por isso numerada */}
      <section
        id="como-funciona"
        className="container scroll-mt-20 py-20"
        aria-labelledby="steps-title"
      >
        <Reveal>
          <h2 id="steps-title" className="text-title-2 sm:text-title-1">
            {h.stepsTitle}
          </h2>
        </Reveal>
        <div className="mt-10 grid items-end gap-10 md:grid-cols-[auto_1fr]">
          {/* Nana numa coluna própria, apontando para os três passos */}
          <Nana
            pose="apontando"
            className="hidden h-36 w-36 md:block lg:h-44 lg:w-44"
          />
          <Reveal as="ol" stagger={0.12} className="grid gap-10 md:grid-cols-3">
            {[h.steps.one, h.steps.two, h.steps.three].map((step, i) => (
              <RevealItem as="li" key={step.title} className="relative">
                <div className="border-b border-border pb-3">
                  <span
                    className="font-display text-6xl font-extrabold leading-none text-primary/15"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold">
                  <span className="sr-only">{i + 1}. </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </RevealItem>
            ))}
          </Reveal>
        </div>

        {/* Título em cima; foto e lista lado a lado, com a lista ocupando a altura exata da foto */}
        <Reveal className="mt-24">
          <h2 className="text-title-2 sm:text-title-1">{h.audienceTitle}</h2>
          <div className="mt-8 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <Photo
              src={unsplash(photos.home.travel.src, 900)}
              alt={photos.home.travel.alt}
              className="hidden h-full min-h-[320px] rounded-2xl lg:block"
              sizes="35vw"
            />
            <dl className="grid grid-rows-3 divide-y divide-border border-y border-border">
              {[h.audience.remote, h.audience.onsite, h.audience.nomad].map(
                ({ title, text }) => (
                  <div
                    key={title}
                    className="flex flex-col justify-center py-5"
                  >
                    <dt className="font-display text-lg font-bold">{title}</dt>
                    <dd className="mt-1.5 leading-relaxed text-muted">
                      {text}
                    </dd>
                  </div>
                ),
              )}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* HISTÓRIAS */}
      <section
        className="border-y border-border bg-surface"
        aria-labelledby="stories-title"
      >
        <div className="container py-20">
          <Reveal>
            <h2 id="stories-title" className="text-title-2 sm:text-title-1">
              {h.storiesTitle}
            </h2>
            <p className="mt-2 text-sm text-muted">{h.storiesNote}</p>
          </Reveal>
          <Reveal
            stagger={0.1}
            className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3"
          >
            {testimonials.map((item) => {
              return (
                <RevealItem key={item.id}>
                  <figure className="flex h-full flex-col">
                    <blockquote className="flex-1 text-lg leading-relaxed">
                      “{l(item.text)}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3">
                      <Avatar
                        name={item.name}
                        color={item.color}
                        src={userAvatar(testimonialAvatar[item.id])}
                        size="lg"
                      />
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-muted">{l(item.role)}</p>
                      </div>
                    </figcaption>
                  </figure>
                </RevealItem>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="container py-20">
        <Reveal className="flex flex-col items-start gap-6 rounded-2xl bg-[#0E5E63] px-8 py-10 text-[#FAF6F1] sm:px-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-2xl items-center gap-6">
            <Nana
              pose="comemorando"
              tone="sand"
              className="hidden h-28 w-28 shrink-0 sm:block"
            />
            <div>
              <h2 className="text-title-2 text-[#FAF6F1] sm:text-title-1">
                {h.finalTitle}
              </h2>
              <p className="mt-2 text-[#FAF6F1]/80">{h.finalText}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton href={startHref} size="lg" variant="inverse">
              {h.finalPrimary}
            </LinkButton>
            <LinkButton href="/comunidade" size="lg" variant="inverseOutline">
              {h.finalSecondary}
            </LinkButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}

/**
 * Foto real + prévia do planejador. Para quem ainda não entrou, o card mostra
 * como o plano começa (sem progresso inventado) e leva ao planejador, que é aberto.
 */
function HeroVisual() {
  const { t } = useI18n();
  const h = t.home;
  const reduce = useReducedMotion();
  const items = [h.previewItem1, h.previewItem2, h.previewItem3];

  return (
    <motion.figure
      className="relative mx-auto w-full max-w-lg lg:max-w-none"
      initial={reduce ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    >
      <div className="relative">
        <Photo
          src={unsplash(photos.home.hero.src, 1400)}
          alt={photos.home.hero.alt}
          priority
          position="40% center"
          className="aspect-[4/5] w-full rounded-2xl sm:aspect-[5/4] lg:aspect-[4/5]"
          sizes="(min-width: 1024px) 45vw, 100vw"
        />

        <motion.div
          className="relative mx-4 -mt-16 rounded-xl border border-border bg-surface p-5 shadow-lift sm:absolute sm:-bottom-8 sm:left-auto sm:right-6 sm:mx-0 sm:mt-0 sm:w-80"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
        >
          {/* Nana fica dentro do card: petróleo sobre fundo claro, como pede o manual. */}
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <p className="font-display font-bold">{h.previewTitle}</p>
              <p className="text-xs text-muted">{h.previewTasks}</p>
            </div>
            <Nana pose="acenando" className="-mt-2 h-14 w-14 shrink-0" />
          </div>
          <ol className="mt-3 divide-y divide-border border-t border-border">
            {items.map((label, i) => (
              <li
                key={label}
                className="flex min-h-[44px] items-center gap-3 py-2 text-sm"
              >
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-soft font-display text-xs font-bold text-primary"
                  aria-hidden
                >
                  {i + 1}
                </span>
                {label}
              </li>
            ))}
          </ol>
          <Link
            href="/planejador"
            className="group mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-primary"
          >
            {h.previewCta}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </motion.div>
      </div>
      <figcaption className="mt-4 sm:mt-12 text-xs text-muted sm:text-right">
        {h.previewCaption}
      </figcaption>
    </motion.figure>
  );
}
