"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import type { Locale } from "@/i18n/dictionaries";
import { INDUSTRY_ORDER, NAV, NAV_ORDER, PAGE_PATH, pageHref, type IndustryKey, type PageKey } from "../_data/site";
import { BRAND_BASE } from "@/lib/categoryPath";
import { SLUG } from "../_data/legacy";

function readLocale(v: string | null, fallback: Locale): Locale {
  return v === "en" || v === "zh" || v === "ja" || v === "ko" ? v : fallback;
}

/**
 * Grand Hitek 전용 메뉴 — 사이트 공통 헤더(고정, 64px) 바로 아래에 붙는다.
 * 언어는 쪽이 넘긴 locale을 기본으로 쓰되, 주소의 ?lang= 를 클라이언트에서도 다시 읽어 언어 전환 직후에도 메뉴 글·링크가 따라온다.
 */
export default function BrandNav({ locale: initial }: { locale: Locale }) {
  const sp = useSearchParams();
  const pathname = usePathname();
  // 주소에 ?lang= 이 없으면 한국어(사이트 규칙). 쪽이 넘긴 값은 search params를 못 읽는 경우의 대비.
  const locale = sp ? readLocale(sp.get("lang"), "ko") : initial;
  const n = NAV[locale];
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname, locale]);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const activeKey = ((): PageKey => {
    const rest = pathname.startsWith(BRAND_BASE) ? pathname.slice(BRAND_BASE.length).replace(/\/$/, "") : "";
    const hit = (Object.keys(PAGE_PATH) as PageKey[]).find((k) => PAGE_PATH[k] === rest);
    return hit ?? "home";
  })();
  const industryActive = (INDUSTRY_ORDER as PageKey[]).includes(activeKey);
  const ctaHref = `/contact?lang=${locale}&type=inquiry&category=${SLUG}`;

  const itemCls = (on: boolean) =>
    `relative flex items-center h-14 px-0.5 text-[13.5px] font-semibold whitespace-nowrap transition-colors ${
      on ? "text-[var(--primary)] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent)]" : "text-slate-600 hover:text-[var(--primary)]"
    }`;

  return (
    <div ref={boxRef} className="sticky top-16 z-40 bg-white border-b border-slate-200" data-brand-nav="">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-4 xl:gap-5">
        <Link href={pageHref("home", locale)} className="flex items-center gap-2 shrink-0 pr-4 xl:pr-5 border-r border-slate-200 h-9" aria-label="Grand Hitek">
          <Image src="/images/products/grandhitek/logo.webp" alt="Grand Hitek 通嘉科技" width={434} height={158} className="h-7 w-auto" />
          <span className="hidden sm:block text-[11px] leading-tight font-bold text-[var(--accent)] whitespace-nowrap">
            {n.brandTop}
            <br />
            {n.brandBottom}
          </span>
        </Link>
        <nav aria-label={n.menuLabel} className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ul className="flex items-center gap-4 xl:gap-[18px]">
            {NAV_ORDER.map((k) =>
              k === "industries" ? (
                <li key={k}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls="gh-industries"
                    onClick={() => setOpen((v) => !v)}
                    className={itemCls(industryActive)}
                    data-nav-key="industries"
                  >
                    {n.industries}
                    <svg viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 ml-0.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true">
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                    </svg>
                  </button>
                </li>
              ) : (
                <li key={k}>
                  <Link href={pageHref(k, locale)} className={itemCls(activeKey === k)} aria-current={activeKey === k ? "page" : undefined} data-nav-key={k}>
                    {n.label[k]}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>
        <Link
          href={ctaHref}
          className="hidden lg:inline-flex shrink-0 items-center whitespace-nowrap text-[13px] font-bold text-[var(--accent)] border border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition-colors px-3.5 py-2 rounded-md"
        >
          {n.cta}
        </Link>
      </div>
      {open && (
        <div id="gh-industries" className="border-t border-slate-100 bg-white shadow-md">
          <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {INDUSTRY_ORDER.map((ik: IndustryKey) => (
              <li key={ik}>
                <Link
                  href={pageHref(ik, locale)}
                  aria-current={activeKey === ik ? "page" : undefined}
                  data-nav-key={ik}
                  className={`block rounded-lg px-4 py-3 text-sm font-semibold border transition-colors ${
                    activeKey === ik ? "border-[var(--accent)] text-[var(--primary)] bg-[var(--accent)]/5" : "border-slate-200 text-slate-700 hover:border-[var(--accent)] hover:text-[var(--primary)]"
                  }`}
                >
                  {n.industry[ik]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
