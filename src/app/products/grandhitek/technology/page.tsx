import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import Shell from "../_ui/Shell";
import { Blocks, DataTable, FaqSection, Section, SectionHead } from "../_ui/blocks";
import { Energy, TechSections } from "../_ui/sections";
import { TECH } from "../_data/tech";
import { COPY, COST_RMB, IMG, moneyMid } from "../_data/legacy";
import { ghJsonLd, ghMetadata } from "../_seo";

type SP = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const locale = getLocale(await searchParams);
  return ghMetadata("tech", locale, TECH[locale]);
}

export default async function TechnologyPage({ searchParams }: { searchParams: SP }) {
  const locale = getLocale(await searchParams);
  const copy = TECH[locale];
  const c = COPY[locale];
  const l = copy.labels ?? {};
  // 5년 비용(1,000대) → 1대·1년. 표시 통화는 로케일별(ko 원 · en US$ · ja 円 · zh RMB) — _data/legacy.ts moneyMid().
  const per = (rmb: number) => rmb / 1000 / 5;
  return (
    <Shell locale={locale} page="tech" copy={copy} jsonLd={ghJsonLd("tech", locale, copy)} heroImg={{ src: `${IMG}/pmsm-motor.webp`, w: 720, h: 514, alt: c.techItems[1]?.title ?? "PMSM" }}>
      <Blocks
        locale={locale}
        blocks={copy.blocks}
        slots={{
          tech: <TechSections locale={locale} />,
          energy: <Energy locale={locale} sourceNote={l.energySource} />,
          perUnit: (
            <Section id="per-unit">
              <SectionHead title={l.perTitle} sub={l.perSub} />
              <DataTable
                cols={l.perCols.split("|")}
                rows={COST_RMB.map((r) => [c.cls(r.cls), moneyMid(locale, per(r.gmr)), moneyMid(locale, per(r.ixm)), moneyMid(locale, per(r.sgm)), moneyMid(locale, per(r.sgm - r.gmr))])}
                minW={640}
                numericFrom={1}
              />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{l.perNote}</p>
            </Section>
          ),
        }}
      />
      <FaqSection locale={locale} faqs={copy.faq} />
    </Shell>
  );
}
