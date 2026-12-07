import type { L4Page, PageCopy } from "./types";
import { IMG } from "./legacy";
import { DISPLAY_ZH } from "./i18n/display.zh";
import { DISPLAY_JA } from "./i18n/display.ja";

/*
 * /products/grandhitek/industries/display — 대표 검색어 «디스플레이 진공 펌프».
 * 사실: content-inventory §8(新型显示: GHC ← PECVD SiN/SiON/SiO₂·Metal/Non-Metal Etch, GLR ← PVD·LL/TC·蒸镀·Lami贴合·coater PHOTO),
 *       FPD 국산 점유율 65%+(2024, 회사 주장), 연혁 2017 GHC로 FPD 진입, GLC·GTP 적용 분야.
 * 싣지 않음: 옛 쪽 디스플레이 메모의 Y2O3 코팅·세정·실링 공급 문장(재생 코팅·서비스는 이번 범위 밖).
 */

const KO: PageCopy = {
  title: "디스플레이 진공 펌프 — FPD 공정별 드라이 펌프 | Grand Hitek — OHI Tech",
  description:
    "OLED·LCD 패널 라인의 PECVD·식각·PVD·증착·합착·포토 공정에 맞는 Grand Hitek 드라이 진공 펌프(GHC·GLR·GLR-P)를 공정 과제와 함께 정리했습니다. 함께 쓰는 분자 펌프·칠러도 안내합니다.",
  keyword: "디스플레이 진공 펌프",
  keywords: "디스플레이 진공 펌프, FPD 진공 펌프, OLED 진공 펌프, LCD 진공 펌프, 패널 PECVD 펌프, 디스플레이 식각 펌프, 증착 진공 펌프, GHC, GLR, Grand Hitek",
  eyebrow: "DISPLAY · 新型显示",
  h1: "디스플레이(FPD) 공정용 드라이 진공 펌프",
  lead: "OLED·LCD 패널 라인에는 PECVD·식각처럼 부산물이 많은 무거운 공정과, PVD·증착·합착처럼 대기와 진공을 자주 오가는 가벼운 공정이 함께 있습니다. Grand Hitek은 무거운 공정에 일체형 클로 GHC를, 가벼운 공정에 다단 루츠 GLR을 나눠 권장합니다.",
  labels: { otherIndustries: "다른 산업" },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "패널 라인에서 펌프가 마주치는 조건",
      paras: [
        "박막 트랜지스터를 만드는 PECVD 공정은 SiN·SiON·SiO₂ 막을 쌓으면서 분진과 응축성 부산물을 남기고, 실란 같은 가연성 가스를 씁니다. 금속·비금속 식각 공정은 부식성 가스가 주된 문제입니다. 이런 공정에는 분진을 잘 견디는 GHC가 권장됩니다.",
        "스퍼터링(PVD), 로드락·이송 챔버(LL/TC), 유기물 증착, Lami 합착은 부산물보다 잦은 배기가 부담입니다. 하루에도 수없이 대기압과 진공을 오가므로 배기 시간과 운전 전력이 중요하고, 이 공정에는 GLR이 권장됩니다. 포토 공정의 코터는 응축이 있어 P 표기 모델(GLR-P)이 따로 지정돼 있습니다.",
        "Grand Hitek은 2017년 GHC 시리즈로 디스플레이 가혹 공정에 들어갔습니다. 회사 자료 기준으로 2024년 중국 내 디스플레이(FPD) 분야 점유율은 65%를 넘었습니다.",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-group",
      title: "공정 그룹별 정리",
      sub: "공정을 무거운 공정·가벼운 공정으로 묶어 시리즈와 확인할 사양을 짝지은 OHI Tech 정리표입니다.",
      cols: ["공정 그룹", "공정", "주된 과제", "시리즈", "먼저 확인할 사양"],
      rows: [
        ["증착(무거운 공정)", "PECVD SiN · SiON · SiO₂", "응축 · 부식 · 분진 · 가연성 가스", "GHC", "대형 챔버는 GHC3000 – GHC6000, 온도 사양(T·Z·L)"],
        ["식각", "Metal Etch · Non-Metal Etch", "부식 · 응축", "GHC", "부식성 가스 농도와 질소 퍼지 조건"],
        ["성막·이송(가벼운 공정)", "PVD · LL/TC · 증착 · Lami 합착", "잦은 펌핑", "GLR", "배기 시간과 운전 전력(GLR600 0.8 kW)"],
        ["포토", "Coater PHOTO", "응축", "GLR-P", "P 표기 모델 GLR2000(P) · GLR3000(P)"],
      ],
      alt: true,
    },
    {
      kind: "cards",
      id: "related",
      title: "디스플레이 라인에서 함께 보는 장비",
      items: [
        { title: "분자 펌프 GTP", body: "자기부상 GTP-M은 디스플레이·진공 코팅에, 그리스 윤활 GTP-G1400·G2400은 ITO 유리·LCD에 쓰입니다.", img: { src: `${IMG}/gtp-m.webp`, w: 372, h: 480 }, page: "molecular" },
        { title: "칠러 GLC", body: "반도체와 디스플레이의 식각·CVD·확산·ALD 공정을 대상으로 한 다섯 모델입니다.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
        { title: "드라이 펌프 사양표", body: "GHC·GLR 전 모델의 배기속도·극한 진공·전력·크기를 한 표로 비교합니다.", img: { src: `${IMG}/glr.webp`, w: 640, h: 621 }, page: "dry", hash: "specs" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "디스플레이 PECVD 공정에는 어떤 펌프를 쓰나요?",
      a: "GHC를 권장합니다. SiN·SiON·SiO₂ 막을 쌓는 PECVD는 분진과 응축성 부산물이 많고 실란 같은 가연성 가스를 쓰기 때문에, 분진을 잘 견디는 일체형 클로 구조가 맞습니다. 대형 챔버에는 GHC3000 이상 모델을 검토합니다.",
    },
    {
      q: "PVD·로드락 같은 가벼운 공정에는 무엇이 맞나요?",
      a: "GLR이 권장됩니다. PVD·LL/TC·증착·Lami 합착은 부산물보다 대기압과 진공을 자주 오가는 것이 부담이어서, 배기 시간이 짧고 운전 전력이 낮은 다단 루츠가 맞습니다. 응축이 있는 코터 포토 공정에는 GLR-P가 지정돼 있습니다.",
    },
    {
      q: "디스플레이 분야 실적은 어느 정도인가요?",
      a: "Grand Hitek은 2017년 GHC 시리즈로 디스플레이 가혹 공정에 진입했고, 회사 자료 기준으로 2024년 중국 내 FPD 분야 점유율이 65%를 넘었습니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "Display Vacuum Pumps for FPD Lines | Grand Hitek",
  description:
    "Grand Hitek GHC, GLR and GLR-P dry pumps matched to PECVD, etch, PVD, evaporation, lamination and photo steps on OLED and LCD panel lines.",
  keyword: "display vacuum pump",
  keywords: "display vacuum pump, FPD vacuum pump, OLED vacuum pump, LCD vacuum pump, panel PECVD pump, display etch pump, evaporation vacuum pump, GHC, GLR, Grand Hitek",
  eyebrow: "DISPLAY · 新型显示",
  h1: "Dry vacuum pumps for display (FPD) processes",
  lead: "An OLED or LCD panel line combines heavy steps such as PECVD and etch, which leave plenty of by-products, with light steps such as PVD, evaporation and lamination, which cycle between atmosphere and vacuum all day. Grand Hitek recommends the integrated-claw GHC for the heavy steps and the multistage-Roots GLR for the light ones.",
  labels: { otherIndustries: "Other industries" },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "What pumps face on a panel line",
      paras: [
        "The PECVD steps that build thin-film transistors deposit SiN, SiON and SiO₂ layers, leave powder and condensable by-products behind and use flammable gases such as silane. Metal and non-metal etch steps are dominated by corrosive gases. For these, the powder-tolerant GHC is the recommended series.",
        "Sputtering (PVD), load-lock and transfer chambers (LL/TC), organic evaporation and lamination are burdened less by by-products than by constant pump-down. Because they swing between atmosphere and vacuum many times a day, pump-down time and running power matter most, and GLR is recommended. The coater in the photo step sees condensation, so a P-type model (GLR-P) is specified for it.",
        "Grand Hitek entered harsh display processes with the GHC series in 2017. According to company data, its share of the flat-panel display field in China passed 65% in 2024.",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-group",
      title: "Processes grouped by duty",
      sub: "OHI Tech's summary pairing heavy and light process groups with a series and the specification to check first.",
      cols: ["Process group", "Processes", "Main challenge", "Series", "Check first"],
      rows: [
        ["Deposition (heavy duty)", "PECVD SiN · SiON · SiO₂", "Condensation · corrosion · powder · flammable gas", "GHC", "GHC3000 – GHC6000 for large chambers; temperature version (T, Z or L)"],
        ["Etch", "Metal etch · non-metal etch", "Corrosion · condensation", "GHC", "Corrosive gas concentration and nitrogen purge"],
        ["Film and transfer (light duty)", "PVD · LL/TC · evaporation · lamination", "Frequent pumping", "GLR", "Pump-down time and running power (GLR600 at 0.8 kW)"],
        ["Photo", "Coater (photo)", "Condensation", "GLR-P", "P-type models GLR2000(P) · GLR3000(P)"],
      ],
      alt: true,
    },
    {
      kind: "cards",
      id: "related",
      title: "Equipment to review alongside the pumps",
      items: [
        { title: "GTP molecular pumps", body: "The maglev GTP-M serves display and vacuum-coating tools; the grease-lubricated GTP-G1400 and G2400 are used for ITO glass and LCD.", img: { src: `${IMG}/gtp-m.webp`, w: 372, h: 480 }, page: "molecular" },
        { title: "GLC chillers", body: "Five models aimed at etch, CVD, diffusion and ALD steps in semiconductor and display production.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
        { title: "Dry pump specification tables", body: "Compare pumping speed, ultimate vacuum, power and size for every GHC and GLR model in one place.", img: { src: `${IMG}/glr.webp`, w: 640, h: 621 }, page: "dry", hash: "specs" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "Which pump is used for display PECVD?",
      a: "GHC is recommended. PECVD that deposits SiN, SiON and SiO₂ produces a lot of powder and condensable by-products and runs flammable gases such as silane, so a powder-tolerant integrated claw design fits. For large chambers, look at GHC3000 and above.",
    },
    {
      q: "What suits light steps such as PVD and load locks?",
      a: "GLR is recommended. PVD, LL/TC, evaporation and lamination are burdened mainly by cycling between atmosphere and vacuum, so a multistage Roots pump with short pump-down and low running power fits. For the coater in the photo step, where condensation occurs, GLR-P is specified.",
    },
    {
      q: "What is Grand Hitek's track record in displays?",
      a: "Grand Hitek entered harsh display processes with the GHC series in 2017, and company data show its share of the flat-panel display field in China exceeding 65% in 2024.",
    },
  ],
};

export const DISPLAY: L4Page = { ko: KO, en: EN, zh: DISPLAY_ZH ?? EN, ja: DISPLAY_JA ?? EN };
