import type { Metadata } from "next";
import Link from "next/link";
import { getLocale } from "@/lib/locale";
import Shell from "./_ui/Shell";
import { Blocks, FaqSection } from "./_ui/blocks";
import { StatsBand, SystemMap } from "./_ui/sections";
import IndustryTiles from "./_ui/IndustryTiles";
import { HOME } from "./_data/home";
import { SLUG } from "./_data/legacy";
import { pageHref, pageUrl } from "./_data/site";
import { BASE_URL, ghJsonLd, ghMetadata } from "./_seo";

type SP = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const locale = getLocale(await searchParams);
  return ghMetadata("home", locale, HOME[locale]);
}

export default async function GrandhitekHome({ searchParams }: { searchParams: SP }) {
  const locale = getLocale(await searchParams);
  const copy = HOME[locale];
  const l = copy.labels ?? {};
  const products = copy.blocks.find((b) => b.kind === "cards" && b.id === "products");
  const list =
    products && products.kind === "cards"
      ? {
          name: `Grand Hitek — ${products.title}`,
          items: products.items.map((it) => ({
            name: `Grand Hitek ${it.title} (${it.tag})`,
            description: it.body,
            url: `${BASE_URL}${pageUrl(it.page ?? "home")}`,
            image: it.img ? `${BASE_URL}${it.img.src}` : undefined,
          })),
        }
      : undefined;

  return (
    <Shell
      locale={locale}
      page="home"
      copy={copy}
      jsonLd={ghJsonLd("home", locale, copy, list)}
      heroImg={{ src: "/images/categories/vacuum-pump.jpg", w: 1200, h: 630, alt: `Grand Hitek GLR · GMR · GHC · GS — ${copy.keyword}` }}
      heroActions={
        <>
          <Link href={`/contact?lang=${locale}&type=inquiry&category=${SLUG}`} className="bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white font-bold text-[15px] px-5 py-3 rounded-md transition-colors">
            {l.heroPrimary}
          </Link>
          <Link href={pageHref("dry", locale)} className="border border-slate-500 text-slate-200 hover:border-white hover:text-white font-semibold text-[15px] px-5 py-3 rounded-md transition-colors">
            {l.heroSecondary}
          </Link>
        </>
      }
    >
      <Blocks
        locale={locale}
        blocks={copy.blocks}
        slots={{
          stats: <StatsBand locale={locale} />,
          industries: <IndustryTiles locale={locale} title={l.industriesTitle} sub={l.industriesSub} alt />,
          systemMap: <SystemMap locale={locale} />,
        }}
      />
      <FaqSection locale={locale} faqs={copy.faq} />
    </Shell>
  );
}
