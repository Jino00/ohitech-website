import type { Metadata } from "next";
import { getLocale } from "@/lib/locale";
import Shell from "../_ui/Shell";
import { Blocks, FaqSection, Section, SectionHead } from "../_ui/blocks";
import { Certs, Company } from "../_ui/sections";
import { ABOUT } from "../_data/about";
import { COPY, IMG } from "../_data/legacy";
import { ghJsonLd, ghMetadata } from "../_seo";

type SP = Promise<Record<string, string | string[] | undefined>>;

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const locale = getLocale(await searchParams);
  return ghMetadata("about", locale, ABOUT[locale]);
}

export default async function AboutGrandhitekPage({ searchParams }: { searchParams: SP }) {
  const locale = getLocale(await searchParams);
  const copy = ABOUT[locale];
  const c = COPY[locale];
  return (
    <Shell locale={locale} page="about" copy={copy} jsonLd={ghJsonLd("about", locale, copy)} heroImg={{ src: `${IMG}/logo.webp`, w: 434, h: 158, alt: "Grand Hitek 通嘉科技" }}>
      <Blocks
        locale={locale}
        blocks={copy.blocks}
        slots={{
          intro: (
            <Section id="company">
              <SectionHead title={c.companyTitle} />
              <div className="grid gap-4 max-w-3xl">
                <p className="text-[15px] text-slate-700 leading-[1.8]">{c.lead}</p>
                <p className="text-[15px] text-slate-700 leading-[1.8]">{c.companyLead}</p>
              </div>
            </Section>
          ),
          company: <Company locale={locale} />,
          certs: <Certs locale={locale} />,
        }}
      />
      <FaqSection locale={locale} faqs={copy.faq} />
    </Shell>
  );
}
