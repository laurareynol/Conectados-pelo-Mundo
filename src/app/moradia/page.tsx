"use client";

import { BedDouble, Building, Coins, Handshake, Home, Laptop, ShieldCheck, Users, Wifi } from "lucide-react";
import { useMemo, useState } from "react";
import { DestinationCard } from "@/components/features/DestinationCard";
import { FilterSelect } from "@/components/features/FilterSelect";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Field";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal, RevealItem } from "@/components/motion/Reveal";
import { Photo } from "@/components/ui/Photo";
import { photos, unsplash } from "@/data/photos";
import { PillarNav } from "@/components/layout/PillarNav";
import { CardSkeletonGrid, EmptyState, ErrorState } from "@/components/ui/States";
import { housingTopics, type HousingTopic } from "@/data/content";
import type { HousingType, Region } from "@/data/types";
import { useI18n } from "@/i18n/I18nProvider";
import { useAsync } from "@/lib/useAsync";
import { api } from "@/services";

const topicIcons: Record<HousingTopic["icon"], typeof Home> = {
  coliving: Users, coworking: Laptop, longStay: BedDouble, workExchange: Handshake, temporary: Building,
  internet: Wifi, safety: ShieldCheck, cost: Coins, community: Home,
};
const regions: Region[] = ["brazil", "latam", "europe", "asia"];
const housingTypes: HousingType[] = ["coliving", "longStay", "workExchange", "temporary", "apartment"];
const costSteps = [4000, 5000, 6000, 8000, 10000];
const connSteps = [70, 80, 85];

export default function HousingPage() {
  const { t, l, fmt, formatMoney } = useI18n();
  const hs = t.housing;
  const state = useAsync(() => api.destinations.list(), []);
  const [region, setRegion] = useState<Region | "">("");
  const [maxCost, setMaxCost] = useState<string>("");
  const [minConn, setMinConn] = useState<string>("");
  const [type, setType] = useState<HousingType | "">("");
  const [sort, setSort] = useState<"cost" | "connectivity" | "name">("cost");

  const results = useMemo(() => {
    if (state.status !== "success") return [];
    return state.data
      .filter((d) =>
        (!region || d.region === region) &&
        (!maxCost || d.monthlyCost.min <= Number(maxCost)) &&
        (!minConn || d.connectivity >= Number(minConn)) &&
        (!type || d.housing.includes(type)),
      )
      .sort((a, b) =>
        sort === "cost" ? a.monthlyCost.min - b.monthlyCost.min : sort === "connectivity" ? b.connectivity - a.connectivity : l(a.city).localeCompare(l(b.city)),
      );
  }, [state, region, maxCost, minConn, type, sort, l]);

  const clear = () => { setRegion(""); setMaxCost(""); setMinConn(""); setType(""); };
  const active = [region, maxCost, minConn, type].filter(Boolean).length;

  return (
    <div className="container pb-10">
      <PillarNav pillar="housing" />
      <PageHeader title={hs.title} subtitle={hs.subtitle} />

      <section aria-labelledby="topics-title">
        <h2 id="topics-title" className="text-title-2">{hs.topicsTitle}</h2>
        <Reveal as="ul" stagger={0.05} className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {housingTopics.map((topic) => {
            const Icon = topicIcons[topic.icon];
            const photo = photos.housing[topic.id];
            return (
              <RevealItem as="li" key={topic.id} className="group">
                <Photo src={photo ? unsplash(photo.src, 700) : undefined} alt={photo?.alt ?? ""} zoom className="aspect-[16/9] w-full rounded-xl" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
                <div className="pt-3">
                  <h3 className="flex items-center gap-2 font-bold"><Icon className="h-4 w-4 text-primary" aria-hidden />{l(topic.title)}</h3>
                  <p className="mt-2 text-sm text-muted">{l(topic.text)}</p>
                  <p className="mt-2 text-xs text-muted"><span className="font-semibold">{t.common.tip}:</span> {l(topic.check)}</p>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>
      </section>

      <section aria-labelledby="dest-title" className="mt-12">
        <h2 id="dest-title" className="text-title-2">{hs.destinationsTitle}</h2>
        <p className="text-sm text-muted">{hs.destinationsText}</p>
        <Notice tone="demo" title={t.common.demoData} className="mt-4">{hs.demoNotice}</Notice>

        <form role="search" aria-label={t.common.filters} onSubmit={(e) => e.preventDefault()} className="mt-6 grid grid-cols-2 gap-3 border-y border-border py-4 lg:grid-cols-5">
          <FilterSelect id="h-region" label={hs.filters.region} value={region} onChange={setRegion} options={regions.map((r) => ({ value: r, label: t.labels.region[r] }))} />
          <FilterSelect id="h-cost" label={hs.filters.maxCost} value={maxCost} onChange={setMaxCost} anyLabel={hs.filters.noLimit} options={costSteps.map((c) => ({ value: String(c), label: formatMoney(c, "BRL") }))} />
          <FilterSelect id="h-conn" label={hs.filters.minConnectivity} value={minConn} onChange={setMinConn} options={connSteps.map((c) => ({ value: String(c), label: `${c}+` }))} />
          <FilterSelect id="h-type" label={hs.filters.housingType} value={type} onChange={setType} options={housingTypes.map((h) => ({ value: h, label: t.labels.housingType[h] }))} />
          <div>
            <label htmlFor="h-sort" className="mb-1 block text-xs font-medium text-muted">{t.common.sortBy}</label>
            <Select id="h-sort" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="h-10">
              <option value="cost">{hs.sortCost}</option>
              <option value="connectivity">{hs.sortConnectivity}</option>
              <option value="name">{hs.sortName}</option>
            </Select>
          </div>
        </form>

        <div className="mb-4 mt-4 flex items-center justify-between">
          <p className="text-sm text-muted" aria-live="polite">{state.status === "success" ? fmt(hs.count, { n: results.length }) : t.common.loading}</p>
          {active > 0 && <Button variant="ghost" size="sm" onClick={clear}>{t.common.clearFilters}</Button>}
        </div>

        {state.status === "loading" && <CardSkeletonGrid count={6} />}
        {state.status === "error" && <ErrorState onRetry={state.retry} />}
        {state.status === "success" && (results.length === 0 ? (
          <EmptyState title={hs.emptyTitle} text={hs.emptyText} action={<Button variant="outline" onClick={clear}>{t.common.clearFilters}</Button>} />
        ) : (
          <div className="space-y-8">
            {[
              { key: "national", list: results.filter((d) => d.region === "brazil"), title: hs.nationalTitle, text: hs.nationalText },
              { key: "abroad", list: results.filter((d) => d.region !== "brazil"), title: hs.abroadTitle, text: hs.abroadText },
            ].filter((g) => g.list.length > 0).map((g) => (
              <section key={g.key} aria-labelledby={`dest-${g.key}`}>
                <h3 id={`dest-${g.key}`} className="text-xl font-bold">{g.title}</h3>
                <p className="mb-3 text-sm text-muted">{g.text}</p>
                <Reveal key={`${g.key}-${g.list.length}-${sort}`} stagger={0.06} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {g.list.map((d) => <RevealItem key={d.id} className="flex [&>*]:w-full"><DestinationCard destination={d} /></RevealItem>)}
                </Reveal>
              </section>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
