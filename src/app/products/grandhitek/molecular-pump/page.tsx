import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import Shell from "../_ui/Shell";
import { Blocks, DataTable, FaqSection, Section, SectionHead } from "../_ui/blocks";
import { MolecularCards, RecTable } from "../_ui/sections";
import { MOLECULAR_PAGE } from "../_data/molecular";
import { COPY, IMG, MOLECULAR } from "../_data/legacy";
import { GTP_G, GTP_H } from "../_data/specs";
import { pageUrl } from "../_data/site";
import { BASE_URL, ghJsonLd, ghMetadata } from "../_seo";

type SP = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const locale = getLocale(await searchParams);
  return ghMetadata("molecular", locale, MOLECULAR_PAGE[locale]);
}

export default async function MolecularPumpPage({ searchParams }: { searchParams: SP }) {
  const locale = getLocale(await searchParams);
  const copy = MOLECULAR_PAGE[locale];
  const c = COPY[locale];
  const l = copy.labels ?? {};
  const url = `${BASE_URL}${pageUrl("molecular")}`;
  const list = {
    name: `Grand Hitek — ${c.molTitle}`,
    items: MOLECULAR.map((m) => ({ name: `Grand Hitek ${c.mol[m.id].title}`, description: `${c.mol[m.id].desc} ${m.models} (${m.speed}).`, url: `${url}#${m.id}`, image: `${BASE_URL}${m.img.src}` })),
  };
  return (
    <Shell locale={locale} page="molecular" copy={copy} jsonLd={ghJsonLd("molecular", locale, copy, list)} heroImg={{ src: `${IMG}/gtp-m.webp`, w: 372, h: 480, alt: c.mol["gtp-m"].title }}>
      <Blocks
        locale={locale}
        blocks={copy.blocks}
        slots={{
          cards: <MolecularCards locale={locale} />,
          gtpG: (
            <Section id="gtp-g-specs">
              <SectionHead title={l.gTitle} sub={l.gSub} />
              <DataTable cols={l.gCols.split("|")} rows={GTP_G.map((r) => [r.model, r.speed, r.ports, r.ratio, r.rpm, r.weight, r.backing])} minW={900} />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{l.gNote}</p>
            </Section>
          ),
          gtpH: (
            <Section id="gtp-h-specs">
              <SectionHead title={l.hTitle} sub={l.hSub} />
              <DataTable cols={l.hCols.split("|")} rows={GTP_H.map((r) => [r.model, r.speed, r.ult, r.ports, r.rpm, r.backing, r.weight])} minW={820} />
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">{l.hNote}</p>
            </Section>
          ),
          led: <RecTable locale={locale} id="led" title={l.ledTitle} sub={l.ledSub} sectionId="applications" />,
        }}
      />
      <FaqSection locale={locale} faqs={copy.faq} />
    </Shell>
  );
}
