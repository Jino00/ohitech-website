import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import Shell from "../_ui/Shell";
import { Blocks, DataTable, FaqSection, Section, SectionHead } from "../_ui/blocks";
import { ABATEMENT } from "../_data/abatement";
import { IMG } from "../_data/legacy";
import { GLS_ROUTES } from "../_data/specs";
import { pageUrl } from "../_data/site";
import { BASE_URL, ghJsonLd, ghMetadata } from "../_seo";

type SP = Promise<Record<string, string | string[] | undefined>>;

const ROUTE_IMG = ["gls-heat", "gls-burn", "gls-plasma", "gls-catalyst"];
/** 표 열 순서: 방식 · 모델 · 맞는 가스·공정 · 운전 온도 · 처리 유량 · 전원 · 흡기 포트 */
const reorder = <T,>(a: T[]): T[] => [a[0], a[1], a[6], a[2], a[3], a[5], a[4]];

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const locale = getLocale(await searchParams);
  return ghMetadata("abatement", locale, ABATEMENT[locale], `${IMG}/gls-heat.webp`);
}

export default async function AbatementPage({ searchParams }: { searchParams: SP }) {
  const locale = getLocale(await searchParams);
  const copy = ABATEMENT[locale];
  const l = copy.labels ?? {};
  const names = copy.lists?.routeName ?? [];
  const fits = copy.lists?.routeFit ?? [];
  const url = `${BASE_URL}${pageUrl("abatement")}`;
  const list = {
    name: `Grand Hitek GLS — ${copy.keyword}`,
    items: GLS_ROUTES.map((r, i) => ({
      name: r.model === "—" ? `Grand Hitek GLS — ${names[i] ?? r.id}` : `Grand Hitek ${r.model} — ${names[i] ?? r.id}`,
      description: `${r.temp} · ${r.flow} · ${fits[i] ?? ""}`,
      url: `${url}#routes`,
      image: `${BASE_URL}${IMG}/${ROUTE_IMG[i]}.webp`,
    })),
  };
  return (
    <Shell locale={locale} page="abatement" copy={copy} jsonLd={ghJsonLd("abatement", locale, copy, list)} heroImg={{ src: `${IMG}/gls-heat.webp`, w: 340, h: 368, alt: "Grand Hitek GLS-H1200Si" }}>
      <Blocks
        locale={locale}
        blocks={copy.blocks}
        slots={{
          compare: (
            <Section id="compare" alt>
              <SectionHead title={l.cmpTitle} sub={l.cmpSub} />
              <DataTable cols={reorder(l.cmpCols.split("|"))} rows={GLS_ROUTES.map((r, i) => reorder([names[i] ?? r.id, r.model, r.temp, r.flow, r.inlet, r.power, fits[i] ?? ""]))} minW={1000} />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{l.cmpNote}</p>
            </Section>
          ),
        }}
      />
      <FaqSection locale={locale} faqs={copy.faq} />
    </Shell>
  );
}
