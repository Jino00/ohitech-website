import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Locale } from "@/i18n/dictionaries";
import { lp } from "@/lib/locale";
import BrandNav from "./BrandNav";
import { INDUSTRY_ORDER, NAV, pageHref, type IndustryKey, type PageKey } from "../_data/site";

function isIndustry(k: PageKey): k is IndustryKey {
  return (INDUSTRY_ORDER as PageKey[]).includes(k);
}
import { SLUG, type Img } from "../_data/legacy";
import type { PageCopy } from "../_data/types";

/**
 * 브랜드 쪽 공통 틀: 사이트 헤더 → Grand Hitek 메뉴 → 빵부스러기 → <main>(쪽 고유 본문) → 문의 띠 → 푸터.
 * <main> 밖에 있는 것(메뉴·빵부스러기·문의 띠·푸터)은 모든 쪽에 같으므로 본문 길이 측정에서 빠진다.
 */
export default function Shell({
  locale,
  page,
  copy,
  heroImg,
  heroActions,
  jsonLd,
  children,
}: {
  locale: Locale;
  page: PageKey;
  copy: PageCopy;
  heroImg?: Img & { alt: string };
  heroActions?: ReactNode;
  jsonLd: object;
  children: ReactNode;
}) {
  const n = NAV[locale];
  const inquiryHref = `/contact?lang=${locale}&type=inquiry&category=${SLUG}`;
  const quoteHref = `/contact?lang=${locale}&type=quote&category=${SLUG}`;
  const trail: { label: string; href?: string }[] = [
    { label: n.crumbHome, href: `/${lp(locale)}` },
    { label: n.crumbProducts, href: `/products${lp(locale)}` },
    ...(page === "home"
      ? [{ label: "Grand Hitek" }]
      : isIndustry(page)
        ? [{ label: "Grand Hitek", href: pageHref("home", locale) }, { label: n.industries }, { label: n.industry[page] }]
        : [{ label: "Grand Hitek", href: pageHref("home", locale) }, { label: n.label[page] }]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header locale={locale} />
      <div className="pt-16">
        <Suspense fallback={null}>
          <BrandNav locale={locale} />
        </Suspense>
      </div>
      <div className="bg-[var(--primary)]">
        <nav aria-label="breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 text-xs text-slate-400">
          <ol className="flex flex-wrap items-center gap-1.5">
            {trail.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                {i > 0 && <span aria-hidden="true">›</span>}
                {c.href ? (
                  <Link href={c.href} className="hover:text-white transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-slate-300">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
      <main className="overflow-x-hidden" data-gh-page={page}>
        <section className="bg-[var(--primary)] text-white">
          <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 grid gap-10 items-center ${heroImg ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-[0.12em] text-[#7cc0ff] mb-4 uppercase">{copy.eyebrow}</p>
              <h1 className="text-3xl md:text-[44px] leading-[1.18] font-black tracking-tight mb-5">{copy.h1}</h1>
              <p className="text-[15px] md:text-base leading-relaxed text-slate-300 max-w-2xl">{copy.lead}</p>
              <div className="flex flex-wrap gap-2.5 mt-7">
                {heroActions ?? (
                  <>
                    <Link href={inquiryHref} className="bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white font-bold text-[15px] px-5 py-3 rounded-md transition-colors">
                      {n.ctaInquiry}
                    </Link>
                    {page !== "home" && (
                      <Link href={pageHref("home", locale)} className="border border-slate-500 text-slate-200 hover:border-white hover:text-white font-semibold text-[15px] px-5 py-3 rounded-md transition-colors">
                        {n.backToHub}
                      </Link>
                    )}
                  </>
                )}
              </div>
            </div>
            {heroImg && (
              <div className="bg-white rounded-2xl p-5 min-w-0">
                <Image
                  src={heroImg.src}
                  alt={heroImg.alt}
                  width={heroImg.w}
                  height={heroImg.h}
                  priority
                  className="w-full h-auto max-h-[360px] object-contain"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
            )}
          </div>
        </section>
        {children}
      </main>
      <section className="bg-[var(--bg-alt)] border-t border-slate-200" data-gh-cta="">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row lg:items-center gap-6 justify-between">
          <div className="min-w-0">
            <p className="text-xs font-bold text-[var(--accent)] mb-2">
              {n.brandTop} {n.brandBottom}
            </p>
            <h2 className="text-xl md:text-2xl font-black text-slate-900 mb-2">{n.ctaBandTitle}</h2>
            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">{n.ctaBandDesc}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href={inquiryHref} className="bg-[var(--accent)] hover:bg-[var(--accent-light)] text-white px-6 py-3 rounded-md font-bold text-sm transition-colors">
              {n.ctaInquiry}
            </Link>
            <Link href={quoteHref} className="bg-white border border-slate-300 hover:border-[var(--accent)] text-slate-800 px-6 py-3 rounded-md font-bold text-sm transition-colors">
              {n.ctaQuote}
            </Link>
          </div>
        </div>
      </section>
      <Footer locale={locale} />
    </>
  );
}
