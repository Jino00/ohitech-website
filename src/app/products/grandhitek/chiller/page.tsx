import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import Shell from "../_ui/Shell";
import { Blocks, DataTable, FaqSection, Section, SectionHead } from "../_ui/blocks";
import { CHILLER } from "../_data/chiller";
import { IMG } from "../_data/legacy";
import { GLC_MODELS } from "../_data/specs";
import { pageUrl } from "../_data/site";
import { BASE_URL, ghJsonLd, ghMetadata } from "../_seo";

type SP = Promise<Record<string, string | string[] | undefined>>;

/** 표 열 순서: 모델 · 온도 범위 · 능력 · 설치 면적 · 무게 · 열매체 · 차단기 · 크기 */
const reorder = <T,>(a: T[]): T[] => [a[0], a[1], a[2], a[3], a[7], a[4], a[5], a[6]];

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const locale = getLocale(await searchParams);
  return ghMetadata("chiller", locale, CHILLER[locale], `${IMG}/glc.webp`);
}

export default async function ChillerPage({ searchParams }: { searchParams: SP }) {
  const locale = getLocale(await searchParams);
  const copy = CHILLER[locale];
  const l = copy.labels ?? {};
  const url = `${BASE_URL}${pageUrl("chiller")}`;
  const list = {
    name: `Grand Hitek GLC — ${copy.keyword}`,
    items: GLC_MODELS.map((m) => ({ name: `Grand Hitek ${m.model}`, description: `${m.range} · ${m.capacity}`, url: `${url}#specs`, image: `${BASE_URL}${IMG}/glc.webp` })),
  };
  return (
    <Shell locale={locale} page="chiller" copy={copy} jsonLd={ghJsonLd("chiller", locale, copy, list)} heroImg={{ src: `${IMG}/glc.webp`, w: 1200, h: 1200, alt: "Grand Hitek GLC" }}>
      <Blocks
        locale={locale}
        blocks={copy.blocks}
        slots={{
          specs: (
            <Section id="specs">
              <SectionHead title={l.specTitle} sub={l.specSub} />
              <DataTable cols={reorder(l.specCols.split("|"))} rows={GLC_MODELS.map((m) => reorder([m.model, m.range, m.capacity, m.footprint, m.fluid, m.breaker, m.dims, m.weight]))} minW={1000} />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{l.specNote}</p>
            </Section>
          ),
        }}
      />
      <FaqSection locale={locale} faqs={copy.faq} />
    </Shell>
  );
}
