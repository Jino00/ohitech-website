import type { L4Page, PageCopy } from "./types";
import { TECH_ZH } from "./i18n/tech.zh";
import { TECH_JA } from "./i18n/tech.ja";

/*
 * /products/grandhitek/technology — 대표 검색어 «드라이 펌프 에너지 절감».
 * 옛 쪽의 제품 특징·축 밀봉·IE4 모터·반도체 드라이 펌프 과제·공정 난제 대응·PPACS·GMR 에너지 절감을 옮기고,
 * GMR 5년 유틸리티 비용을 «대당 연간»으로 나눠 로케일 통화로 다시 보여 주는 OHI Tech 환산표를 더했다.
 * FAQ: 옛 7번(GMR 에너지) + 새 2문항.
 */

const KO: PageCopy = {
  title: "드라이 펌프 에너지 절감과 기술 — GMR 전력·비용 비교 | Grand Hitek",
  description:
    "Grand Hitek 드라이 펌프의 일체형 스테이터-로터, 3중 축 밀봉, 영구자석 모터, 온도 제어 기술과 공정 난제별 대응 방안. GMR 시리즈 소비전력과 5년 유틸리티 비용을 원화로 환산해 비교합니다.",
  keyword: "드라이 펌프 에너지 절감",
  keywords: "드라이 펌프 에너지 절감, 진공 펌프 전력 절감, 드라이 펌프 소비전력, 진공 펌프 유틸리티 비용, 드라이 펌프 축 밀봉, 영구자석 동기모터, PPACS, GMR, Grand Hitek",
  eyebrow: "TECHNOLOGY & ENERGY · 技术与节能",
  h1: "드라이 펌프 기술과 에너지 절감 — 구조·밀봉·온도 제어·전력",
  lead: "드라이 펌프의 수명과 운전 비용은 로터 구조, 축 밀봉, 모터, 그리고 공정에 맞춘 온도 제어에서 갈립니다. Grand Hitek이 공정 난제에 대응하는 방식과 GMR 시리즈의 소비전력·유틸리티 비용 비교를 한 쪽에 정리했습니다.",
  labels: {
    energySource: "비교 자료 출처: Grand Hitek 회사소개서(2025.12). 비교 대상 기종명(iXM·SGM)은 원문 표기입니다.",
    perTitle: "대당 연간 유틸리티 비용으로 다시 보기",
    perSub: "위 5년 비용(1,000대 기준)을 1대·1년 단위로 나누고 원화로 바꾼 OHI Tech 환산표입니다.",
    perCols: "등급|GMR|iXM|SGM|GMR과 SGM의 차이",
    perNote: "계산: 5년 비용 ÷ 1,000대 ÷ 5년. 환율은 2026년 10월 ECB 기준 교차 환산(1 RMB ≈ 198.6원)이며, 전력·질소·냉각수 단가는 원 자료의 가정값입니다. 실제 비용은 계약 단가와 운전 조건에 따라 다릅니다.",
  },
  blocks: [
    { kind: "slot", name: "tech" },
    { kind: "slot", name: "energy" },
    { kind: "slot", name: "perUnit" },
  ],
  faq: [
    {
      q: "GMR 시리즈의 에너지 절감 효과는 어느 정도인가요?",
      a: "소비전력은 GMR600 0.8 kW, GMR1200 1.0 kW로, 비교 대상 SGM600A·SGM1200A보다 각각 50%·44%(0.8 kW) 낮습니다. 600급·1200급 펌프 각 1,000대를 5년간 운전한다는 가정에서 전력·PCW·N₂ 비용은 각각 약 50%·49% 낮게 산출됐습니다. 실제 절감 효과는 공정·운전 조건에 따라 다릅니다.",
    },
    {
      q: "드라이 펌프에서 온도 제어가 왜 중요한가요?",
      a: "공정 부산물은 펌프 안 온도에 따라 굳거나(응축) 분해되거나(열분해) 본체와 반응합니다. 그래서 Metal Etch처럼 응축이 문제면 펌프 온도를 올리고, PEALD·WCVD처럼 열분해가 문제면 내부 가스 온도를 낮춥니다. Grand Hitek은 공정마다 질소 퍼지 설정도 달리하고, T·Z·L 온도 사양 모델을 둡니다.",
    },
    {
      q: "PPACS® 제품 컨셉은 무엇인가요?",
      a: "Grand Hitek의 제품 개발 방향으로, 성능 향상(Performance Enhanced)·전력 최적화(Power Optimized)·설치 면적 축소(Area Compacted)·비용 절감(Cost Reduced)·안전 보장(Safety Assured) 다섯 가지로 이뤄집니다. 2030년까지 진공 시스템의 에너지 소비·설치 면적·총소유비용을 각각 30~50% 줄이는 것을 목표로 제시하고 있습니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "Dry Pump Energy Savings and Technology | Grand Hitek",
  description:
    "How Grand Hitek dry pumps handle tough processes — rotor, shaft seals, motor and temperature control — and GMR power and utility cost in US dollars.",
  keyword: "dry pump energy savings",
  keywords: "dry pump energy savings, vacuum pump power reduction, dry pump power consumption, vacuum pump utility cost, dry pump shaft seal, permanent magnet synchronous motor, PPACS, GMR, Grand Hitek",
  eyebrow: "TECHNOLOGY & ENERGY · 技术与节能",
  h1: "Dry pump technology and energy savings — construction, sealing, temperature control and power",
  lead: "How long a dry pump lasts and what it costs to run come down to rotor design, shaft sealing, the motor and temperature control tuned to the process. This page gathers how Grand Hitek handles difficult process conditions and how the GMR series compares on power draw and utility cost.",
  labels: {
    energySource: "Comparison source: Grand Hitek company introduction (Dec 2025). Compared model names (iXM, SGM) are as written in the source.",
    perTitle: "The same data as annual cost per pump",
    perSub: "OHI Tech's conversion of the five-year cost above (1,000 pumps) into cost per pump per year, in US dollars.",
    perCols: "Class|GMR|iXM|SGM|GMR vs SGM",
    perNote: "Calculation: five-year cost ÷ 1,000 pumps ÷ 5 years. Exchange rate is the ECB cross rate of October 2026 (1 RMB ≈ US$0.150); electricity, nitrogen and cooling-water prices are the source's own assumptions. Actual cost depends on your tariffs and operating conditions.",
  },
  blocks: [
    { kind: "slot", name: "tech" },
    { kind: "slot", name: "energy" },
    { kind: "slot", name: "perUnit" },
  ],
  faq: [
    {
      q: "How much energy does the GMR series save?",
      a: "GMR600 draws 0.8 kW and GMR1200 1.0 kW — 50% and 44% (0.8 kW) less than the compared SGM600A and SGM1200A. Assuming 1,000 pumps each of the 600 and 1200 class running for five years, power, PCW and N₂ costs come out about 50% and 49% lower. Actual savings vary with process and operating conditions.",
    },
    {
      q: "Why does temperature control matter so much in a dry pump?",
      a: "Depending on the temperature inside the pump, process by-products either solidify (condensation), break down (thermal decomposition) or react with the pump body. Where condensation is the issue, as in metal etch, the pump is run hotter; where decomposition is the issue, as in PEALD or WCVD, the gas temperature inside is lowered. Grand Hitek also tailors nitrogen purge per process and offers T, Z and L temperature versions.",
    },
    {
      q: "What is the PPACS® product concept?",
      a: "It is Grand Hitek's product development direction, built on five goals: Performance Enhanced, Power Optimized, Area Compacted, Cost Reduced and Safety Assured. The company's stated aim is to cut the energy use, footprint and total cost of ownership of vacuum systems by 30–50% each by 2030.",
    },
  ],
};

export const TECH: L4Page = { ko: KO, en: EN, zh: TECH_ZH ?? EN, ja: TECH_JA ?? EN };
