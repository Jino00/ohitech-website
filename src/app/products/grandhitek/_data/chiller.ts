import type { L4Page, PageCopy } from "./types";
import { IMG } from "./legacy";
import { CHILLER_ZH } from "./i18n/chiller.zh";
import { CHILLER_JA } from "./i18n/chiller.ja";

/*
 * /products/grandhitek/chiller — 대표 검색어 «반도체 칠러». 단독 쪽 공개: Jino 승인 2026-12-07 21:28 KST.
 * 사실: content-inventory §5(温控机 GLC — 5개 모델·사양표, 중·영 일치). 안정도 ±0.1℃는 모델마다 표기 상태가 달라 주석으로만 적는다.
 */

const KO: PageCopy = {
  title: "반도체 칠러 GLC 시리즈 — -80 ~ +200 ℃ 온도 컨트롤러 | Grand Hitek",
  description:
    "Grand Hitek GLC 반도체 칠러 다섯 모델(초저온 U9200S, 근접형 P8000S, 혼합형 R6000S, 3채널 C9100T, 초고온 H9200S). 온도 범위·냉각 능력·설치 면적·열매체를 비교하고 온도 구간별로 고르세요.",
  keyword: "반도체 칠러",
  keywords: "반도체 칠러, 칠러, 온도 컨트롤러, 초저온 칠러, 식각 칠러, CVD 칠러, ALD 칠러, HBM 식각 칠러, 3채널 칠러, GLC, Grand Hitek",
  eyebrow: "CHILLERS · 温控机",
  h1: "-80 ℃부터 +200 ℃까지, GLC 반도체 칠러",
  lead: "Grand Hitek GLC 시리즈는 식각·CVD·확산·ALD·이온주입 장비의 온도를 맞추는 칠러(온도 컨트롤러)입니다. 초저온·근접형·혼합형·3채널·초고온 다섯 모델이 -80 ℃에서 +200 ℃까지 구간을 나눠 맡고, 높은 에너지 효율·작은 설치 면적·이상 징후 예측·안전 보호를 설계 원칙으로 삼았습니다.",
  labels: {
    specTitle: "모델별 사양",
    specSub: "다섯 모델의 온도 범위, 냉각·가열 능력, 설치 면적, 열매체, 차단기, 크기, 무게입니다.",
    specCols: "모델|온도 범위|능력|설치 면적|열매체|차단기|크기 (mm)|무게",
    specNote: "출처: Grand Hitek GLC 사양 자료(중문·영문 일치). 온도 안정도는 ±0.1 ℃이며, U9200S·R6000S·C9100T·H9200S는 대기 상태, P8000S는 공정 운전 상태 기준입니다. H9200S·U9200S·R6000S 전원은 3상 AC 208 V, 50/60 Hz. 제어 모드와 원격 인터페이스는 선택 사양입니다.",
  },
  blocks: [
    {
      kind: "cards",
      id: "models",
      title: "다섯 모델",
      cols: 3,
      items: [
        {
          title: "GLC-U9200S 초저온",
          tag: "-80 ~ +50 ℃",
          body: "-70 ℃에서 냉각 능력 5,000 W. HBM 식각처럼 아주 낮은 온도가 필요한 공정용입니다.",
          points: ["V-I 냉동 구조로 효율 20% 향상, 에너지 최대 15% 절감", "결빙을 미리 예측", "설치 면적 0.56 ㎡"],
        },
        {
          title: "GLC-P8000S 근접 열교환형",
          tag: "+30 ~ +90 ℃",
          body: "+50 ℃에서 5,000 W. 공정 챔버 바로 아래에 두는 소형으로 CVD·ALD·PVD용입니다.",
          points: ["BLDC 모터와 인버터로 불필요한 전력 최대 20% 절감", "설치 면적 0.09 ㎡", "제어 밸브 이상·열교환기 막힘 예측"],
        },
        {
          title: "GLC-R6000S 혼합형",
          tag: "-20 ~ +60 ℃",
          body: "-20 ℃에서 4,000 W. 식각·확산·이온주입 공정용입니다.",
          points: ["이중 순환 열교환으로 종합 에너지 30% 절감", "설치 면적 0.38 ㎡, 기존 대비 20% 작음"],
        },
        {
          title: "GLC-C9100T 3채널 혼합형",
          tag: "-20 ~ +170 ℃",
          body: "채널 세 개의 온도를 각각 따로 제어해, 식각 챔버의 아래·위·옆벽처럼 여러 지점을 한 대로 맞춥니다.",
          points: ["CH-1 -20 ~ +60 ℃ · 15,000 W(-20 ℃)", "CH-2·3 +30 ~ +170 ℃ · 각 20,000 W(+80 ℃)", "균형 유체 구조로 냉매 증발량을 줄임"],
        },
        {
          title: "GLC-H9200S 초고온",
          tag: "-30 ~ +200 ℃",
          body: "+150 ℃에서 20,000 W. 고온 CVD·ALD 공정용입니다.",
          points: ["다단 열교환 구조", "운전 에너지 30% 절감", "설치 면적 0.28 ㎡, 동급 대비 20% 작음"],
        },
        {
          title: "공통 설계 원칙",
          tag: "GLC SERIES",
          img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 },
          body: "에너지 효율, 공간 절약, 이상 징후 예측, 안전 보호를 함께 고려했고 설치 형태를 여러 가지로 고를 수 있습니다.",
        },
      ],
    },
    {
      kind: "table",
      id: "choose",
      title: "필요한 온도로 모델 고르기",
      sub: "공정 온도 구간에서 출발해 먼저 볼 모델을 짚은 OHI Tech 선정표입니다.",
      cols: ["필요한 온도·조건", "먼저 볼 모델", "대표 공정"],
      rows: [
        ["-80 ~ -20 ℃의 초저온", "GLC-U9200S", "HBM 식각 등 저온 식각"],
        ["-20 ~ +60 ℃, 에너지 절감 중시", "GLC-R6000S", "식각 · 확산 · 이온주입"],
        ["+30 ~ +90 ℃, 챔버 바로 아래 설치", "GLC-P8000S", "CVD · ALD · PVD"],
        ["한 챔버의 여러 지점을 각각 제어", "GLC-C9100T", "식각 챔버 하부 · 상부 · 측벽"],
        ["+150 ~ +200 ℃의 고온", "GLC-H9200S", "고온 CVD · ALD"],
      ],
      alt: true,
    },
    { kind: "slot", name: "specs" },
    {
      kind: "prose",
      id: "checklist",
      title: "칠러를 고를 때 확인할 것",
      paras: [
        "먼저 공정이 요구하는 온도와, 그 온도에서 필요한 냉각·가열 능력을 확인합니다. 칠러의 능력은 온도에 따라 달라지므로 사양표의 능력은 «몇 ℃에서»를 함께 봐야 합니다. 예를 들어 U9200S는 -70 ℃에서, H9200S는 +150 ℃에서 잰 값입니다.",
        "열매체도 모델마다 다릅니다(HFE-7200, FC-40, HT-170, HT-270). 기존 장비와 같은 열매체를 써야 하는지, 칠러를 서브팹에 둘지 챔버 바로 아래에 둘지, 전원 차단기 용량이 얼마인지도 함께 정해야 합니다.",
        "공정 이름과 목표 온도, 열부하, 설치 위치, 전원 조건을 알려 주시면 OHI Tech가 모델과 구성을 정리해 견적과 함께 보내 드립니다.",
      ],
    },
    {
      kind: "cards",
      id: "related",
      title: "함께 보는 장비",
      items: [
        { title: "통합 진공 시스템 Merak", body: "2단 다중 펌프 시스템에 칠러·트랩 모듈을 함께 넣을 수 있습니다.", img: { src: `${IMG}/system-merak.webp`, w: 560, h: 557 }, page: "system" },
        { title: "배가스 처리 장치 GLS", body: "공정 배기가스를 처리하는 네 가지 방식의 스크러버입니다.", img: { src: `${IMG}/gls-plasma.webp`, w: 339, h: 368 }, page: "abatement" },
        { title: "반도체 공정별 펌프 선정", body: "식각·CVD·ALD 공정에 맞는 드라이 펌프를 과제별로 정리했습니다.", img: { src: `${IMG}/industry-semiconductor.webp`, w: 800, h: 400 }, page: "semi" },
      ],
      alt: true,
    },
  ],
  faq: [
    {
      q: "GLC 칠러는 어떤 온도 범위를 다루나요?",
      a: "다섯 모델이 -80 ℃부터 +200 ℃까지 나눠 맡습니다. U9200S -80~+50 ℃, R6000S -20~+60 ℃, P8000S +30~+90 ℃, C9100T -20~+170 ℃(3채널), H9200S -30~+200 ℃입니다.",
    },
    {
      q: "챔버 가까이에 둘 수 있는 모델이 있나요?",
      a: "GLC-P8000S는 공정 챔버 바로 아래에 두는 근접 열교환형으로 설치 면적이 0.09 ㎡입니다. +30~+90 ℃ 구간의 CVD·ALD·PVD 공정용이며 +50 ℃에서 5,000 W 능력을 냅니다.",
    },
    {
      q: "한 대로 여러 지점의 온도를 제어할 수 있나요?",
      a: "GLC-C9100T는 채널 세 개를 각각 독립 제어합니다. 식각 챔버의 하부·상부·측벽처럼 온도가 다른 여러 지점을 한 대로 맞출 수 있고, CH-1은 -20~+60 ℃, CH-2·3은 +30~+170 ℃입니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "Semiconductor Chillers GLC, -80 to +200 ℃ | Grand Hitek",
  description:
    "Five Grand Hitek GLC semiconductor chillers from -80 ℃ to +200 ℃: ultra-low, close-coupled, hybrid, three-channel and high-temperature models compared.",
  keyword: "semiconductor chiller",
  keywords: "semiconductor chiller, process chiller, temperature control unit, ultra low temperature chiller, etch chiller, CVD chiller, ALD chiller, HBM etch chiller, multi-channel chiller, GLC, Grand Hitek",
  eyebrow: "CHILLERS · 温控机",
  h1: "GLC semiconductor chillers from -80 ℃ to +200 ℃",
  lead: "Grand Hitek's GLC series are chillers (temperature control units) that hold etch, CVD, diffusion, ALD and implant tools at temperature. Five models — ultra-low, close-coupled, hybrid, three-channel and high-temperature — split the band from -80 ℃ to +200 ℃, designed around energy efficiency, a small footprint, early warning of faults and safety protection.",
  labels: {
    specTitle: "Specifications by model",
    specSub: "Temperature range, cooling or heating capacity, footprint, heat-transfer fluid, breaker, size and weight for the five models.",
    specCols: "Model|Temperature range|Capacity|Footprint|Fluid|Breaker|Size (mm)|Weight",
    specNote: "Source: Grand Hitek GLC specification data (Chinese and English versions match). Temperature stability is ±0.1 ℃, measured at standby for U9200S, R6000S, C9100T and H9200S and during process operation for P8000S. H9200S, U9200S and R6000S run on three-phase 208 V AC, 50/60 Hz. Control modes and remote interfaces are optional.",
  },
  blocks: [
    {
      kind: "cards",
      id: "models",
      title: "The five models",
      cols: 3,
      items: [
        {
          title: "GLC-U9200S ultra-low temperature",
          tag: "-80 ~ +50 ℃",
          body: "5,000 W of cooling at -70 ℃, for steps such as HBM etch that need very low temperatures.",
          points: ["V-I refrigeration architecture: 20% higher efficiency, up to 15% energy saving", "Predicts icing before it happens", "Footprint 0.56 ㎡"],
        },
        {
          title: "GLC-P8000S close-coupled heat exchanger",
          tag: "+30 ~ +90 ℃",
          body: "5,000 W at +50 ℃. A compact unit that sits directly under the process chamber, for CVD, ALD and PVD.",
          points: ["BLDC motor with inverter cuts wasted power by up to 20%", "Footprint 0.09 ㎡", "Predicts control-valve faults and heat-exchanger clogging"],
        },
        {
          title: "GLC-R6000S hybrid",
          tag: "-20 ~ +60 ℃",
          body: "4,000 W at -20 ℃, for etch, diffusion and implant steps.",
          points: ["Dual-loop heat exchange: 30% lower overall energy", "Footprint 0.38 ㎡, 20% smaller than before"],
        },
        {
          title: "GLC-C9100T three-channel hybrid",
          tag: "-20 ~ +170 ℃",
          body: "Three independently controlled channels hold several points — such as the bottom, top and side walls of an etch chamber — with one unit.",
          points: ["CH-1 -20 ~ +60 ℃ · 15,000 W at -20 ℃", "CH-2 and CH-3 +30 ~ +170 ℃ · 20,000 W each at +80 ℃", "Balanced-flow design reduces refrigerant evaporation"],
        },
        {
          title: "GLC-H9200S high temperature",
          tag: "-30 ~ +200 ℃",
          body: "20,000 W at +150 ℃, for high-temperature CVD and ALD.",
          points: ["Cascade heat exchange", "30% lower running energy", "Footprint 0.28 ㎡, 20% smaller than comparable units"],
        },
        {
          title: "Shared design principles",
          tag: "GLC SERIES",
          img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 },
          body: "Energy efficiency, compact use of space, early fault warning and safety protection, with several installation formats to choose from.",
        },
      ],
    },
    {
      kind: "table",
      id: "choose",
      title: "Choosing a model by temperature",
      sub: "OHI Tech's selection table, starting from the temperature band your process needs.",
      cols: ["Temperature or condition", "Model to check first", "Typical processes"],
      rows: [
        ["Ultra-low, -80 to -20 ℃", "GLC-U9200S", "Low-temperature etch such as HBM"],
        ["-20 to +60 ℃ with an eye on energy", "GLC-R6000S", "Etch · diffusion · implant"],
        ["+30 to +90 ℃, mounted right under the chamber", "GLC-P8000S", "CVD · ALD · PVD"],
        ["Separate control of several points on one chamber", "GLC-C9100T", "Etch chamber bottom, top and side walls"],
        ["High temperature, +150 to +200 ℃", "GLC-H9200S", "High-temperature CVD · ALD"],
      ],
      alt: true,
    },
    { kind: "slot", name: "specs" },
    {
      kind: "prose",
      id: "checklist",
      title: "What to check when choosing a chiller",
      paras: [
        "Start with the temperature the process needs and the cooling or heating capacity required at that temperature. Capacity changes with temperature, so read each rating together with the temperature it was measured at: the U9200S figure is at -70 ℃ and the H9200S figure at +150 ℃.",
        "Heat-transfer fluids also differ by model (HFE-7200, FC-40, HT-170, HT-270). Decide whether you must match the fluid already used on your tools, whether the chiller will sit in the subfab or directly under the chamber, and what breaker capacity is available.",
        "Send us the process name, target temperature, heat load, installation location and power conditions, and OHI Tech will set out the model and configuration and return them with a quotation.",
      ],
    },
    {
      kind: "cards",
      id: "related",
      title: "Equipment used alongside",
      items: [
        { title: "Merak integrated system", body: "The two-deck multi-pump system can hold chiller and trap modules in the same frame.", img: { src: `${IMG}/system-merak.webp`, w: 560, h: 557 }, page: "system" },
        { title: "GLS abatement systems", body: "Scrubbers in four routes for treating process exhaust.", img: { src: `${IMG}/gls-plasma.webp`, w: 339, h: 368 }, page: "abatement" },
        { title: "Pump selection by semiconductor process", body: "Dry pumps for etch, CVD and ALD, organised by process challenge.", img: { src: `${IMG}/industry-semiconductor.webp`, w: 800, h: 400 }, page: "semi" },
      ],
      alt: true,
    },
  ],
  faq: [
    {
      q: "What temperature range do GLC chillers cover?",
      a: "Five models share the band from -80 ℃ to +200 ℃: U9200S -80 to +50 ℃, R6000S -20 to +60 ℃, P8000S +30 to +90 ℃, C9100T -20 to +170 ℃ across three channels, and H9200S -30 to +200 ℃.",
    },
    {
      q: "Is there a model that can sit close to the chamber?",
      a: "The GLC-P8000S is a close-coupled heat exchanger that sits directly under the process chamber and occupies 0.09 ㎡. It covers +30 to +90 ℃ for CVD, ALD and PVD and delivers 5,000 W at +50 ℃.",
    },
    {
      q: "Can one unit control temperature at several points?",
      a: "The GLC-C9100T controls three channels independently, so one unit can hold different temperatures at several points such as the bottom, top and side walls of an etch chamber. CH-1 covers -20 to +60 ℃ and CH-2 and CH-3 cover +30 to +170 ℃.",
    },
  ],
};

export const CHILLER: L4Page = { ko: KO, en: EN, zh: CHILLER_ZH ?? EN, ja: CHILLER_JA ?? EN };
