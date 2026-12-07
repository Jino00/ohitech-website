import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { getLocale } from "@/lib/locale";
import Shell from "../../_ui/Shell";
import { Blocks, DataTable, FaqSection, Section, SectionHead } from "../../_ui/blocks";
import { RecTable, References, SemiProcess } from "../../_ui/sections";
import IndustryTiles from "../../_ui/IndustryTiles";
import { SEMI } from "../../_data/semi";
import { DISPLAY } from "../../_data/display";
import { SOLAR } from "../../_data/solar";
import { BATTERY } from "../../_data/battery";
import { COPY, DRY_SERIES, IMG, type IndustryId, type SeriesId } from "../../_data/legacy";
import { DRY_SPECS } from "../../_data/specs";
import { INDUSTRY_SLUG, pageUrl, type IndustryKey } from "../../_data/site";
import type { L4Page } from "../../_data/types";
import type { Locale } from "@/i18n/dictionaries";
import { BASE_URL, ghJsonLd, ghMetadata } from "../../_seo";

type SP = Promise<Record<string, string | string[] | undefined>>;
type P = Promise<{ industry: string }>;

// Map이라 `constructor`·`__proto__` 같은 Object 기본 속성 이름은 없는 키로 취급(→ 404).
const BY_SLUG = new Map<string, IndustryKey>((Object.keys(INDUSTRY_SLUG) as IndustryKey[]).map((k) => [INDUSTRY_SLUG[k], k]));
const CONTENT: Record<IndustryKey, L4Page> = { semi: SEMI, display: DISPLAY, solar: SOLAR, battery: BATTERY };
const HERO: Record<IndustryKey, string> = {
  semi: `${IMG}/industry-semiconductor.webp`,
  display: `${IMG}/industry-display.webp`,
  solar: `${IMG}/industry-solar.webp`,
  battery: `${IMG}/industry-battery.webp`,
};
const SERIES_FOR: Record<IndustryKey, SeriesId[]> = { semi: ["glr", "gmr", "ghc", "ghr"], display: ["ghc", "glr"], solar: ["gs", "ghr", "glr", "gt"], battery: ["gt", "glr"] };
const LEGACY_ID: Record<IndustryKey, IndustryId> = { semi: "semi", display: "display", solar: "solar", battery: "battery" };

export function generateStaticParams() {
  return Object.values(INDUSTRY_SLUG).map((industry) => ({ industry }));
}

export async function generateMetadata({ params, searchParams }: { params: P; searchParams: SP }): Promise<Metadata> {
  const key = BY_SLUG.get((await params).industry);
  if (!key) return {};
  const locale = getLocale(await searchParams);
  return ghMetadata(key, locale, CONTENT[key][locale], HERO[key]);
}

function slotsFor(key: IndustryKey, locale: Locale, labels: Record<string, string>): Record<string, ReactNode> {
  const c = COPY[locale];
  const tiles = <IndustryTiles locale={locale} title={labels.otherIndustries} exclude={key} alt />;
  if (key === "semi") {
    return { selection: <SemiProcess locale={locale} />, references: <References locale={locale} sourceNote={labels.sourceNote} />, industries: tiles };
  }
  if (key === "display") {
    return { selection: <RecTable locale={locale} id="display" title={c.selTitle} />, industries: tiles };
  }
  if (key === "solar") {
    return {
      selection: <RecTable locale={locale} id="solar" title={c.selTitle} />,
      gsSpecs: (
        <Section id="gs-specs">
          <SectionHead title={labels.gsTitle} sub={labels.gsSub} />
          <DataTable
            cols={labels.gsCols.split("|")}
            rows={DRY_SPECS.gs.map((r) => [r.model, r.speed, r.ult, r.power.split(" / ")[1] ?? "—", r.weight, r.dims.split("×").slice(0, 2).join("×")])}
            minW={760}
            numericFrom={1}
          />
          <p className="text-xs text-slate-500 mt-3 leading-relaxed">{labels.gsNote}</p>
        </Section>
      ),
      industries: tiles,
    };
  }
  return {
    glr: <RecTable locale={locale} id="battery" title={labels.glrTitle} sub={labels.glrSub} sectionId="glr" alt />,
    gtSpecs: (
      <Section id="gt-specs">
        <SectionHead title={labels.gtTitle} sub={labels.gtSub} />
        <DataTable cols={labels.gtCols.split("|")} rows={DRY_SPECS.gt.map((r) => [r.model, r.speed, r.ult, r.power.split(" / ")[0], r.ports, r.dims])} minW={760} numericFrom={1} />
        <p className="text-xs text-slate-500 mt-3 leading-relaxed">{labels.gtNote}</p>
      </Section>
    ),
    industries: tiles,
  };
}

export default async function IndustryPage({ params, searchParams }: { params: P; searchParams: SP }) {
  const key = BY_SLUG.get((await params).industry);
  if (!key) notFound();
  const locale = getLocale(await searchParams);
  const copy = CONTENT[key][locale];
  const c = COPY[locale];
  const d = c.ind[LEGACY_ID[key]];
  // 이 산업에 권장되는 시리즈 → 드라이 펌프 쪽의 시리즈 사양표 앵커(#series-*)
  const dryUrl = `${BASE_URL}${pageUrl("dry")}`;
  const list = {
    name: `Grand Hitek — ${copy.h1}`,
    items: SERIES_FOR[key].map((id) => {
      const s = DRY_SERIES.find((x) => x.id === id)!;
      return { name: `Grand Hitek ${s.name} — ${c.mech[s.mech]}`, description: c.seriesDesc[id], url: `${dryUrl}#series-${id}`, image: `${BASE_URL}${s.img.src}` };
    }),
  };
  return (
    <Shell locale={locale} page={key} copy={copy} jsonLd={ghJsonLd(key, locale, copy, list)} heroImg={{ src: HERO[key], w: 800, h: 400, alt: d.name }}>
      <Blocks locale={locale} blocks={copy.blocks} slots={slotsFor(key, locale, copy.labels ?? {})} />
      <FaqSection locale={locale} faqs={copy.faq} />
    </Shell>
  );
}
