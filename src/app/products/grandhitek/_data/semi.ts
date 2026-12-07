import type { L4Page, PageCopy } from "./types";
import { IMG } from "./legacy";
import { SEMI_ZH } from "./i18n/semi.zh";
import { SEMI_JA } from "./i18n/semi.ja";

/*
 * /products/grandhitek/industries/semiconductor — 대표 검색어 «반도체 진공 펌프».
 * 옛 쪽의 공정별 권장 시리즈(과제 표)·ETCH 추천·고객 레퍼런스·설치 실적 + OHI Tech 과제별 정리표.
 * FAQ: 옛 4번(공정별 시리즈)·8번(실적 — 출하 수치를 12-07 재수집값으로) + 새 1문항.
 */

const KO: PageCopy = {
  title: "반도체 진공 펌프 — 공정별 드라이 펌프 선정 | Grand Hitek — OHI Tech",
  description:
    "식각·CVD·ALD·이온주입·에피 등 반도체 공정별로 맞는 Grand Hitek 드라이 진공 펌프(GLR·GMR·GHC·GHR)를 응축·부식·분진·열반응·수소 과제와 함께 정리했습니다. 중국 주요 팹의 설치 실적도 확인하세요.",
  keyword: "반도체 진공 펌프",
  keywords: "반도체 진공 펌프, 반도체 드라이 펌프, 식각 진공 펌프, CVD 진공 펌프, ALD 펌프, PECVD 펌프, 이온주입 펌프, MOCVD 펌프, 로드락 펌프, Grand Hitek",
  eyebrow: "SEMICONDUCTOR · 半导体",
  h1: "반도체 공정별 진공 펌프 선정 — 식각·CVD·ALD·이온주입·에피",
  lead: "반도체 공정은 같은 장비라도 응축·부식·분진·열반응·가연성 가스처럼 펌프를 괴롭히는 조건이 공정마다 다릅니다. Grand Hitek은 공정 과제에 맞춰 GLR·GMR·GHC·GHR 네 시리즈를 나눠 권장하고, 중국 주요 팹에서 재주문 실적을 쌓아 왔습니다.",
  labels: {
    sourceNote: "고객사 실적은 Grand Hitek 회사소개서(2025.12) 기준입니다.",
    otherIndustries: "다른 산업",
  },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "반도체 라인의 Grand Hitek",
      paras: [
        "Grand Hitek은 2017년 GHC 시리즈를 개발해 디스플레이와 반도체의 가혹 공정에 들어갔고, 2021년부터 반도체 시장에 본격 진입했습니다. 2025년에는 반도체 전 공정을 다루는 라인업을 갖췄다고 밝히고 있으며, 반도체용 드라이 펌프 누적 출하는 5,000대를 넘었습니다.",
        "회사 자료 기준으로 2025년 중국 본토 반도체 시장 점유율은 15%입니다. 로드락·이송 같은 가벼운 공정부터 식각·이온주입, 분진이 많은 CVD·ALD, 수소를 많이 흘리는 에피까지 공정마다 다른 시리즈를 씁니다.",
        "아래 표에서 공정 이름으로 권장 시리즈를 찾고, 그 공정의 주요 과제(●)를 확인하세요. 같은 공정이라도 팹 크기나 부산물 양에 따라 다른 시리즈가 맞을 수 있어 OHI Tech가 조건을 확인한 뒤 확정합니다.",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-challenge",
      title: "공정 과제별로 먼저 볼 시리즈",
      sub: "공정표와 대응 방안 자료를 과제 기준으로 다시 묶은 OHI Tech 정리표입니다.",
      cols: ["공정 과제", "대표 공정", "먼저 볼 시리즈", "대응 방식"],
      rows: [
        ["응축 — 부산물이 펌프 안에서 굳음", "Metal Etch(AlCl₃) · Coater · LPCVD Nitride", "GMR · GHC", "펌프 온도를 올리고 히팅 재킷·질소 유량으로 응축을 막습니다."],
        ["부식성 가스", "Poly Etch · HDP", "GMR (N 니켈합금 사양)", "니켈합금 소재와 낮은 본체 온도, 질소로 가스 농도를 낮춥니다."],
        ["분진·고체 부산물", "PECVD Oxide · HARP · ALD", "GHC (일체형 클로)", "분진 처리에 강한 클로 구조에 질소 퍼지·파우더 트랩을 함께 씁니다."],
        ["열분해", "PEALD · WCVD · SACVD", "GHC (T·L 온도 사양)", "펌프 내부 가스 온도를 낮추거나 핫 트랩을 둡니다."],
        ["고유량 수소", "MOCVD · Si EPI · SiC EPI", "GHR", "고유량 H₂ 공정을 위해 따로 개발한 시리즈입니다."],
        ["잦은 대기 ↔ 진공 전환", "Load Lock · Transfer · PVD", "GLR", "클린·일반 공정용 루츠. 110 m³/h급 GLR120부터 있습니다."],
      ],
      alt: true,
    },
    { kind: "slot", name: "references" },
    {
      kind: "cards",
      id: "related",
      title: "반도체 라인에서 함께 보는 장비",
      items: [
        { title: "통합 진공 시스템", body: "WCVD·PECVD용 Alioth, 확산·에피·MOCVD용 Phecda처럼 펌프와 배가스 처리를 묶은 기종이 있습니다.", img: { src: `${IMG}/system-alioth.webp`, w: 465, h: 437 }, page: "system" },
        { title: "배가스 처리 장치 GLS", body: "수소 공정용 연소식, PFC 분해용 플라즈마식 등 네 가지 방식의 스크러버입니다.", img: { src: `${IMG}/gls-burn.webp`, w: 339, h: 368 }, page: "abatement" },
        { title: "칠러 GLC", body: "HBM 식각용 초저온부터 고온 CVD·ALD용까지 다섯 모델이 있습니다.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "반도체 공정별로 어떤 시리즈를 선택해야 하나요?",
      a: "Load Lock·Transfer·PVD·Coater는 GLR, IMP Source·Strip/Ashing·Oxide/Poly Etch·HDP는 GMR, ALD·PECVD·LPCVD·SACVD·MOCVD·Metal Etch는 GHC, 고유량 H₂를 쓰는 MOCVD·Si EPI·SiC EPI·HJT는 GHR을 권장합니다. Metal Etch는 6·8인치 팹에서 GMR도 권장됩니다.",
    },
    {
      q: "실제 반도체 팹 적용 실적이 있나요?",
      a: "중국 주요 반도체 고객사로부터 재주문을 받았습니다. 회사소개서 기준으로 CXMT(DRAM)에 800대 이상, HH Group(Logic)에 700대 이상, BYD에 500대 이상이 공급됐고, 고객사별 최장 가동시간은 9,000~23,000시간 이상입니다. 누적 출하는 35,000대(반도체 5,000대 이상)를 넘었고, 2025년 중국 본토 반도체 점유율은 15%입니다.",
    },
    {
      q: "Metal Etch에는 GMR과 GHC 중 무엇을 쓰나요?",
      a: "둘 다 권장 목록에 있습니다. Metal Etch는 AlCl₃ 응축이 주된 과제라 중온 운전으로 응축을 막는 것이 핵심이며, 6·8인치 팹에서는 GMR, 그 밖에는 GHC가 권장됩니다. 팹 크기와 부산물 양을 알려 주시면 OHI Tech가 맞는 쪽을 골라 드립니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "Semiconductor Vacuum Pumps by Process | Grand Hitek",
  description:
    "Grand Hitek dry pumps (GLR, GMR, GHC, GHR) matched to etch, CVD, ALD, implant and epitaxy, with the challenge each process brings and fab install records.",
  keyword: "semiconductor vacuum pump",
  keywords: "semiconductor vacuum pump, semiconductor dry pump, etch vacuum pump, CVD vacuum pump, ALD pump, PECVD pump, ion implant pump, MOCVD pump, load lock pump, Grand Hitek",
  eyebrow: "SEMICONDUCTOR · 半导体",
  h1: "Choosing vacuum pumps by semiconductor process — etch, CVD, ALD, implant and epitaxy",
  lead: "In a fab, the conditions that wear a pump down — condensation, corrosion, powder, thermal reaction and flammable gas — change from one process to the next, even on the same tool. Grand Hitek splits its recommendations across four series, GLR, GMR, GHC and GHR, to match those problems, and has built up repeat orders at major Chinese fabs.",
  labels: {
    sourceNote: "Customer records follow Grand Hitek's company introduction (Dec 2025).",
    otherIndustries: "Other industries",
  },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "Grand Hitek on semiconductor lines",
      paras: [
        "Grand Hitek developed the GHC series in 2017, which took it into harsh display and semiconductor steps, and moved into the semiconductor market in earnest from 2021. By 2025 the company says its lineup covers the full range of semiconductor processes, and more than 5,000 of its dry pumps have shipped for semiconductor use.",
        "Company data put its 2025 share of the semiconductor market in mainland China at 15%. Each process gets its own series: light duty such as load locks and transfer, etch and implant, powder-heavy CVD and ALD, and epitaxy steps that run large hydrogen flows.",
        "Use the table below to find the recommended series by process name and check that process's main challenges (●). The same process can call for a different series depending on fab size or by-product load, so OHI Tech confirms the conditions before finalising a choice.",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-challenge",
      title: "Which series to check first, by process challenge",
      sub: "OHI Tech regrouped the process table and the countermeasure data around the challenge each process presents.",
      cols: ["Process challenge", "Typical processes", "Series to check first", "How it is handled"],
      rows: [
        ["Condensation — by-products solidify inside the pump", "Metal etch (AlCl₃) · coater · LPCVD nitride", "GMR · GHC", "Raise pump temperature and use heating jackets and nitrogen flow to keep by-products in the gas phase."],
        ["Corrosive gases", "Poly etch · HDP", "GMR (N nickel-alloy version)", "Nickel-alloy parts, a cooler pump body and nitrogen dilution."],
        ["Powder and solid by-products", "PECVD oxide · HARP · ALD", "GHC (integrated claw)", "A claw design that tolerates powder, combined with nitrogen purge and powder traps."],
        ["Thermal decomposition", "PEALD · WCVD · SACVD", "GHC (T or L temperature version)", "Lower the gas temperature inside the pump or add a hot trap."],
        ["High hydrogen flow", "MOCVD · Si EPI · SiC EPI", "GHR", "A series developed specifically for high-flow H₂ processes."],
        ["Frequent cycling between atmosphere and vacuum", "Load lock · transfer · PVD", "GLR", "Roots pumps for clean and general duty, starting from the 110 m³/h GLR120."],
      ],
      alt: true,
    },
    { kind: "slot", name: "references" },
    {
      kind: "cards",
      id: "related",
      title: "Equipment to review alongside the pumps",
      items: [
        { title: "Integrated vacuum systems", body: "Platforms that pair pumps with abatement, such as Alioth for WCVD and PECVD or Phecda for diffusion, epitaxy and MOCVD.", img: { src: `${IMG}/system-alioth.webp`, w: 465, h: 437 }, page: "system" },
        { title: "GLS abatement systems", body: "Scrubbers in four routes, including burn-wet for hydrogen steps and plasma-wet for breaking down PFCs.", img: { src: `${IMG}/gls-burn.webp`, w: 339, h: 368 }, page: "abatement" },
        { title: "GLC chillers", body: "Five models, from an ultra-low-temperature unit for HBM etch to a high-temperature unit for CVD and ALD.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "Which series should I choose for each semiconductor process?",
      a: "GLR is recommended for load lock, transfer, PVD and coater; GMR for IMP source, strip/ashing, oxide/poly etch and HDP; GHC for ALD, PECVD, LPCVD, SACVD, MOCVD and metal etch; and GHR for high-flow H₂ processes such as MOCVD, Si EPI, SiC EPI and HJT. GMR is also recommended for metal etch in 6- and 8-inch fabs.",
    },
    {
      q: "Are the pumps proven in production fabs?",
      a: "Grand Hitek has won repeat orders from major Chinese chipmakers. According to its company introduction, more than 800 units went to CXMT (DRAM), more than 700 to HH Group (logic) and more than 500 to BYD, with best running times between 9,000 and over 23,000 hours depending on the customer. Total shipments have passed 35,000 units, over 5,000 of them for semiconductor use, and its 2025 semiconductor share in mainland China was 15%.",
    },
    {
      q: "Should metal etch use GMR or GHC?",
      a: "Both appear in the recommendations. The key problem in metal etch is AlCl₃ condensation, which is handled by running the pump at a medium temperature; GMR is recommended for 6- and 8-inch fabs and GHC otherwise. Tell us your fab size and by-product load and OHI Tech will pick the better fit.",
    },
  ],
};

export const SEMI: L4Page = { ko: KO, en: EN, zh: SEMI_ZH ?? EN, ja: SEMI_JA ?? EN };
