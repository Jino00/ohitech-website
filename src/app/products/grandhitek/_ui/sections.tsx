import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/dictionaries";
import {
  CATALOG,
  CERTS,
  COPY,
  COST_RMB,
  DRY_SERIES,
  ENRICH,
  INSTALL_BASE,
  KEY_CUSTOMERS,
  MOLECULAR,
  POWER_KW,
  PROCESS_TABLE,
  SYSTEMS,
  fxText,
  money,
  type IndustryId,
  type SeriesId,
} from "../_data/legacy";
import { DRY_SPECS, DRY_VOLTAGE } from "../_data/specs";
import { pageHref, type PageKey } from "../_data/site";
import { Bar, DataTable, Dot, Section, SectionHead, SubHead } from "./blocks";

/*
 * 옛 한 페이지(GrandhitekSection)의 구획을 쪽별로 나눠 쓰는 서버 컴포넌트들. 문구·데이터는 _data/legacy.ts.
 * 산업 필터(클라이언트 상태)는 산업 쪽이 따로 생겨 없앴다 — 모든 구획이 서버에서 그려진다.
 */

/* ── 홈: 숫자 띠 ── */
export function StatsBand({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <dl className="-mt-px grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 border border-slate-200 bg-white">
        {c.stats.map((s) => (
          <div key={s.value} className="p-4 md:p-5 border-r border-b xl:border-b-0 border-slate-200 last:border-r-0 min-w-0">
            <dt className="text-xl md:text-2xl font-black text-[var(--primary)] tabular-nums">{s.value}</dt>
            <dd className="text-xs text-slate-500 mt-1 leading-snug">{s.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ── 홈: 진공 시스템 한눈에 보기 ── */
const FLOW_PAGE: (PageKey | null)[] = [null, null, "molecular", null, "dry", "abatement", null];
export function SystemMap({ locale, id = "system-map" }: { locale: Locale; id?: string }) {
  const ex = ENRICH[locale];
  if (!ex) return null;
  return (
    <Section id={id} alt>
      <SectionHead title={ex.mapTitle} sub={ex.mapSub} />
      <ol className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {ex.flow.map((f, i) => {
          const pk = FLOW_PAGE[i];
          const body = (
            <>
              <span className="block text-[11px] tabular-nums mb-1 text-slate-400">{i + 1}</span>
              <span className="block text-sm font-bold leading-snug">{f.name}</span>
              {f.note && <span className="block text-[11px] mt-1 text-slate-500">{f.note}</span>}
            </>
          );
          return (
            <li key={f.name} className="min-w-0">
              {pk ? (
                <Link href={pageHref(pk, locale)} className="block h-full rounded-xl px-3 py-4 text-center bg-white text-[var(--primary)] border border-[var(--accent)]/40 hover:border-[var(--accent)] transition-colors">
                  {body}
                </Link>
              ) : (
                <div className="h-full rounded-xl px-3 py-4 text-center bg-white text-slate-700 border border-slate-200">{body}</div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <Link href={pageHref("chiller", locale)} className="inline-flex items-center gap-2 rounded-xl bg-white border border-[var(--accent)]/40 hover:border-[var(--accent)] text-[var(--primary)] px-4 py-2.5 text-sm font-bold transition-colors">
          {ex.chiller.name}
        </Link>
        {ex.chiller.note && <span className="text-xs text-slate-500">{ex.chiller.note}</span>}
      </div>
      <p className="text-xs text-slate-500 mt-3">{ex.flowNote}</p>
      <SubHead title={ex.stagesTitle} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {ex.stages.map((st) => (
          <div key={st.title} className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
            <p className="text-sm font-bold text-[var(--primary)] mb-2">{st.title}</p>
            <ul className="space-y-1">
              {st.items.map((it) => (
                <li key={it} className="text-xs text-slate-600">
                  {it}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── 드라이 펌프: 시리즈 카드 ── */
export function SeriesCards({ locale, gtProcesses, specLabel }: { locale: Locale; gtProcesses: string[]; specLabel: string }) {
  const c = COPY[locale];
  const processesOf = (id: SeriesId): string[] => {
    const s = DRY_SERIES.find((x) => x.id === id)!;
    if (s.best) return s.best;
    if (id === "gs") return c.indSeries.solar.gs ?? [c.gsBest];
    if (id === "gt") return gtProcesses;
    return [];
  };
  return (
    <Section id="series" alt>
      <SectionHead title={c.dryTitle} />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {DRY_SERIES.map((s) => (
          <article key={s.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col min-w-0">
            <div className="h-48 bg-white flex items-center justify-center p-4 border-b border-slate-100">
              <Image src={s.img.src} alt={`Grand Hitek ${s.name} ${c.mech[s.mech]}`} width={s.img.w} height={s.img.h} className="max-h-full w-auto object-contain" sizes="(max-width: 768px) 90vw, (max-width: 1280px) 45vw, 30vw" />
            </div>
            <div className="p-5 flex flex-col gap-3 flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-2xl font-black text-slate-900">{s.name}</h3>
                <span className="text-xs font-bold text-[var(--accent)] tabular-nums text-right">{s.speed}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{c.seriesDesc[s.id]}</p>
              <dl className="text-xs space-y-2 mt-1">
                <div className="flex gap-2">
                  <dt className="w-24 shrink-0 text-slate-400">{c.lbl.mech}</dt>
                  <dd className="text-slate-800 font-medium min-w-0">{c.mech[s.mech]}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-24 shrink-0 text-slate-400">{c.lbl.grade}</dt>
                  <dd className="text-slate-800 min-w-0">
                    {s.grades.map((g) => c.grade[g]).join(" · ")}
                    {s.id === "ghr" && " · H₂"}
                    {s.id === "gt" && ` · ${c.ch.dust}`}
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="w-24 shrink-0 text-slate-400">{c.lbl.models}</dt>
                  <dd className="text-slate-800 min-w-0 break-words">{s.models.join(" · ")}</dd>
                </div>
                {s.id === "glr" && (
                  <div className="flex gap-2">
                    <dt className="w-24 shrink-0 text-slate-400">GLR-P</dt>
                    <dd className="text-slate-800 min-w-0 break-words">{c.glrP}</dd>
                  </div>
                )}
                <div className="flex gap-2">
                  <dt className="w-24 shrink-0 text-slate-400">{c.lbl.markets}</dt>
                  <dd className="text-slate-800 min-w-0">{c.seriesMarkets[s.id]}</dd>
                </div>
                {c.seriesOptions[s.id] && (
                  <div className="flex gap-2">
                    <dt className="w-24 shrink-0 text-slate-400">{c.lbl.options}</dt>
                    <dd className="text-slate-800 min-w-0">{c.seriesOptions[s.id]}</dd>
                  </div>
                )}
              </dl>
              <div className="mt-auto pt-3 border-t border-slate-100">
                <div className="flex flex-wrap gap-1.5">
                  {processesOf(s.id).map((p) => (
                    <span key={p} className="text-[11px] px-2 py-0.5 bg-[var(--accent)]/10 text-[var(--primary)] font-medium">
                      {p}
                    </span>
                  ))}
                </div>
                <a href={`#series-${s.id}`} className="inline-block mt-3 text-xs font-bold text-[var(--accent)] hover:underline">
                  {s.name} {specLabel} ↓
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ── 드라이 펌프: 시리즈별 사양표 ── */
export function DrySpecTables({
  locale,
  title,
  sub,
  cols,
  note,
  voltLabel,
}: {
  locale: Locale;
  title: string;
  sub: string;
  cols: [string, string, string, string, string, string, string, string];
  note: string;
  voltLabel: string;
}) {
  const c = COPY[locale];
  return (
    <Section id="specs">
      <SectionHead title={title} sub={sub} />
      <div className="space-y-10">
        {DRY_SERIES.map((s) => (
          <div key={s.id} id={`series-${s.id}`} className="scroll-mt-32">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
              <h3 className="text-lg font-black text-slate-900">{s.name}</h3>
              <span className="text-xs text-slate-500">
                {c.mech[s.mech]} · {voltLabel} {DRY_VOLTAGE[s.id]}
              </span>
            </div>
            <DataTable
              cols={cols}
              rows={DRY_SPECS[s.id].map((r) => [r.model, r.speed, r.ports, r.ult, r.power, r.weight, r.noise, r.dims])}
              minW={900}
              numericFrom={1}
            />
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4 leading-relaxed">{note}</p>
    </Section>
  );
}

/* ── 드라이 펌프: 공정별 지정 모델 ── */
export function AssignModels({ locale }: { locale: Locale }) {
  const ex = ENRICH[locale];
  if (!ex) return null;
  return (
    <Section id="process-models" alt>
      <SectionHead title={ex.assignTitle} sub={ex.assignSub} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {ex.assign.map((g) => (
          <div key={g.series} className="bg-white border border-slate-200 rounded-xl overflow-hidden min-w-0">
            <div className="flex items-baseline justify-between bg-[var(--bg-alt)] px-4 py-2.5 border-b border-slate-200">
              <span className="text-base font-black text-[var(--primary)]">{g.series}</span>
              <span className="text-[11px] font-semibold text-slate-500">{g.duty}</span>
            </div>
            <table className="w-full text-xs">
              <thead className="sr-only">
                <tr>
                  <th>{ex.assignCols.process}</th>
                  <th>{ex.assignCols.models}</th>
                </tr>
              </thead>
              <tbody>
                {g.rows.map((r) => (
                  <tr key={r.process} className="border-b border-slate-100 last:border-0">
                    <th scope="row" className="text-left font-semibold text-slate-700 px-4 py-2 w-2/5">
                      {r.process}
                    </th>
                    <td className="text-slate-600 px-4 py-2 tabular-nums">{r.models}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-3">{ex.assignNote}</p>
    </Section>
  );
}

/* ── 드라이 펌프: 모델명 읽는 법 + 카탈로그 ── */
export function NamingCatalog({ locale, catSource }: { locale: Locale; catSource: string }) {
  const c = COPY[locale];
  return (
    <Section id="catalog">
      <SectionHead title={c.namingTitle} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <div className="bg-[var(--primary)] text-white rounded-xl flex items-center justify-center py-6 lg:py-0">
          <span className="text-5xl font-black">G</span>
        </div>
        {c.namingSlots.map((slot, i) => (
          <div key={slot.label} className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
            <p className="text-[11px] font-bold text-[var(--accent)] mb-1">{i + 1}</p>
            <p className="text-sm font-bold text-slate-900 mb-2">{slot.label}</p>
            <ul className="text-xs text-slate-600 space-y-1">
              {slot.values.map((v) => (
                <li key={v}>{v}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="text-sm text-slate-700 mt-4 font-medium">{c.namingExample}</p>
      <SubHead title={c.catalogTitle} sub={c.catalogSub} />
      <DataTable
        cols={[c.catCols[4], c.catCols[0], c.catCols[1], c.catCols[2], c.catCols[3], c.catCols[5], c.catCols[6]]}
        rows={CATALOG.map((r) => [r.model, r.duty, r.set ? c.pumpSet : r.series, c.mech[r.mech], r.speed, r.ed, r.eb])}
        minW={880}
      />
      <p className="text-xs text-slate-500 mt-3 leading-relaxed">
        {c.catNote} {catSource}
      </p>
    </Section>
  );
}

/* ── 반도체: 공정별 권장 시리즈(과제 표) + ETCH 추천 ── */
export function SemiProcess({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <Section id="selection">
      <SectionHead title={c.selTitle} />
      <DataTable
        cols={[...c.selCols]}
        rows={PROCESS_TABLE.map((r, i) => [
          <span key="p">
            {r.process}
            {r.fab68 && <span className="ml-1 text-[10px] text-slate-400">(6·8&quot;)</span>}
          </span>,
          i === 0 || PROCESS_TABLE[i - 1].series !== r.series ? (
            <b key="s" className="text-[var(--primary)]">
              {r.series}
            </b>
          ) : (
            ""
          ),
          <Dot key="1" on={r.cond} />,
          <Dot key="2" on={r.corr} />,
          <Dot key="3" on={r.dust} />,
          <Dot key="4" on={r.heat} />,
          <Dot key="5" on={r.comb} />,
          <Dot key="6" on={r.h2} />,
        ])}
        minW={720}
      />
      <p className="text-xs text-slate-500 mt-3 leading-relaxed">
        {c.recLbl.dot} · {c.selNote}
      </p>
      <SubHead title={c.etchTitle} />
      <DataTable cols={[...c.etchCols]} rows={c.etchRows.map((r) => [r.process, r.issue, r.solution, r.model])} minW={640} />
    </Section>
  );
}

/* ── 디스플레이·태양광·2차전지·LED: 공정 → 권장 시리즈(과제 표) ── */
export function RecTable({ locale, id, title, sub, alt, sectionId = "selection" }: { locale: Locale; id: Exclude<IndustryId, "semi">; title: string; sub?: string; alt?: boolean; sectionId?: string }) {
  const c = COPY[locale];
  const rec = c.rec[id];
  const hasNote = rec.rows.some((r) => r.note);
  const cols = [rec.application ? c.recLbl.application : c.recLbl.process, c.recLbl.series, ...rec.cols.map((k) => c.ch[k]), ...(hasNote ? [c.recLbl.note] : [])];
  return (
    <Section id={sectionId} alt={alt}>
      <SectionHead title={title} sub={sub} />
      <DataTable
        cols={cols}
        rows={rec.rows.map((r, i) => [
          r.process,
          i === 0 || rec.rows[i - 1].series !== r.series ? (
            <b key="s" className="text-[var(--primary)] whitespace-nowrap">
              {r.series}
            </b>
          ) : (
            ""
          ),
          ...rec.cols.map((k) => <Dot key={k} on={r.marks?.includes(k) ? 1 : 0} />),
          ...(hasNote ? [r.note ?? ""] : []),
        ])}
        minW={560}
      />
      {rec.cols.length > 0 && <p className="text-xs text-slate-500 mt-3">{c.recLbl.dot}</p>}
    </Section>
  );
}

/* ── 통합 시스템 카드 ── */
export function SystemsCards({ locale, figureNote }: { locale: Locale; figureNote: string }) {
  const c = COPY[locale];
  return (
    <Section id="systems" alt>
      <SectionHead title={c.sysTitle} sub={c.sysSub} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SYSTEMS.map((sys) => (
          <article key={sys.id} id={`system-${sys.id}`} className="scroll-mt-32 bg-white border border-slate-200 rounded-xl p-5 flex flex-col min-w-0">
            <div className="h-40 flex items-center justify-center mb-4">
              <Image src={sys.img.src} alt={`Grand Hitek ${sys.name} ${c.sysTitle}`} width={sys.img.w} height={sys.img.h} className="max-h-full w-auto object-contain" sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 25vw" />
            </div>
            <h3 className="text-lg font-black text-slate-900">
              {sys.name}
              {locale === "zh" && <> <span className="text-sm font-semibold text-slate-400">{sys.zh}</span></>}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mt-2">{c.sysDesc[sys.id]}</p>
            {sys.id === "alioth" && (
              <p className="text-xs text-[var(--primary)] font-semibold mt-3 leading-relaxed">
                {c.aliothFigures} <span className="font-normal text-slate-500">{figureNote}</span>
              </p>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}

/* ── 분자 펌프 카드 ── */
export function MolecularCards({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <Section id="lineup" alt>
      <SectionHead title={c.molTitle} sub={c.molSub} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {MOLECULAR.map((m) => (
          <article key={m.id} id={m.id} className="scroll-mt-32 bg-white border border-slate-200 rounded-xl p-5 flex flex-col min-w-0">
            <div className="h-36 flex items-center justify-center mb-4">
              <Image src={m.img.src} alt={c.mol[m.id].title} width={m.img.w} height={m.img.h} className="max-h-full w-auto object-contain" sizes="(max-width: 768px) 60vw, 20vw" />
            </div>
            <h3 className="text-base font-black text-slate-900">{c.mol[m.id].title}</h3>
            <p className="text-xs font-bold text-[var(--accent)] mt-1 tabular-nums">{m.speed}</p>
            <p className="text-[11px] text-slate-500 mt-1 break-words">{m.models}</p>
            <p className="text-sm text-slate-600 leading-relaxed mt-3">{c.mol[m.id].desc}</p>
          </article>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-4">{c.molPower}</p>
    </Section>
  );
}

/* ── 반도체: 고객 레퍼런스 + 설치 실적 ── */
export function References({ locale, sourceNote }: { locale: Locale; sourceNote: string }) {
  const c = COPY[locale];
  return (
    <Section id="references" alt>
      <SectionHead title={c.refTitle} sub={c.refSub} />
      <DataTable cols={[...c.refCols]} rows={KEY_CUSTOMERS.map((r) => [r.name, r.process, r.units, r.best])} minW={560} numericFrom={2} />
      <p className="text-xs text-slate-500 mt-3">
        {c.refMaskNote} {sourceNote}
      </p>
      <SubHead title={c.ibTitle} sub={c.ibSub} />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {INSTALL_BASE.map((ib) => {
          const name = typeof ib.customer === "string" ? ib.customer : ib.customer[locale];
          const hasRowQty = ib.rows.some((r) => r.qty);
          return (
            <div key={name} className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <p className="font-black text-slate-900">{name}</p>
                {ib.qty && (
                  <p className="text-sm font-bold text-[var(--accent)] tabular-nums whitespace-nowrap">
                    {ib.qty} {c.units}
                  </p>
                )}
              </div>
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-200">
                    <th scope="col" className="text-left font-medium pb-1.5 pr-2">
                      {c.ibCols[0]}
                    </th>
                    <th scope="col" className="text-left font-medium pb-1.5 pr-2">
                      {c.ibCols[1]}
                    </th>
                    <th scope="col" className="text-right font-medium pb-1.5">
                      {c.ibCols[2]}
                    </th>
                    {hasRowQty && (
                      <th scope="col" className="text-right font-medium pb-1.5 pl-2">
                        {c.ibCols[3]}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {ib.rows.map((r, i) => (
                    <tr key={i} className="border-b border-slate-100 last:border-0 align-top">
                      <td className="py-1.5 pr-2 font-semibold text-slate-700 whitespace-nowrap">{r.module}</td>
                      <td className="py-1.5 pr-2 text-slate-600 break-words">{r.models}</td>
                      <td className="py-1.5 text-right tabular-nums text-slate-800 whitespace-nowrap">{r.hours}</td>
                      {hasRowQty && <td className="py-1.5 pl-2 text-right tabular-nums text-slate-800">{r.qty}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

/* ── 기술: GMR 에너지 절감(원화·달러·엔 환산) ── */
export function Energy({ locale, sourceNote }: { locale: Locale; sourceNote: string }) {
  const c = COPY[locale];
  const powerMax = Math.max(...POWER_KW.map((r) => r.sgm));
  const costMax = Math.max(...COST_RMB.map((r) => r.sgm));
  return (
    <Section id="energy" alt>
      <SectionHead title={c.energyTitle} sub={c.energySub} />
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
          <h3 className="text-sm font-bold text-slate-900 mb-4">{c.powerTitle}</h3>
          <div className="space-y-5">
            {POWER_KW.map((r) => (
              <div key={r.cls}>
                <p className="text-xs font-semibold text-slate-500 mb-2">{c.cls(r.cls)}</p>
                <div className="space-y-1.5">
                  <Bar value={r.gmr} max={powerMax} highlight label="GMR" display={r.gmr.toFixed(1)} />
                  <Bar value={r.ixm} max={powerMax} highlight={false} label="iXM" display={r.ixm.toFixed(1)} />
                  <Bar value={r.sgm} max={powerMax} highlight={false} label="SGM" display={r.sgm.toFixed(1)} />
                </div>
              </div>
            ))}
          </div>
          <ul className="mt-5 space-y-1 text-sm font-semibold text-[var(--primary)]">
            {c.powerHighlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 min-w-0">
          <h3 className="text-sm font-bold text-slate-900 mb-4">{c.costTitle}</h3>
          <div className="space-y-5">
            {COST_RMB.map((r) => (
              <div key={r.cls}>
                <p className="text-xs font-semibold text-slate-500 mb-2">{c.cls(r.cls)}</p>
                <div className="space-y-1.5">
                  <Bar value={r.gmr} max={costMax} highlight label="GMR" display={money(locale, r.gmr, "bar")} wide />
                  <Bar value={r.ixm} max={costMax} highlight={false} label="iXM" display={money(locale, r.ixm, "bar")} wide />
                  <Bar value={r.sgm} max={costMax} highlight={false} label="SGM" display={money(locale, r.sgm, "bar")} wide />
                </div>
              </div>
            ))}
          </div>
          <ul className="mt-5 space-y-1 text-sm font-semibold text-[var(--primary)]">
            {c.costHighlights.map((h) => (
              <li key={h}>{fxText(locale, h)}</li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-4 leading-relaxed">{fxText(locale, c.conditions)}</p>
      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
        {c.energySource} {sourceNote}
      </p>
    </Section>
  );
}

/* ── 기술: 제품 특징 · 축 밀봉 · 과제 · 대응 방안 · PPACS ── */
export function TechSections({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const ex = ENRICH[locale];
  return (
    <>
      <Section id="features">
        <SectionHead title={c.techTitle} sub={c.techSub} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {c.techItems.map((it) => (
            <div key={it.title} className="border border-slate-200 rounded-xl p-5 flex gap-4 min-w-0">
              {it.img && (
                <div className="w-24 h-20 shrink-0 flex items-center justify-center">
                  <Image src={it.img.src} alt={it.title} width={it.img.w} height={it.img.h} className="max-h-full w-auto object-contain" sizes="96px" />
                </div>
              )}
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 mb-1">{it.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
        {ex && (
          <>
            <SubHead title={ex.sealTitle} sub={ex.sealSub} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ex.seals.map((sl, i) => (
                <div key={sl.title} className="border border-slate-200 rounded-xl p-5 min-w-0">
                  <p className="text-[11px] font-semibold text-[var(--accent)] tabular-nums mb-1">
                    0{i + 1}
                    {sl.en !== sl.title && <> · {sl.en}</>}
                  </p>
                  <h4 className="text-base font-bold text-slate-900 mb-3">{sl.title}</h4>
                  <ul className="space-y-2">
                    {sl.points.map((pt) => (
                      <li key={pt} className="text-[13px] text-slate-600 leading-relaxed pl-3 border-l-2 border-slate-200">
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {ex.specs.map((sp) => (
              <p key={sp.value} className="mt-4 text-sm text-slate-700 bg-[var(--bg-alt)] rounded-xl px-4 py-3">
                <span className="font-bold text-[var(--primary)] mr-2">{sp.value}</span>
                {sp.label}
              </p>
            ))}
          </>
        )}
      </Section>
      <Section id="challenges" alt>
        <SectionHead title={c.challengeTitle} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {c.challenges.map((ch) => (
            <div key={ch.title} className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-sm font-bold text-slate-900 mb-2">{ch.title}</p>
              <ul className="text-sm text-slate-600 space-y-1">
                {ch.items.map((x) => (
                  <li key={x}>— {x}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-1">{c.keyChallengesLabel}</span>
          {c.keyChallenges.map((x) => (
            <span key={x} className="text-xs px-3 py-1 bg-[var(--primary)] text-white">
              {x}
            </span>
          ))}
        </div>
        <SubHead title={c.appTitle} />
        <DataTable cols={[...c.appCols]} rows={c.appRows.map((r) => [r.challenge, r.process, r.solution])} minW={680} />
        <ul className="mt-4 grid md:grid-cols-3 gap-3">
          {c.paramNotes.map((n) => (
            <li key={n} className="text-sm text-slate-700 bg-white border-l-2 border-[var(--accent)] px-3 py-2">
              {n}
            </li>
          ))}
        </ul>
      </Section>
      <Section id="ppacs">
        <SectionHead title={c.conceptTitle} sub={c.conceptLead} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {c.concepts.map((cp) => (
            <div key={cp.title} className="border border-slate-200 rounded-xl p-4 min-w-0">
              <p className="text-sm font-black text-[var(--primary)] mb-1">{cp.title}</p>
              <p className="text-sm text-slate-600 leading-relaxed">{cp.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

/* ── 소개: 인증·자격 ── */
export function Certs({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <Section id="certifications">
      <SectionHead title={c.certTitle} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(["semi", "naeu", "system"] as const).map((g) => (
          <div key={g} className="border border-slate-200 rounded-xl p-5">
            <p className="text-sm font-bold text-slate-900 mb-3">{c.certGroups[g]}</p>
            <div className="flex flex-wrap gap-2">
              {CERTS[g].map((x) => (
                <span key={x} className="text-xs font-semibold px-2.5 py-1 border border-slate-200 text-slate-700">
                  {x}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <SubHead title={c.honorsTitle} />
      <ul className="grid md:grid-cols-2 gap-3">
        {c.honors.map((h) => (
          <li key={h} className="text-sm text-slate-700 bg-[var(--bg-alt)] border-l-2 border-[var(--accent)] px-3 py-2.5 leading-relaxed">
            {h}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ── 소개: 회사 개요 · 연혁 · 거점 · R&D ── */
export function Company({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  return (
    <>
      <Section id="history" alt>
        <SectionHead title={c.historyTitle} />
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
          {c.history.map((h) => (
            <li key={h.year} className="flex gap-4 bg-white border border-slate-200 rounded-xl p-4 min-w-0">
              <span className="w-12 shrink-0 text-lg font-black text-[var(--accent)] tabular-nums">{h.year}</span>
              <ul className="text-sm text-slate-600 space-y-1 leading-relaxed min-w-0">
                {h.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="bases">
        <SectionHead title={c.basesTitle} sub={c.basesSummary} />
        <DataTable
          cols={[...c.basesCols]}
          rows={c.bases.map((b) => [
            b.loc,
            b.role,
            <span key="st" className={`text-xs font-semibold px-2 py-0.5 border whitespace-nowrap ${b.building ? "bg-amber-50 text-amber-700 border-amber-200" : "bg-green-50 text-green-700 border-green-200"}`}>
              {b.status}
            </span>,
          ])}
          minW={620}
        />
      </Section>
      <Section id="rnd" alt>
        <SectionHead title={c.rdTitle} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {c.rdItems.map((rd) => (
            <div key={rd.title} className="bg-white border border-slate-200 rounded-xl p-4 min-w-0">
              <p className="text-sm font-bold text-slate-900 mb-2">{rd.title}</p>
              <ul className="text-sm text-slate-600 space-y-1">
                {rd.points.map((p) => (
                  <li key={p}>— {p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
