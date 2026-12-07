import type { L4Page, PageCopy } from "./types";
import { IMG } from "./legacy";
import { ABATEMENT_ZH } from "./i18n/abatement.zh";
import { ABATEMENT_JA } from "./i18n/abatement.ja";

/*
 * /products/grandhitek/abatement — 대표 검색어 «반도체 스크러버». 단독 쪽 공개: Jino 승인 2026-12-07 21:28 KST.
 * 사실: content-inventory §4(尾气处理设备 GLS — 4개 노선·핵심 장점·사양 일부, 중·영 일치). 유틸리티 개별 수치는 열 정렬이 깨져 싣지 않는다.
 * 이미지: 제조사 상세 페이지(ProductDetail/44)를 브라우저로 열어 저장한 4개 노선 사진(gls-*.webp).
 */

const KO: PageCopy = {
  title: "반도체 스크러버(배가스 처리 장치) GLS 시리즈 | Grand Hitek — OHI Tech",
  description:
    "Grand Hitek GLS 배가스 처리 장치(스크러버): 전기 가열 수세식·연소 수세식·플라즈마 수세식·촉매 복합식 네 방식의 운전 온도와 처리 유량, 맞는 가스와 공정을 비교합니다. 한 대 설치 면적 0.80 ㎡.",
  keyword: "반도체 스크러버",
  keywords: "반도체 스크러버, 배가스 처리 장치, 스크러버, 버닝 스크러버, 플라즈마 스크러버, 히트 웻 스크러버, PFC 분해, 수소 배가스 처리, 촉매 스크러버, GLS, Grand Hitek",
  eyebrow: "ABATEMENT · 尾气处理设备",
  h1: "공정 배기가스를 정화하는 GLS 배가스 처리 장치(스크러버)",
  lead: "Grand Hitek GLS 시리즈는 반도체 공정의 배기가스를 처리하는 스크러버입니다. 전기 가열·연소·플라즈마·촉매 복합 네 가지 방식을 같은 규격의 함체에 담아 공정 가스의 성격에 맞춰 방식을 고를 수 있고, 같은 회사의 드라이 펌프·통합 시스템과 묶어 «진공 배기 + 배가스 처리»를 한 번에 구성할 수 있습니다.",
  labels: {
    cmpTitle: "네 방식 비교",
    cmpSub: "방식마다 열원과 운전 온도, 처리 유량, 맞는 가스가 다릅니다. 사양표를 바탕으로 OHI Tech가 정리했습니다.",
    cmpCols: "방식|모델|운전 온도|처리 유량|흡기 포트|전원|맞는 가스·공정",
    cmpNote: "출처: Grand Hitek GLS 사양 자료(중문·영문 일치). 연소식 처리 유량은 정격 600 slm, 최대 1,200 slm입니다. 전원은 모두 3상 208 V AC, 50/60 Hz입니다.",
  },
  lists: {
    routeName: ["전기 가열 수세식 (Heat-Wet)", "연소 수세식 (Burn-Wet)", "플라즈마 수세식 (Plasma-Wet)", "촉매 복합식 (Catalyst Hybrid)"],
    routeFit: ["W-CVD 등 · 연료 없이 처리", "수소 등 가연성 가스가 많은 CVD · 확산 · 에피", "NF₃ 같은 과불화합물(PFC) — PECVD · 식각", "후단 열원 부하·에너지·부산물을 줄이고 싶을 때"],
  },
  blocks: [
    {
      kind: "cards",
      id: "routes",
      title: "네 가지 처리 방식",
      sub: "네 방식 모두 1,000 × 800 × 1,981 mm 함체에 들어갑니다.",
      cols: 4,
      items: [
        {
          title: "GLS-H1200Si 전기 가열 수세식",
          tag: "HEAT-WET",
          img: { src: `${IMG}/gls-heat.webp`, w: 340, h: 368 },
          body: "전기 히터로 850–1,050 ℃까지 가열해 분해한 뒤 물로 씻어 냅니다. 정격 1,200 LPM, W-CVD 같은 공정에 맞습니다.",
          points: ["불꽃 없이 가열하므로 LNG 연료가 필요 없습니다.", "가열 모듈과 습식 소모품을 따로 관리합니다.", "온도·수위·누설을 감시하고 이상 시 연동 보호합니다."],
        },
        {
          title: "GLS-B1200Si 연소 수세식",
          tag: "BURN-WET",
          img: { src: `${IMG}/gls-burn.webp`, w: 339, h: 368 },
          body: "수소처럼 타거나 폭발하기 쉬운 가스를 쓰는 고위험 공정용입니다. 최고 화염 온도 1,600 ℃, 수소 300 slm을 안정적으로 처리합니다.",
          points: ["정격 600 slm, 최대 1,200 slm", "고속 선회 방식으로 가스를 들여 태웁니다.", "화염·압력·유량·누설을 겹겹이 감시하고, 고장은 확인 후 수동으로 복귀합니다."],
        },
        {
          title: "GLS-P1200Si 플라즈마 수세식",
          tag: "PLASMA-WET",
          img: { src: `${IMG}/gls-plasma.webp`, w: 339, h: 368 },
          body: "DC 플라즈마 영역이 최고 10,000 ℃에 이르러 NF₃ 같은 과불화합물(PFC)을 분해합니다. 정격 1,200 slm, PECVD·식각용입니다.",
          points: ["전력 하나로 운전해 연료 가스가 필요 없습니다.", "이상이 생기면 자동으로 냉각하고 퍼지합니다."],
        },
        {
          title: "촉매 복합식",
          tag: "CATALYST HYBRID",
          img: { src: `${IMG}/gls-catalyst.webp`, w: 340, h: 368 },
          body: "촉매로 먼저 처리한 뒤 열원으로 마무리하는 복합 방식입니다. 운전 온도 750 ℃, 정격 1,200 slm.",
          points: ["후단 열원의 부하와 에너지, 부산물을 줄입니다.", "열원은 전기와 연료 가운데 고를 수 있습니다.", "촉매가 비활성화되거나 이상이 생기면 보호 동작이 걸립니다."],
        },
      ],
    },
    { kind: "slot", name: "compare" },
    {
      kind: "table",
      id: "choose",
      title: "배기가스 성격으로 방식 고르기",
      sub: "공정 가스의 성격에서 출발해 먼저 검토할 방식을 짚은 OHI Tech 선정표입니다.",
      cols: ["배기가스 성격", "먼저 볼 방식", "이유"],
      rows: [
        ["수소·실란 등 가연성 가스가 많음", "연소 수세식", "최고 1,600 ℃ 화염, 수소 300 slm을 안정적으로 처리"],
        ["NF₃ 같은 과불화합물(PFC)", "플라즈마 수세식", "최고 10,000 ℃ 플라즈마로 분해"],
        ["연료 배관 없이 운전하고 싶음", "전기 가열 수세식 · 플라즈마 수세식", "LNG 등 연료 가스가 필요 없음"],
        ["후단 에너지·부산물을 줄이고 싶음", "촉매 복합식", "촉매 전처리로 열원 부하를 낮춤"],
        ["부식성·일반 공정 가스", "공정 조건 확인 후 결정", "가스 조성과 유량에 따라 달라짐"],
      ],
      alt: true,
    },
    {
      kind: "cards",
      id: "common",
      title: "네 방식의 공통점",
      cols: 4,
      items: [
        { title: "설치 면적 0.80 ㎡", body: "함체를 1,000 × 800 × 1,981 mm 하나로 맞춰 방식을 바꿔도 배치가 같습니다." },
        { title: "반도체 안전 규범", body: "반도체 공장의 안전 규범에 맞춰 설계하고, 단계별 안전 보호를 둡니다." },
        { title: "가스 전반 대응", body: "일반 가스, 수소 함유, 부식성, PFC 배기가스까지 방식을 골라 다룹니다." },
        { title: "항목별 관리", body: "에너지와 소모품을 항목별로 나눠 관리해 운전 비용을 파악하기 쉽습니다." },
      ],
    },
    {
      kind: "prose",
      id: "install",
      title: "설치 전에 확인할 것",
      paras: [
        "흡기 포트는 전기 가열식이 KF40 4개(예비 2개 추가), 연소식·플라즈마식·촉매 복합식이 NW40 6개이며, 바이패스는 NW40입니다. 전원은 3상 208 V에 방식별 전류가 다르고(전기 가열 60 A, 연소 20 A, 플라즈마 100 A, 촉매 복합 20–100 A), 배수는 DN15 UPVC입니다.",
        "함체 배기와 산성 배기 조건, 질소·압축 공기·냉각수 같은 유틸리티 사용량은 방식마다 다릅니다. 공정 가스 조성과 유량, 연결할 진공 펌프 대수를 알려 주시면 OHI Tech가 방식과 유틸리티 조건을 표로 정리해 견적과 함께 드립니다.",
      ],
    },
    {
      kind: "cards",
      id: "related",
      title: "함께 보는 장비",
      items: [
        { title: "통합 진공 시스템", body: "Alioth·Phecda는 진공 펌프와 배가스 처리를 한 프레임에 묶은 기종입니다.", img: { src: `${IMG}/system-phecda.webp`, w: 313, h: 311 }, page: "system" },
        { title: "드라이 진공 펌프", body: "스크러버 앞단에서 공정 가스를 배기하는 드라이 펌프 시리즈의 사양표입니다.", img: { src: `${IMG}/ghc.webp`, w: 575, h: 640 }, page: "dry" },
        { title: "칠러 GLC", body: "식각·CVD·ALD 장비의 온도를 맞추는 다섯 모델입니다.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
      ],
      alt: true,
    },
  ],
  faq: [
    {
      q: "스크러버 방식은 어떻게 고르나요?",
      a: "배기가스의 성격으로 고릅니다. 수소·실란처럼 가연성 가스가 많으면 연소 수세식(GLS-B1200Si), NF₃ 같은 PFC를 분해해야 하면 플라즈마 수세식(GLS-P1200Si), 연료 없이 W-CVD 등을 처리하려면 전기 가열 수세식(GLS-H1200Si), 후단 에너지와 부산물을 줄이려면 촉매 복합식이 먼저 검토 대상입니다.",
    },
    {
      q: "연료 가스 없이 쓸 수 있는 방식이 있나요?",
      a: "전기 가열 수세식은 불꽃 없이 전기로 가열해 LNG 연료가 필요 없고, 플라즈마 수세식은 전력 하나로 운전합니다. 촉매 복합식은 열원을 전기와 연료 중에서 고를 수 있습니다.",
    },
    {
      q: "설치 공간은 얼마나 필요한가요?",
      a: "네 방식 모두 함체가 1,000 × 800 × 1,981 mm로 같고, 한 대 설치 면적은 0.80 ㎡입니다. 방식을 바꿔도 배치를 다시 그릴 필요가 적습니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "Semiconductor Scrubbers — GLS Abatement | Grand Hitek",
  description:
    "Grand Hitek GLS scrubbers in four routes — heat-wet, burn-wet, plasma-wet and catalyst hybrid — compared by temperature, flow and suitable gases. 0.80 ㎡ each.",
  keyword: "semiconductor scrubber",
  keywords: "semiconductor scrubber, abatement system, exhaust gas abatement, burn wet scrubber, plasma scrubber, heat wet scrubber, PFC abatement, hydrogen abatement, catalytic scrubber, GLS, Grand Hitek",
  eyebrow: "ABATEMENT · 尾气处理设备",
  h1: "GLS abatement systems (scrubbers) that clean process exhaust",
  lead: "Grand Hitek's GLS series are scrubbers that treat exhaust from semiconductor processes. Four treatment routes — electric heat, burn, plasma and catalyst hybrid — share one cabinet size, so you choose the route by the nature of your process gas. Paired with the same maker's dry pumps and integrated systems, they let you build pumping and abatement as one package.",
  labels: {
    cmpTitle: "The four routes compared",
    cmpSub: "Heat source, operating temperature, treatment flow and suitable gases differ by route. OHI Tech compiled this from the specification data.",
    cmpCols: "Route|Model|Operating temperature|Treatment flow|Inlet ports|Power supply|Suitable gases and processes",
    cmpNote: "Source: Grand Hitek GLS specification data (Chinese and English versions match). The burn-wet unit is rated at 600 slm with a maximum of 1,200 slm. All routes run on three-phase 208 V AC, 50/60 Hz.",
  },
  lists: {
    routeName: ["Heat-wet (electric heating)", "Burn-wet (combustion)", "Plasma-wet", "Catalyst hybrid"],
    routeFit: ["W-CVD and similar · no fuel needed", "CVD, diffusion and epitaxy with lots of hydrogen or other flammables", "PFCs such as NF₃ — PECVD and etch", "When you want less load, energy and by-product at the final heat stage"],
  },
  blocks: [
    {
      kind: "cards",
      id: "routes",
      title: "Four treatment routes",
      sub: "All four routes fit the same 1,000 × 800 × 1,981 mm cabinet.",
      cols: 4,
      items: [
        {
          title: "GLS-H1200Si heat-wet",
          tag: "HEAT-WET",
          img: { src: `${IMG}/gls-heat.webp`, w: 340, h: 368 },
          body: "Electric heaters bring the gas to 850–1,050 ℃ to break it down, then a water stage washes it. Rated at 1,200 LPM and suited to steps such as W-CVD.",
          points: ["Flameless heating means no LNG fuel supply.", "Heating modules and wet consumables are managed separately.", "Temperature, water level and leaks are monitored with interlocked protection."],
        },
        {
          title: "GLS-B1200Si burn-wet",
          tag: "BURN-WET",
          img: { src: `${IMG}/gls-burn.webp`, w: 339, h: 368 },
          body: "Built for high-risk steps that use flammable or explosive gases such as hydrogen. Peak flame temperature is 1,600 ℃, and it handles 300 slm of hydrogen steadily.",
          points: ["Rated at 600 slm, up to 1,200 slm", "Gas enters through a high-speed swirl inlet for combustion.", "Flame, pressure, flow and leaks are monitored in layers; after a fault the unit is reset by hand once checked."],
        },
        {
          title: "GLS-P1200Si plasma-wet",
          tag: "PLASMA-WET",
          img: { src: `${IMG}/gls-plasma.webp`, w: 339, h: 368 },
          body: "A DC plasma zone reaching 10,000 ℃ breaks down perfluorinated compounds (PFCs) such as NF₃. Rated at 1,200 slm for PECVD and etch.",
          points: ["Runs on electricity alone, so no fuel gas is required.", "On an abnormal condition it cools and purges automatically."],
        },
        {
          title: "Catalyst hybrid",
          tag: "CATALYST HYBRID",
          img: { src: `${IMG}/gls-catalyst.webp`, w: 340, h: 368 },
          body: "A combined route that treats gas over a catalyst first and finishes with a heat source. Operating temperature 750 ℃, rated at 1,200 slm.",
          points: ["Reduces the load, energy use and by-products of the final heat stage.", "The heat source can be electric or fuel-fired.", "Protection triggers if the catalyst deactivates or a fault occurs."],
        },
      ],
    },
    { kind: "slot", name: "compare" },
    {
      kind: "table",
      id: "choose",
      title: "Choosing a route by exhaust type",
      sub: "OHI Tech's selection table, starting from the character of the process gas.",
      cols: ["Exhaust character", "Route to check first", "Why"],
      rows: [
        ["Large amounts of hydrogen, silane or other flammables", "Burn-wet", "1,600 ℃ flame handles 300 slm of hydrogen steadily"],
        ["PFCs such as NF₃", "Plasma-wet", "A plasma zone up to 10,000 ℃ breaks them down"],
        ["You want to run without a fuel line", "Heat-wet · plasma-wet", "No LNG or other fuel gas required"],
        ["You want to cut energy and by-product at the final stage", "Catalyst hybrid", "Catalytic pre-treatment lowers the heat-stage load"],
        ["Corrosive or general process gases", "Decided after reviewing conditions", "Depends on gas composition and flow"],
      ],
      alt: true,
    },
    {
      kind: "cards",
      id: "common",
      title: "What the four routes share",
      cols: 4,
      items: [
        { title: "0.80 ㎡ footprint", body: "A single 1,000 × 800 × 1,981 mm cabinet means the layout stays the same whichever route you choose." },
        { title: "Semiconductor safety rules", body: "Designed to semiconductor plant safety requirements, with protection in stages." },
        { title: "Broad gas coverage", body: "General gases, hydrogen-bearing, corrosive and PFC exhaust are all covered by choosing the route." },
        { title: "Itemised management", body: "Energy and consumables are tracked item by item, so running costs are easy to follow." },
      ],
    },
    {
      kind: "prose",
      id: "install",
      title: "What to check before installation",
      paras: [
        "Inlets are four KF40 ports (plus two spares) on the heat-wet unit and six NW40 ports on the burn-wet, plasma-wet and catalyst-hybrid units, with an NW40 bypass. Power is three-phase 208 V with a current rating that depends on the route (60 A heat-wet, 20 A burn-wet, 100 A plasma-wet, 20–100 A catalyst hybrid), and the drain is DN15 UPVC.",
        "Cabinet exhaust and acid exhaust conditions, and the consumption of nitrogen, compressed air and cooling water, vary by route. Send us your gas composition and flow and the number of vacuum pumps to connect, and OHI Tech will tabulate the route and utility conditions and return them with a quotation.",
      ],
    },
    {
      kind: "cards",
      id: "related",
      title: "Equipment used alongside",
      items: [
        { title: "Integrated vacuum systems", body: "Alioth and Phecda put vacuum pumps and abatement in one frame.", img: { src: `${IMG}/system-phecda.webp`, w: 313, h: 311 }, page: "system" },
        { title: "Dry vacuum pumps", body: "Specification tables for the dry pumps that exhaust process gas ahead of the scrubber.", img: { src: `${IMG}/ghc.webp`, w: 575, h: 640 }, page: "dry" },
        { title: "GLC chillers", body: "Five models that hold etch, CVD and ALD tools at temperature.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
      ],
      alt: true,
    },
  ],
  faq: [
    {
      q: "How do I choose a scrubber route?",
      a: "Start from the exhaust. With lots of hydrogen, silane or other flammables, look first at burn-wet (GLS-B1200Si); to destroy PFCs such as NF₃, plasma-wet (GLS-P1200Si); to treat W-CVD exhaust without fuel, heat-wet (GLS-H1200Si); and to reduce energy and by-products at the final stage, the catalyst hybrid.",
    },
    {
      q: "Is there a route that needs no fuel gas?",
      a: "Heat-wet uses flameless electric heating and needs no LNG, and plasma-wet runs on electricity alone. The catalyst hybrid lets you choose an electric or fuel-fired heat source.",
    },
    {
      q: "How much floor space does a unit need?",
      a: "All four routes share a 1,000 × 800 × 1,981 mm cabinet, so one unit occupies 0.80 ㎡. Switching routes rarely means redrawing the layout.",
    },
  ],
};

export const ABATEMENT: L4Page = { ko: KO, en: EN, zh: ABATEMENT_ZH ?? EN, ja: ABATEMENT_JA ?? EN };
