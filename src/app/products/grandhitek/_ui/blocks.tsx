import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/i18n/dictionaries";
import type { Block, Faq } from "../_data/types";
import { NAV, pageHref } from "../_data/site";

export function Section({ id, alt, children, narrow }: { id?: string; alt?: boolean; children: ReactNode; narrow?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-32 border-b border-slate-100 ${alt ? "bg-[var(--bg-alt)]" : "bg-white"}`}>
      <div className={`${narrow ? "max-w-4xl" : "max-w-7xl"} mx-auto px-4 sm:px-6 lg:px-8 py-14`}>{children}</div>
    </section>
  );
}

export function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-7">
      <h2 className="text-2xl md:text-[28px] font-black text-slate-900 mb-2">{title}</h2>
      {sub && <p className="text-[15px] text-slate-500 leading-relaxed max-w-3xl">{sub}</p>}
    </div>
  );
}

export function SubHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mt-12 mb-4">
      <h3 className="text-lg font-black text-slate-900 mb-1">{title}</h3>
      {sub && <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">{sub}</p>}
    </div>
  );
}

export function Dot({ on }: { on: 0 | 1 | boolean }) {
  // 빈 칸엔 아무것도 그리지 않는다(sr-only가 가로 스크롤 박스 밖으로 새는 문제 방지).
  return on ? <span className="text-[var(--accent)]">●</span> : null;
}

export function Bar({ value, max, highlight, label, display, wide }: { value: number; max: number; highlight: boolean; label: string; display: string; wide?: boolean }) {
  const pct = Math.max(4, Math.round((value / max) * 100));
  return (
    <div className="flex items-center gap-2">
      <span className={`w-10 shrink-0 text-xs font-semibold ${highlight ? "text-[var(--accent)]" : "text-slate-500"}`}>{label}</span>
      <div className="flex-1 min-w-0 h-5 bg-slate-100 rounded">
        <div className={`h-5 rounded ${highlight ? "bg-[var(--accent)]" : "bg-slate-300"}`} style={{ width: `${pct}%` }} />
      </div>
      <span className={`${wide ? "w-24 text-[11px]" : "w-10 text-xs"} shrink-0 text-right tabular-nums ${highlight ? "font-semibold text-[var(--accent)]" : "text-slate-600"}`}>{display}</span>
    </div>
  );
}

/** 가로 스크롤되는 표. 첫 열은 행 머리. */
export function DataTable({ cols, rows, minW = 640, rowHead = true, numericFrom }: { cols: string[]; rows: (string | ReactNode)[][]; minW?: number; rowHead?: boolean; numericFrom?: number }) {
  return (
    <div className="relative overflow-x-auto border border-slate-200 rounded-xl bg-white">
      <table className="w-full text-sm" style={{ minWidth: minW }}>
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
            {cols.map((h, i) => (
              <th key={`${h}-${i}`} scope="col" className={`font-semibold py-3 px-3 whitespace-nowrap ${numericFrom !== undefined && i >= numericFrom ? "text-right" : "text-left"}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="border-b border-slate-100 last:border-0 align-top">
              {r.map((cell, ci) =>
                ci === 0 && rowHead ? (
                  <th key={ci} scope="row" className="text-left font-bold text-[var(--primary)] py-2.5 px-3 whitespace-nowrap">
                    {cell}
                  </th>
                ) : (
                  <td key={ci} className={`py-2.5 px-3 text-slate-700 ${numericFrom !== undefined && ci >= numericFrom ? "text-right tabular-nums whitespace-nowrap" : ""}`}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function FaqSection({ locale, faqs, id = "faq" }: { locale: Locale; faqs: Faq[]; id?: string }) {
  if (!faqs.length) return null;
  return (
    <Section id={id} narrow>
      <SectionHead title={NAV[locale].faqTitle} />
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="group bg-[var(--bg-alt)] border border-slate-200 rounded-xl">
            <summary className="cursor-pointer list-none flex items-start justify-between gap-4 p-5">
              <h3 className="text-sm md:text-[15px] font-bold text-slate-900">{f.q}</h3>
              <span className="text-slate-400 group-open:rotate-45 transition-transform text-lg leading-none" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/** 쪽 본문 블록 렌더러. slot은 쪽이 넘긴 컴포넌트로 채운다. */
export function Blocks({ locale, blocks, slots }: { locale: Locale; blocks: Block[]; slots?: Record<string, ReactNode> }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.kind === "slot") {
          const node = slots?.[b.name];
          return node ? <div key={`slot-${b.name}`}>{node}</div> : null;
        }
        if (b.kind === "prose") {
          return (
            <Section key={b.id ?? i} id={b.id} alt={b.alt}>
              <SectionHead title={b.title} />
              <div className="grid gap-4 max-w-3xl">
                {b.paras.map((p) => (
                  <p key={p.slice(0, 40)} className="text-[15px] text-slate-700 leading-[1.8]">
                    {p}
                  </p>
                ))}
              </div>
            </Section>
          );
        }
        if (b.kind === "table") {
          return (
            <Section key={b.id ?? i} id={b.id} alt={b.alt}>
              <SectionHead title={b.title} sub={b.sub} />
              <DataTable cols={b.cols} rows={b.rows} rowHead={b.rowHead ?? true} minW={Math.max(560, b.cols.length * 130)} />
              {b.note && <p className="text-xs text-slate-500 mt-3 leading-relaxed">{b.note}</p>}
            </Section>
          );
        }
        // cards
        const cols = b.cols ?? 3;
        const grid = cols === 2 ? "md:grid-cols-2" : cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-2 lg:grid-cols-3";
        return (
          <Section key={b.id ?? i} id={b.id} alt={b.alt}>
            <SectionHead title={b.title} sub={b.sub} />
            <div className={`grid grid-cols-1 ${grid} gap-4`}>
              {b.items.map((it) => {
                const inner = (
                  <>
                    {it.img && (
                      <div className="h-40 flex items-center justify-center mb-4 bg-white">
                        <Image src={it.img.src} alt={it.title} width={it.img.w} height={it.img.h} className="max-h-full w-auto object-contain" sizes="(max-width: 768px) 80vw, 30vw" />
                      </div>
                    )}
                    {it.tag && <p className="text-[11px] font-bold text-[var(--accent)] mb-1 tracking-wide">{it.tag}</p>}
                    <h3 className="text-base font-black text-slate-900 mb-2">{it.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{it.body}</p>
                    {it.points && it.points.length > 0 && (
                      <ul className="mt-3 space-y-1.5">
                        {it.points.map((pt) => (
                          <li key={pt} className="text-[13px] text-slate-600 leading-relaxed pl-3 border-l-2 border-slate-200">
                            {pt}
                          </li>
                        ))}
                      </ul>
                    )}
                    {it.page && <span className="mt-auto pt-4 text-sm font-bold text-[var(--accent)]">{NAV[locale].more} →</span>}
                  </>
                );
                const cls = `bg-white border border-slate-200 rounded-xl p-5 flex flex-col min-w-0 ${it.page ? "hover:border-[var(--accent)] transition-colors" : ""}`;
                return it.page ? (
                  <Link key={it.title} href={pageHref(it.page, locale, it.hash)} className={cls}>
                    {inner}
                  </Link>
                ) : (
                  <article key={it.title} className={cls}>
                    {inner}
                  </article>
                );
              })}
            </div>
            {b.note && <p className="text-xs text-slate-500 mt-4 leading-relaxed">{b.note}</p>}
          </Section>
        );
      })}
    </>
  );
}
