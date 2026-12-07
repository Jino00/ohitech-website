import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import Shell from "../_ui/Shell";
import { Blocks, FaqSection } from "../_ui/blocks";
import { AssignModels, DrySpecTables, NamingCatalog, SeriesCards } from "../_ui/sections";
import { DRY } from "../_data/dry";
import { COPY, DRY_SERIES, IMG } from "../_data/legacy";
import { pageUrl } from "../_data/site";
import { BASE_URL, ghJsonLd, ghMetadata } from "../_seo";

type SP = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const locale = getLocale(await searchParams);
  return ghMetadata("dry", locale, DRY[locale], "/images/categories/vacuum-pump.jpg");
}

export default async function DryPumpPage({ searchParams }: { searchParams: SP }) {
  const locale = getLocale(await searchParams);
  const copy = DRY[locale];
  const c = COPY[locale];
  const l = copy.labels ?? {};
  const url = `${BASE_URL}${pageUrl("dry")}`;
  const list = {
    name: `Grand Hitek — ${c.dryTitle}`,
    items: DRY_SERIES.map((s) => ({
      name: `Grand Hitek ${s.name} — ${c.mech[s.mech]}`,
      description: `${c.seriesDesc[s.id]} ${s.models.join(", ")} (${s.speed}).`,
      url: `${url}#series-${s.id}`,
      image: `${BASE_URL}${s.img.src}`,
    })),
  };
  return (
    <Shell
      locale={locale}
      page="dry"
      copy={copy}
      jsonLd={ghJsonLd("dry", locale, copy, list)}
      heroImg={{ src: `${IMG}/ghc.webp`, w: 575, h: 640, alt: `Grand Hitek GHC ${c.mech.claw}` }}
    >
      <Blocks
        locale={locale}
        blocks={copy.blocks}
        slots={{
          series: <SeriesCards locale={locale} gtProcesses={copy.lists?.gtProcesses ?? []} specLabel={l.specLink} />,
          specs: (
            <DrySpecTables
              locale={locale}
              title={l.specTitle}
              sub={l.specSub}
              cols={l.specCols.split("|") as [string, string, string, string, string, string, string, string]}
              note={l.specNote}
              voltLabel={l.volt}
            />
          ),
          assign: <AssignModels locale={locale} />,
          catalog: <NamingCatalog locale={locale} catSource={l.catSource} />,
        }}
      />
      <FaqSection locale={locale} faqs={copy.faq} />
    </Shell>
  );
}
