import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/dictionaries";
import { IMG } from "../_data/legacy";
import { INDUSTRY_ORDER, NAV, pageHref, type IndustryKey } from "../_data/site";
import { Section, SectionHead } from "./blocks";

const TILE_IMG: Record<IndustryKey, string> = {
  semi: `${IMG}/industry-semiconductor.webp`,
  display: `${IMG}/industry-display.webp`,
  solar: `${IMG}/industry-solar.webp`,
  battery: `${IMG}/industry-battery.webp`,
};

/** 적용 산업 4개 타일 → 산업 쪽. 지금 보고 있는 산업은 빼고 보여 줄 수 있다. */
export default function IndustryTiles({ locale, title, sub, exclude, alt }: { locale: Locale; title: string; sub?: string; exclude?: IndustryKey; alt?: boolean }) {
  const n = NAV[locale];
  const list = INDUSTRY_ORDER.filter((k) => k !== exclude);
  return (
    <Section id="industries" alt={alt}>
      <SectionHead title={title} sub={sub} />
      <div className={`grid grid-cols-2 ${list.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-4`}>
        {list.map((k) => (
          <Link key={k} href={pageHref(k, locale)} className="group relative h-40 md:h-44 rounded-xl overflow-hidden block">
            <Image src={TILE_IMG[k]} alt={n.industry[k]} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 1024px) 50vw, 25vw" />
            <span className="absolute inset-x-0 bottom-0 px-4 py-3 text-white font-extrabold text-lg bg-gradient-to-t from-[rgba(15,43,70,0.9)] to-transparent">{n.industry[k]} →</span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
