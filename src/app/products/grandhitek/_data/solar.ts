import type { L4Page, PageCopy } from "./types";
import { IMG } from "./legacy";
import { SOLAR_ZH } from "./i18n/solar.zh";
import { SOLAR_JA } from "./i18n/solar.ja";

/*
 * /products/grandhitek/industries/solar — 대표 검색어 «태양광 진공 펌프».
 * 사실: content-inventory §7(GS ← 拉晶·PECVD·ALD·LPCVD, GLR ← 层压), GT 상세(光伏拉晶), GHR(HJT), Mizar(HJT PECVD a-Si H₂>100 slm·ALD),
 *       光伏电池片 점유율 50%+(2022-2023, 회사 주장), 자격(GS1800-1800C 베이징시 신기술·신제품).
 */

const KO: PageCopy = {
  title: "태양광 진공 펌프 — 잉곳·셀·모듈 공정 드라이 펌프 | Grand Hitek",
  description:
    "태양광 잉곳 성장, 셀 PECVD·LPCVD·ALD, HJT, 모듈 라미네이션 공정에 맞는 Grand Hitek 진공 펌프(GS·GT·GHR·GLR-P)와 적층형 통합 시스템 Mizar를 공정 과제와 함께 정리했습니다. GS 시리즈 사양 비교 포함.",
  keyword: "태양광 진공 펌프",
  keywords: "태양광 진공 펌프, PV 진공 펌프, 태양전지 진공 펌프, 잉곳 성장 진공 펌프, 셀 PECVD 펌프, HJT 진공 펌프, TOPCon, 라미네이션 진공 펌프, GS 시리즈, Grand Hitek",
  eyebrow: "SOLAR PV · 太阳能光伏",
  h1: "태양광(PV) 잉곳·셀·모듈 공정용 진공 펌프",
  lead: "태양광 라인은 잉곳 성장의 분진, 셀 PECVD·LPCVD·ALD의 분진과 열분해, HJT의 고유량 수소처럼 공정마다 과제가 뚜렷합니다. Grand Hitek은 일체형 클로 GS 시리즈를 중심으로 GT·GHR·GLR-P, 그리고 적층형 통합 시스템 Mizar를 공정별로 권장합니다.",
  labels: {
    otherIndustries: "다른 산업",
    gsTitle: "GS 시리즈 빠른 비교",
    gsSub: "태양광 셀 공정의 주력인 GS 시리즈를 배기속도·운전 전력·무게·설치 면적 기준으로 다시 정리했습니다.",
    gsCols: "모델|최대 배기속도 (m³/h)|극한 진공 (mbar)|운전 전력 (kW)|무게 (kg)|바닥 면적 L×W (mm)",
    gsNote: "출처: Grand Hitek GS 사양표. 운전 전력은 사양표의 운전 전력 값입니다. 전원 380–480 V.",
  },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "태양광 공정과 진공 펌프",
      paras: [
        "단결정 잉곳을 키우는 성장로는 오랜 시간 진공을 유지하면서 분진을 계속 만들어 냅니다. 이 공정에는 분진에 강한 GS 계열(GS-S)이 권장되고, 스크루형 GT 시리즈도 잉곳 성장 용도로 제시돼 있습니다.",
        "셀 공정의 PECVD·LPCVD는 분진이, ALD는 열분해와 분진이 주된 과제입니다. 여기에는 일체형 클로 GS 시리즈가 권장되며, 모델은 1,800 m³/h급부터 5,500 m³/h급까지 있습니다. 수소를 많이 흘리는 HJT 공정에는 고유량 수소용 GHR이, 수소 100 slm을 넘는 HJT PECVD a-Si 공정에는 부스터와 GS3000을 쌓은 Mizar가 권장됩니다.",
        "모듈 라미네이션은 응축이 문제라 P 표기 GLR 모델이 지정돼 있습니다. 회사 자료 기준으로 Grand Hitek의 태양광 셀 분야 점유율은 2022–2023년 50%를 넘었고, GS1800은 베이징시 신기술·신제품으로 지정됐습니다.",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-step",
      title: "공정 단계별로 먼저 볼 장비",
      sub: "잉곳부터 모듈까지 단계별로 과제와 장비를 짝지은 OHI Tech 정리표입니다.",
      cols: ["공정 단계", "주된 과제", "먼저 볼 장비", "참고"],
      rows: [
        ["잉곳 성장", "분진", "GS-S · GT", "GT는 스크루형, 1,800 m³/h급부터 모터 두 개"],
        ["셀 PECVD · LPCVD", "분진", "GS", "1,800 – 5,500 m³/h, 극한 진공 0.005 mbar(GS4200S는 0.001)"],
        ["셀 ALD", "열분해 · 분진", "GS · Mizar", "Mizar는 열분해가 문제인 ALD에 권장"],
        ["HJT PECVD a-Si", "수소 100 slm 초과", "GHR · Mizar", "Mizar 최대 7,000 m³/h"],
        ["모듈 라미네이션", "응축", "GLR-P", "P 표기 모델 GLR2000(P) · GLR3000(P)"],
      ],
      alt: true,
    },
    { kind: "slot", name: "gsSpecs" },
    {
      kind: "cards",
      id: "related",
      title: "태양광 라인에서 함께 보는 장비",
      items: [
        { title: "통합 시스템 Mizar", body: "GS3000 위에 부스터 GMB6000을 쌓은 펌프 세트. HJT PECVD a-Si와 ALD에 권장됩니다.", img: { src: `${IMG}/system-mizar.webp`, w: 458, h: 560 }, page: "system" },
        { title: "분자 펌프 GTP-G", body: "그리스 윤활 GTP-G1400·G2400은 태양광 제조와 ITO 유리 공정에 쓰입니다.", img: { src: `${IMG}/gtp-g2400.webp`, w: 388, h: 480 }, page: "molecular" },
        { title: "스크루 펌프 GT", body: "잉곳 성장과 진공 코팅, 2차전지 공정에 쓰는 스크루형 드라이 펌프입니다.", img: { src: `${IMG}/gt.webp`, w: 1200, h: 900 }, page: "dry", hash: "series-gt" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "태양광 셀 PECVD·ALD 공정에는 어떤 펌프를 쓰나요?",
      a: "일체형 클로 GS 시리즈를 권장합니다. PECVD·LPCVD는 분진, ALD는 열분해와 분진이 주된 과제이며 GS는 1,800–5,500 m³/h급 모델이 있습니다. 열분해가 문제인 ALD에는 적층형 통합 시스템 Mizar도 권장됩니다.",
    },
    {
      q: "HJT 공정에는 무엇이 맞나요?",
      a: "수소를 많이 흘리는 HJT에는 고유량 수소용 다단 루츠 GHR이 권장되고, 수소가 100 slm을 넘는 HJT PECVD a-Si 공정에는 부스터 GMB6000과 GS3000을 쌓은 Mizar(최대 7,000 m³/h)가 권장됩니다.",
    },
    {
      q: "GS와 GHC는 무엇이 다른가요?",
      a: "둘 다 일체형 클로 구조입니다. GS는 태양광 공정을 주로 겨냥한 1,800–5,500 m³/h급이고 전원이 380–480 V입니다. GHC는 반도체·디스플레이 가혹 공정용으로 220 m³/h급부터 있으며 T·Z·L 온도 사양을 고를 수 있고 전원이 208/380 V입니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "Solar PV Vacuum Pumps: Ingot, Cell, Module | Grand Hitek",
  description:
    "Grand Hitek GS, GT, GHR and GLR-P pumps and the Mizar system for crystal pulling, cell PECVD, LPCVD and ALD, HJT and module lamination.",
  keyword: "solar vacuum pump",
  keywords: "solar vacuum pump, PV vacuum pump, solar cell vacuum pump, crystal pulling vacuum pump, cell PECVD pump, HJT vacuum pump, lamination vacuum pump, GS series, Grand Hitek",
  eyebrow: "SOLAR PV · 太阳能光伏",
  h1: "Vacuum pumps for solar PV ingot, cell and module production",
  lead: "Each step of a solar line brings its own problem: powder from crystal pulling, powder and thermal decomposition in cell PECVD, LPCVD and ALD, and heavy hydrogen flows in HJT. Grand Hitek builds its recommendations around the integrated-claw GS series, adding GT, GHR, GLR-P and the stacked Mizar system where each fits.",
  labels: {
    otherIndustries: "Other industries",
    gsTitle: "GS series at a glance",
    gsSub: "The GS series, the workhorse of solar cell lines, rearranged by pumping speed, running power, weight and footprint.",
    gsCols: "Model|Max. pumping speed (m³/h)|Ultimate vacuum (mbar)|Running power (kW)|Weight (kg)|Footprint L×W (mm)",
    gsNote: "Source: Grand Hitek GS specification table. Running power is the operating figure from that table. Supply 380–480 V.",
  },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "Solar processes and vacuum pumps",
      paras: [
        "Crystal pullers that grow monocrystalline ingots hold vacuum for long periods while producing powder throughout. The powder-tolerant GS family (GS-S) is recommended there, and the screw-type GT series is also listed for crystal pulling.",
        "In cell production, PECVD and LPCVD are dominated by powder, while ALD adds thermal decomposition. The integrated-claw GS series is recommended for these steps, with models from the 1,800 m³/h class up to 5,500 m³/h. HJT steps that run a lot of hydrogen call for the high-flow GHR, and HJT PECVD a-Si with hydrogen above 100 slm calls for Mizar, which stacks a GS3000 under a booster.",
        "Module lamination is troubled by condensation, so P-type GLR models are specified. Company data put Grand Hitek's share of the PV cell field above 50% in 2022–2023, and the GS1800 was named a Beijing new technology and new product.",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-step",
      title: "Equipment to check first, step by step",
      sub: "OHI Tech's summary pairing each step from ingot to module with its main challenge and equipment.",
      cols: ["Process step", "Main challenge", "Equipment to check first", "Notes"],
      rows: [
        ["Crystal pulling", "Powder", "GS-S · GT", "GT is a screw pump with two motors from the 1,800 m³/h class"],
        ["Cell PECVD · LPCVD", "Powder", "GS", "1,800 – 5,500 m³/h; ultimate 0.005 mbar (0.001 for GS4200S)"],
        ["Cell ALD", "Thermal decomposition · powder", "GS · Mizar", "Mizar is recommended where thermal decomposition is the concern"],
        ["HJT PECVD a-Si", "Hydrogen above 100 slm", "GHR · Mizar", "Mizar delivers up to 7,000 m³/h"],
        ["Module lamination", "Condensation", "GLR-P", "P-type models GLR2000(P) · GLR3000(P)"],
      ],
      alt: true,
    },
    { kind: "slot", name: "gsSpecs" },
    {
      kind: "cards",
      id: "related",
      title: "Equipment to review alongside the pumps",
      items: [
        { title: "Mizar integrated system", body: "A pump set with a GS3000 stacked under a GMB6000 booster, recommended for HJT PECVD a-Si and ALD.", img: { src: `${IMG}/system-mizar.webp`, w: 458, h: 560 }, page: "system" },
        { title: "GTP-G molecular pumps", body: "The grease-lubricated GTP-G1400 and G2400 are used in solar manufacturing and ITO glass processes.", img: { src: `${IMG}/gtp-g2400.webp`, w: 388, h: 480 }, page: "molecular" },
        { title: "GT screw pumps", body: "Screw-type dry pumps for crystal pulling, vacuum coating and battery production.", img: { src: `${IMG}/gt.webp`, w: 1200, h: 900 }, page: "dry", hash: "series-gt" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "Which pump is used for solar cell PECVD and ALD?",
      a: "The integrated-claw GS series is recommended. Powder is the main challenge in PECVD and LPCVD, while ALD adds thermal decomposition; GS models span 1,800 to 5,500 m³/h. For ALD where thermal decomposition is the concern, the stacked Mizar system is also recommended.",
    },
    {
      q: "What fits HJT processes?",
      a: "For HJT steps that run a lot of hydrogen, the high-flow multistage Roots GHR is recommended. For HJT PECVD a-Si with hydrogen above 100 slm, Mizar — a GMB6000 booster stacked over a GS3000, up to 7,000 m³/h — is recommended.",
    },
    {
      q: "How do GS and GHC differ?",
      a: "Both are integrated claw pumps. GS is aimed mainly at solar processes, covers 1,800 to 5,500 m³/h and runs on 380–480 V. GHC targets harsh semiconductor and display steps, starts from the 220 m³/h class, offers T, Z and L temperature versions and runs on 208/380 V.",
    },
  ],
};

export const SOLAR: L4Page = { ko: KO, en: EN, zh: SOLAR_ZH ?? EN, ja: SOLAR_JA ?? EN };
