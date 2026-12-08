import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import Shell from "../_ui/Shell";
import { Blocks, DataTable, FaqSection, Section, SectionHead } from "../_ui/blocks";
import { SystemsCards } from "../_ui/sections";
import { SYSTEM } from "../_data/system";
import { COPY, IMG, SYSTEMS } from "../_data/legacy";
import { SYSTEM_SPECS } from "../_data/specs";
import { pageUrl } from "../_data/site";
import { BASE_URL, ghJsonLd, ghMetadata } from "../_seo";

type SP = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const locale = getLocale(await searchParams);
  return ghMetadata("system", locale, SYSTEM[locale]);
}

const SPEC_KEYS = ["build", "speed", "ult", "ports", "power", "utility", "cooling", "n2", "noise", "weight", "dims"] as const;

export default async function IntegratedSystemPage({ searchParams }: { searchParams: SP }) {
  const locale = getLocale(await searchParams);
  const copy = SYSTEM[locale];
  const c = COPY[locale];
  const l = copy.labels ?? {};
  const rows = copy.lists?.specRows ?? [];
  const url = `${BASE_URL}${pageUrl("system")}`;
  const list = {
    name: `Grand Hitek — ${c.sysTitle}`,
    items: SYSTEMS.map((s) => ({ name: locale === "zh" ? `Grand Hitek ${s.name} (${s.zh})` : `Grand Hitek ${s.name}`, description: c.sysDesc[s.id], url: `${url}#system-${s.id}`, image: `${BASE_URL}${s.img.src}` })),
  };
  return (
    <Shell locale={locale} page="system" copy={copy} jsonLd={ghJsonLd("system", locale, copy, list)} heroImg={{ src: `${IMG}/system-merak.webp`, w: 560, h: 557, alt: "Grand Hitek Merak" }}>
      <Blocks
        locale={locale}
        blocks={copy.blocks}
        slots={{
          cards: <SystemsCards locale={locale} figureNote={l.figureNote} />,
          specs: (
            <Section id="specs">
              <SectionHead title={l.specTitle} sub={l.specSub} />
              <DataTable cols={[l.specItem, locale === "zh" ? "Mizar 开阳" : "Mizar", locale === "zh" ? "Megrez 天权" : "Megrez"]} rows={SPEC_KEYS.map((k, i) => [rows[i] ?? k, SYSTEM_SPECS.mizar[k], SYSTEM_SPECS.megrez[k]])} minW={560} />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{l.specNote}</p>
            </Section>
          ),
        }}
      />
      <FaqSection locale={locale} faqs={copy.faq} />
    </Shell>
  );
}
