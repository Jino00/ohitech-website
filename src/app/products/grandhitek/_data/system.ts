import type { L4Page, PageCopy } from "./types";
import { IMG } from "./legacy";
import { SYSTEM_ZH } from "./i18n/system.zh";
import { SYSTEM_JA } from "./i18n/system.ja";

/*
 * /products/grandhitek/integrated-system — 대표 검색어 «통합 진공 시스템».
 * 사실: content-inventory §2(Phecda·Merak·Alioth·Mizar·Megrez), 회사소개서(Alioth 수치).
 * 싣지 않음: Merak 설치 면적 50%(영문판 오역으로 불일치표 #7), Megrez 최대 배기속도 7,000 m³/h([주의]).
 */

const KO: PageCopy = {
  title: "통합 진공 시스템 Mizar·Merak·Alioth·Phecda·Megrez | Grand Hitek",
  description:
    "Grand Hitek 통합 진공 시스템 5종 비교. 드라이 펌프에 부스터·배가스 처리·플라즈마 장치를 묶어 배관 연결점과 설치 면적을 줄입니다. 기종별 구성, 대상 공정, SEMI 인증, Mizar·Megrez 사양을 정리했습니다.",
  keyword: "통합 진공 시스템",
  keywords: "통합 진공 시스템, 진공 시스템 일체형, 다중 펌프 시스템, 적층형 진공 펌프, Mizar, Merak, Alioth, Phecda, Megrez, Grand Hitek, 集成一体机",
  eyebrow: "INTEGRATED VACUUM SYSTEMS · 集成一体机",
  h1: "펌프와 처리 장치를 한 프레임에 담은 통합 진공 시스템",
  lead: "Grand Hitek 통합 진공 시스템은 드라이 펌프에 부스터, 배가스 처리 장치, 플라즈마 장치를 묶은 다섯 기종입니다. 장비마다 따로 놓던 펌프와 처리 장치를 한 프레임으로 합쳐 배관 연결점과 설치 면적, 설치 시간을 줄이는 것이 목적이며, 기종 이름은 북두칠성의 별에서 따왔습니다.",
  labels: {
    figureNote: "(회사소개서 기준)",
    specTitle: "Mizar · Megrez 사양",
    specSub: "사양표가 공개된 두 기종입니다. 나머지 세 기종은 공정 조건에 맞춰 구성하므로 문의 시 사양을 안내합니다.",
    specItem: "항목",
    specNote: "«—»는 자료에서 확인되지 않았거나 자료끼리 값이 맞지 않아 싣지 않은 칸입니다.",
  },
  lists: { specRows: ["구성", "최대 배기속도", "극한 진공", "흡기 / 배기", "전력", "전원", "냉각수", "질소(N₂)", "소음", "무게", "크기 L×W×H"] },
  blocks: [
    {
      kind: "table",
      id: "compare",
      title: "다섯 기종 한눈에 비교",
      sub: "구성과 대상 공정으로 먼저 후보를 좁히는 OHI Tech 비교표입니다.",
      cols: ["기종", "구성", "대상 공정", "안전 인증", "핵심 포인트"],
      rows: [
        ["Phecda 天玑", "단일 펌프 + 배가스 처리 장치", "Diffusion · EPI · MOCVD", "SEMI S2 · S6 · S8 · F47", "역화 방지 설계, 에너지성 가스 실시간 감시, 함체 방폭"],
        ["Merak 天璇", "2단 적층, 진공 펌프 최대 8대 + 칠러·트랩 모듈", "식각 · PVD, WN ALD와 SiO₂ 분진 공정", "SEMI S2 · S22 · F47, 8급 지진 대응", "물·전기·가스 분배 패널 일체화, 공장 사전 조립"],
        ["Alioth 玉衡", "다중 펌프 + 배가스 처리 장치", "WCVD · PECVD", "SEMI S2 · S6 · F47", "폭발성 가스·부식·분진·열분해·응축 과제 대응"],
        ["Mizar 开阳", "드라이 펌프 GS3000 위에 부스터 GMB6000을 쌓은 적층형", "HJT PECVD a-Si(H₂ 100 slm 초과) · ALD", "—", "최대 7,000 m³/h, 극한 진공 5×10⁻⁴ mbar 미만"],
        ["Megrez 天权", "GHC5000T + 플라즈마 장치", "WN · HARP · PE-TEOS 등 SiO₂ 분진 공정", "—", "플라즈마로 부산물을 처리해 드라이 펌프 수명을 늘림"],
      ],
    },
    { kind: "slot", name: "cards" },
    {
      kind: "cards",
      id: "details",
      title: "기종별 세부 특징",
      cols: 2,
      items: [
        {
          title: "Phecda 天玑 — 단일 펌프형",
          body: "확산·에피·MOCVD 장비 한 대에 드라이 펌프와 배가스 처리 장치를 붙여 쓰는 구성입니다.",
          points: [
            "역화 방지 설계로 불꽃이 거꾸로 번지는 것을 막고, 에너지성 가스를 실시간으로 감시합니다.",
            "시스템 전체를 압력 유지 방식으로 누설 검사하고, 함체에 방폭 기능을 넣어 공장 전체 대피 상황을 피하도록 했습니다.",
            "펌프에서 처리 장치까지 배관을 짧게 하고 온도를 관리해 응축으로 막히거나 폭발할 위험을 낮춥니다.",
            "조기 경보와 예지 보전으로 TCO·COO와 웨이퍼 손실을 줄입니다. 장비 한 대 설치 면적은 경쟁 장비보다 16% 이상 작다고 회사 자료는 밝힙니다(비교 대상은 공개되지 않음).",
          ],
        },
        {
          title: "Merak 天璇 — 2단 다중 펌프형",
          body: "두 층으로 쌓아 진공 펌프를 최대 8대까지 넣는 모듈형 시스템입니다.",
          points: [
            "모듈을 더하거나 빼는 구조라 주요 진공 펌프와 칠러, 트랩을 함께 넣을 수 있습니다.",
            "물·전기·가스 분배 패널을 한 곳에 모아 Facility 연결점 수요와 훅업 비용을 줄입니다.",
            "공장에서 미리 조립해 들여오므로 설치 후 가동까지 걸리는 시간이 짧아집니다.",
            "SEMI S2·S22·F47 인증을 받았고 8급 지진에 견디도록 설계됐습니다.",
          ],
        },
        {
          title: "Alioth 玉衡 — 다중 펌프 + 배가스 처리",
          body: "여러 대의 진공 펌프와 배가스 처리 장치를 하나로 묶은 시스템입니다.",
          points: [
            "H₂·SiH₄ 같은 폭발성 가스, 강한 부식, 많은 분진, 열분해, 응축을 반도체 공정 과제로 놓고 설계했습니다.",
            "권장 공정은 WCVD와 PECVD이며, 설치 면적이 작고 훅업 비용이 낮은 것이 장점입니다.",
            "공정 안전과 운전 안정성을 높이면서 TCO, Facility 연결점, 설치 시간을 함께 줄이는 것이 목표입니다.",
          ],
        },
        {
          title: "Mizar 开阳 — 적층형 펌프 세트",
          body: "기계식 부스터와 드라이 펌프를 위아래로 쌓은 일체형 펌프 시스템입니다.",
          points: [
            "상단 부스터 GMB6000, 하단 드라이 펌프 GS3000 조합으로 최대 배기속도 7,000 m³/h를 냅니다.",
            "클린·일반·가혹 공정 모두에 쓸 수 있고 신뢰성이 높으며 운전 비용이 낮습니다.",
            "수소를 100 slm 넘게 흘리는 HJT PECVD a-Si 공정과, 열분해가 문제인 ALD 공정에 권장됩니다.",
          ],
        },
        {
          title: "Megrez 天权 — 플라즈마 통합형",
          body: "플라즈마 발생 장치와 진공 펌프를 한 대로 묶은 시스템입니다.",
          points: [
            "WN 공정과 HARP·PE-TEOS처럼 SiO₂ 분진이 많은 공정을 위해 개발됐습니다.",
            "펌프 앞단에서 플라즈마로 부산물을 처리해 드라이 펌프를 더 오래 쓰도록 하는 것이 목적입니다.",
            "통합된 펌프는 GHC5000T이며, 사양은 아래 표에 정리했습니다.",
          ],
        },
      ],
      alt: true,
    },
    { kind: "slot", name: "specs" },
    {
      kind: "cards",
      id: "related",
      title: "함께 쓰는 장비",
      sub: "통합 시스템에 들어가는 처리 장치와 칠러는 단독 장비로도 공급합니다.",
      items: [
        { title: "배가스 처리 장치 GLS", body: "전기 가열·연소·플라즈마·촉매 복합 네 방식의 스크러버. 공정 가스 종류에 따라 방식을 고릅니다.", img: { src: `${IMG}/gls-heat.webp`, w: 340, h: 368 }, page: "abatement" },
        { title: "칠러 GLC", body: "-80 ℃에서 +200 ℃까지 다섯 모델. 챔버 바로 아래 두는 소형부터 3채널형까지 있습니다.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
        { title: "드라이 진공 펌프", body: "통합 시스템 안에 들어가는 GHC·GS 등 드라이 펌프 시리즈의 사양표입니다.", img: { src: `${IMG}/ghc.webp`, w: 575, h: 640 }, page: "dry" },
      ],
    },
    {
      kind: "prose",
      id: "when",
      title: "통합 시스템을 검토하면 좋은 경우",
      paras: [
        "새 라인을 깔거나 서브팹 공간이 빠듯할 때, 챔버마다 펌프와 처리 장치를 따로 놓으면 배관과 유틸리티 연결점이 빠르게 늘어납니다. 통합 시스템은 이 연결점을 한 프레임 안으로 모아 설치 공사와 점검 동선을 줄여 줍니다.",
        "수소·실란처럼 폭발성이 있는 가스나 부식성 가스를 쓰는 공정이라면 펌프와 처리 장치 사이 배관을 짧게 하고 온도를 관리하는 것만으로도 위험이 줄어듭니다. Phecda와 Alioth가 이 부분을 설계 단계에서 다룹니다.",
        "검토를 요청하실 때는 챔버 수와 공정 이름, 공정 가스와 유량, 서브팹 배치도, 전원·냉각수·질소 조건을 알려 주세요. OHI Tech가 기종과 구성을 정리해 견적과 함께 보내 드립니다.",
      ],
    },
  ],
  faq: [
    {
      q: "통합 진공 시스템은 언제 고려하나요?",
      a: "챔버 수가 많아 펌프와 배가스 처리 장치를 따로 놓으면 배관·유틸리티 연결점이 늘어날 때, 서브팹 공간이 부족할 때, 수소·실란 같은 폭발성 가스를 쓰는 공정일 때 검토할 만합니다. 통합 시스템은 펌프와 처리 장치를 한 프레임에 모아 설치 면적과 훅업 공사를 줄입니다.",
    },
    {
      q: "Phecda와 Alioth는 무엇이 다른가요?",
      a: "둘 다 진공 펌프와 배가스 처리 장치를 묶은 기종입니다. Phecda는 펌프 한 대 구성으로 확산·에피·MOCVD에, Alioth는 여러 대의 펌프를 묶은 구성으로 WCVD·PECVD에 권장됩니다.",
    },
    {
      q: "통합 시스템에는 어떤 펌프가 들어가나요?",
      a: "Mizar는 부스터 GMB6000과 드라이 펌프 GS3000, Megrez는 GHC5000T를 씁니다. Merak·Alioth·Phecda는 공정 조건에 맞춰 펌프와 모듈을 구성하므로 OHI Tech가 조건을 확인한 뒤 구성안을 드립니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "Integrated Vacuum Systems | Grand Hitek — OHI Tech",
  description:
    "Five Grand Hitek integrated vacuum systems that combine dry pumps with boosters, abatement or plasma units to cut hookup points, floor space and install time.",
  keyword: "integrated vacuum system",
  keywords: "integrated vacuum system, multi-pump system, stacked vacuum pump, pump and abatement integration, Mizar, Merak, Alioth, Phecda, Megrez, Grand Hitek",
  eyebrow: "INTEGRATED VACUUM SYSTEMS · 集成一体机",
  h1: "Integrated vacuum systems that put pumps and treatment in one frame",
  lead: "Grand Hitek offers five integrated systems that pair dry pumps with boosters, abatement units or plasma units. Instead of placing a pump and a treatment unit separately for every tool, each system gathers them into one frame to reduce hookup points, floor space and installation time. The names come from the stars of the Big Dipper.",
  labels: {
    figureNote: "(per company introduction)",
    specTitle: "Mizar and Megrez specifications",
    specSub: "These two systems have published specification sheets. The other three are configured to the process, so we share specifications on request.",
    specItem: "Item",
    specNote: "A dash marks a value not found in the sources, or one the sources disagree on, which we left out.",
  },
  lists: { specRows: ["Configuration", "Max. pumping speed", "Ultimate vacuum", "Inlet / outlet", "Power", "Supply", "Cooling water", "Nitrogen (N₂)", "Noise", "Weight", "Size L×W×H"] },
  blocks: [
    {
      kind: "table",
      id: "compare",
      title: "The five systems side by side",
      sub: "OHI Tech's comparison table for narrowing the choice by configuration and target process.",
      cols: ["System", "Configuration", "Target processes", "Safety certification", "Key points"],
      rows: [
        ["Phecda 天玑", "Single pump plus abatement unit", "Diffusion · EPI · MOCVD", "SEMI S2 · S6 · S8 · F47", "Flashback prevention, live monitoring of energetic gases, explosion-resistant cabinet"],
        ["Merak 天璇", "Two decks, up to eight vacuum pumps plus chiller and trap modules", "Etch · PVD, WN ALD and SiO₂ powder steps", "SEMI S2 · S22 · F47, rated for level-8 earthquakes", "Combined water, power and gas distribution panel; factory pre-assembly"],
        ["Alioth 玉衡", "Multiple pumps plus abatement unit", "WCVD · PECVD", "SEMI S2 · S6 · F47", "Designed around explosive gases, corrosion, powder, thermal decomposition and condensation"],
        ["Mizar 开阳", "GMB6000 booster stacked on top of a GS3000 dry pump", "HJT PECVD a-Si (H₂ above 100 slm) · ALD", "—", "Up to 7,000 m³/h; ultimate vacuum below 5×10⁻⁴ mbar"],
        ["Megrez 天权", "GHC5000T with a plasma unit", "WN, HARP, PE-TEOS and other SiO₂ powder steps", "—", "Plasma treats by-products so the dry pump lasts longer"],
      ],
    },
    { kind: "slot", name: "cards" },
    {
      kind: "cards",
      id: "details",
      title: "System details",
      cols: 2,
      items: [
        {
          title: "Phecda 天玑 — single-pump type",
          body: "A dry pump and an abatement unit attached to one diffusion, epitaxy or MOCVD tool.",
          points: [
            "A flashback-prevention design keeps flame from travelling back upstream, and energetic gases are watched in real time.",
            "The whole system is leak-tested by pressure hold, and the cabinet is explosion-resistant so that an incident need not force a plant-wide evacuation.",
            "Short, temperature-controlled piping between pump and abatement reduces the risk of condensation blockage and explosion.",
            "Early warnings and predictive maintenance lower TCO, COO and wafer scrap. Company material states the footprint per tool is at least 16% smaller than competing equipment, without naming the comparison.",
          ],
        },
        {
          title: "Merak 天璇 — two-deck multi-pump type",
          body: "A modular system that stacks two levels and holds up to eight vacuum pumps.",
          points: [
            "Modules can be added or removed, so mainstream vacuum pumps, chillers and traps can sit in the same frame.",
            "Water, power and gas distribution is gathered on one panel, which reduces facility connection points and hookup cost.",
            "Units arrive pre-assembled from the factory, shortening the time from installation to first run.",
            "Certified to SEMI S2, S22 and F47 and designed to withstand a level-8 earthquake.",
          ],
        },
        {
          title: "Alioth 玉衡 — multi-pump plus abatement",
          body: "Several vacuum pumps and an abatement unit combined into a single system.",
          points: [
            "Its design targets explosive gases such as H₂ and SiH₄, heavy corrosion, high powder load, thermal decomposition and condensation.",
            "Recommended for WCVD and PECVD, with a small footprint and lower hookup cost.",
            "The goal is safer, steadier operation together with lower TCO, fewer facility points and shorter installation.",
          ],
        },
        {
          title: "Mizar 开阳 — stacked pump set",
          body: "An all-in-one pump system that stacks a mechanical booster and a dry pump vertically.",
          points: [
            "A GMB6000 booster on top and a GS3000 dry pump below deliver up to 7,000 m³/h.",
            "Usable for clean, general and harsh duty, with high reliability and low running cost.",
            "Recommended for HJT PECVD a-Si with hydrogen flows above 100 slm, and for ALD where thermal decomposition is the concern.",
          ],
        },
        {
          title: "Megrez 天权 — plasma-integrated type",
          body: "A plasma generator and a vacuum pump built into one unit.",
          points: [
            "Developed for WN processes and for steps that shed a lot of SiO₂ powder, such as HARP and PE-TEOS.",
            "Plasma treats the by-products ahead of the pump so the dry pump can stay in service longer.",
            "The integrated pump is a GHC5000T; see the table below for the specification.",
          ],
        },
      ],
      alt: true,
    },
    { kind: "slot", name: "specs" },
    {
      kind: "cards",
      id: "related",
      title: "Equipment used alongside",
      sub: "The abatement units and chillers found inside integrated systems are also supplied as stand-alone equipment.",
      items: [
        { title: "GLS abatement systems", body: "Scrubbers in four routes — electric heat, burn, plasma and catalyst hybrid — chosen by the gases in your process.", img: { src: `${IMG}/gls-heat.webp`, w: 340, h: 368 }, page: "abatement" },
        { title: "GLC chillers", body: "Five models from -80 ℃ to +200 ℃, from a compact unit that sits under the chamber to a three-channel type.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
        { title: "Dry vacuum pumps", body: "Specification tables for GHC, GS and the other dry pump series used inside the integrated systems.", img: { src: `${IMG}/ghc.webp`, w: 575, h: 640 }, page: "dry" },
      ],
    },
    {
      kind: "prose",
      id: "when",
      title: "When an integrated system makes sense",
      paras: [
        "When you are building a new line or the subfab is already tight, giving every chamber its own pump and treatment unit multiplies the piping and utility connections. An integrated system gathers those connections inside one frame, which shortens installation work and keeps inspection routes simple.",
        "If the process uses explosive gases such as hydrogen and silane, or corrosive gases, simply keeping the line between pump and abatement short and temperature-controlled lowers the risk. Phecda and Alioth address this at the design stage.",
        "To request a review, send us the number of chambers and process names, the gases and their flows, a subfab layout and the available power, cooling water and nitrogen. OHI Tech will propose a system and configuration and return it with a quotation.",
      ],
    },
  ],
  faq: [
    {
      q: "When should I consider an integrated vacuum system?",
      a: "It is worth reviewing when a high chamber count would multiply piping and utility connections if pumps and abatement units were installed separately, when subfab space is short, or when the process uses explosive gases such as hydrogen or silane. An integrated system gathers pump and treatment into one frame to reduce floor space and hookup work.",
    },
    {
      q: "How do Phecda and Alioth differ?",
      a: "Both combine vacuum pumping with an abatement unit. Phecda uses a single pump and is recommended for diffusion, epitaxy and MOCVD, while Alioth bundles several pumps and is recommended for WCVD and PECVD.",
    },
    {
      q: "Which pumps are inside the integrated systems?",
      a: "Mizar uses a GMB6000 booster with a GS3000 dry pump, and Megrez uses a GHC5000T. Merak, Alioth and Phecda are configured to the process, so OHI Tech checks your conditions first and then proposes a configuration.",
    },
  ],
};

export const SYSTEM: L4Page = { ko: KO, en: EN, zh: SYSTEM_ZH ?? EN, ja: SYSTEM_JA ?? EN };
export const SYSTEM_EN = EN;
