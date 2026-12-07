import type { L4Page, PageCopy } from "./types";
import { ABOUT_ZH } from "./i18n/about.zh";
import { ABOUT_JA } from "./i18n/about.ja";

/*
 * /products/grandhitek/about — 대표 검색어 «Grand Hitek(그랜드하이텍, 通嘉科技)».
 * 옛 쪽의 회사 소개·연혁·거점·R&D·인증·자격을 옮기고(유지보수·오버홀 줄은 계약 ③로 뺌), 숫자 표(출처·시점 병기)를 더했다.
 * 숫자: 12-07 재수집 소개·자격·연혁 페이지(content-inventory §11). 등록자본은 중·영 불일치(#1) — 중문 홈·소개 20000万元(2억 위안) 채택(영문 honors 31.5 million yuan보다 큰 값, Jino 12-07 22:51).
 * FAQ: 옛 6번(인증·자격 — 특허 270+로) + 새 2문항.
 */

const KO: PageCopy = {
  title: "Grand Hitek(그랜드하이텍·通嘉科技) 회사 소개 — 연혁·거점·인증 | OHI Tech",
  description:
    "Grand Hitek(北京通嘉宏瑞科技股份有限公司)은 2012년 베이징에서 설립된 드라이 진공 펌프·진공 시스템 회사입니다. 연혁, 생산·R&D 거점, SEMI·ISO 인증, 특허와 숫자로 본 회사를 정리했습니다. 한국 공식 총판은 OHI Tech입니다.",
  keyword: "Grand Hitek 그랜드하이텍",
  keywords: "Grand Hitek, 그랜드하이텍, 그랜드 하이텍, 通嘉科技, 통가과기, 北京通嘉宏瑞科技, 진공 펌프 제조사, 중국 드라이 펌프 회사, Grand Hitek 한국 총판",
  eyebrow: "ABOUT GRAND HITEK · 关于通嘉",
  h1: "Grand Hitek(通嘉科技) 회사 소개",
  lead: "Grand Hitek(北京通嘉宏瑞科技股份有限公司)은 2012년 베이징에서 설립된 반도체 드라이 진공 펌프·진공 시스템 회사입니다. 중국 국가급 전정특신 '작은 거인' 기업으로 지정됐고, 2026년 일본과 싱가포르에 자회사를 세웠습니다. 한국에서는 OHI Tech가 공식 총판입니다.",
  labels: {},
  blocks: [
    { kind: "slot", name: "intro" },
    {
      kind: "table",
      id: "numbers",
      title: "숫자로 보는 Grand Hitek",
      sub: "회사 홈페이지·회사소개서에 나온 숫자를 출처와 시점을 붙여 모았습니다.",
      cols: ["항목", "값", "기준"],
      rows: [
        ["설립", "2012년 · 베이징 경제기술개발구(이좡)", "회사 소개"],
        ["임직원", "600명 이상(R&D 150명 이상, 약 25%)", "회사 소개"],
        ["공장 면적", "60,000㎡ 이상", "회사 소개 · 생산기지"],
        ["등록 자본", "2억 위안(20,000만 위안)", "회사 홈페이지"],
        ["등록 특허", "270건 이상(발명 특허 80건 이상)", "2015년 이후 누적"],
        ["누적 출하", "35,000대 이상(반도체 5,000대 이상)", "회사 소개"],
        ["최장 안정 운전", "30,000시간 이상", "회사 소개"],
        ["중국 본토 반도체 점유율", "15%", "2025년 · 회사 자료"],
        ["중국 내 디스플레이(FPD) 점유율", "65% 이상", "2024년 · 회사 자료"],
        ["태양광 셀 분야 점유율", "50% 이상", "2022–2023년 · 회사 자료"],
      ],
      note: "점유율과 출하 대수는 회사가 공개한 자료이며 제3자 검증 자료는 아닙니다.",
    },
    { kind: "slot", name: "company" },
    { kind: "slot", name: "certs" },
    {
      kind: "prose",
      id: "ohitech",
      title: "한국 공식 총판 OHI Tech",
      paras: [
        "OHI Tech는 Grand Hitek의 한국 공식 총판으로, 국내 고객의 제품 문의·모델 선정·견적·공급 창구를 맡습니다. 드라이 펌프, 통합 진공 시스템, 분자 펌프, 배가스 처리 장치, 칠러 모두 OHI Tech를 통해 검토하실 수 있습니다.",
        "공정 조건과 설치 환경을 알려 주시면 Grand Hitek 사양 자료를 바탕으로 맞는 모델을 고르고, 한국어 사양 요약과 견적을 함께 보내 드립니다.",
      ],
      alt: true,
    },
  ],
  faq: [
    {
      q: "어떤 인증과 자격을 보유하고 있나요?",
      a: "제품은 SEMI S2-0724·S6-0618·S8-0218·S22·F47-0706, ETL·UL·CE, ISO 9001:2015·ISO 14001:2015·ISO 45001:2018 인증을 보유하고 있습니다. 회사는 ISO 27001·GB/T 29490 체계 인증을 갖췄고, 국가급 전정특신 '작은 거인(小巨人)' 기업, 고신기술기업으로 지정됐으며 2015년 이후 누적 등록 특허는 270건 이상입니다.",
    },
    {
      q: "Grand Hitek은 어떤 회사인가요?",
      a: "北京通嘉宏瑞科技股份有限公司(약칭 通嘉科技, 영문 Grand Hitek)는 2012년 베이징에서 설립된 진공 장비 회사입니다. 반도체용 드라이 진공 펌프와 진공 시스템을 중심으로 분자 펌프, 통합 시스템, 배가스 처리 장치, 칠러를 개발·생산하며, 반도체·디스플레이·태양광·2차전지·LED 분야에 공급합니다.",
    },
    {
      q: "Grand Hitek 본사에 직접 문의해야 하나요?",
      a: "한국 고객의 제품 문의와 견적은 공식 총판 OHI Tech가 받습니다. 이 쪽 아래의 문의 버튼으로 공정 조건을 남겨 주시면 OHI Tech가 Grand Hitek 자료를 바탕으로 회신합니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "About Grand Hitek (通嘉科技) — History and Sites | OHI Tech",
  description:
    "Grand Hitek, founded in Beijing in 2012, makes dry vacuum pumps and vacuum systems. History, sites, certifications and figures; OHI Tech sells in Korea.",
  keyword: "Grand Hitek",
  keywords: "Grand Hitek, Grandhitek, 通嘉科技, Beijing Grand Hitek, vacuum pump manufacturer, Chinese dry pump maker, Grand Hitek Korea distributor",
  eyebrow: "ABOUT GRAND HITEK · 关于通嘉",
  h1: "About Grand Hitek (通嘉科技)",
  lead: "Grand Hitek (Beijing Grand Hitek Co., Ltd.) was founded in Beijing in 2012 and makes dry vacuum pumps and vacuum systems for semiconductor production. It has been named a national-level specialised 'Little Giant' enterprise in China and set up subsidiaries in Japan and Singapore in 2026. In Korea, OHI Tech is its official distributor.",
  labels: {},
  blocks: [
    { kind: "slot", name: "intro" },
    {
      kind: "table",
      id: "numbers",
      title: "Grand Hitek in figures",
      sub: "Figures from the company website and company introduction, each with its source and reference period.",
      cols: ["Item", "Value", "Basis"],
      rows: [
        ["Founded", "2012 · Beijing Economic-Technological Development Area (Yizhuang)", "Company profile"],
        ["Employees", "600+ (150+ in R&D, about 25%)", "Company profile"],
        ["Factory floor area", "60,000㎡+", "Company profile · production sites"],
        ["Registered capital", "RMB 200 million (20,000 × 10,000 yuan)", "Company website"],
        ["Granted patents", "270+ (80+ invention patents)", "Cumulative since 2015"],
        ["Units shipped", "35,000+ (5,000+ for semiconductor)", "Company profile"],
        ["Longest stable run", "30,000+ hours", "Company profile"],
        ["Semiconductor share, mainland China", "15%", "2025 · company data"],
        ["Flat-panel display share, China", "65%+", "2024 · company data"],
        ["PV cell share", "50%+", "2022–2023 · company data"],
      ],
      note: "Market shares and shipment counts are figures published by the company, not third-party verified data.",
    },
    { kind: "slot", name: "company" },
    { kind: "slot", name: "certs" },
    {
      kind: "prose",
      id: "ohitech",
      title: "OHI Tech, the official distributor in Korea",
      paras: [
        "OHI Tech is Grand Hitek's official distributor in Korea and handles product inquiries, model selection, quotations and supply for customers in the country. Dry pumps, integrated vacuum systems, molecular pumps, abatement systems and chillers can all be reviewed through OHI Tech.",
        "Tell us your process conditions and installation environment, and we will pick a suitable model from Grand Hitek's specification data and send you a specification summary together with a quotation.",
      ],
      alt: true,
    },
  ],
  faq: [
    {
      q: "What certifications and qualifications does Grand Hitek hold?",
      a: "The pumps hold SEMI S2-0724, S6-0618, S8-0218, S22 and F47-0706; ETL, UL and CE; and ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018. The company holds ISO 27001 and GB/T 29490 management system certifications and is a national-level specialized and sophisticated 'Little Giant' enterprise and a certified high-tech enterprise, with 270+ authorized patents since 2015.",
    },
    {
      q: "What kind of company is Grand Hitek?",
      a: "Beijing Grand Hitek Co., Ltd. (通嘉科技) is a vacuum equipment maker founded in Beijing in 2012. Centred on dry vacuum pumps and vacuum systems for semiconductor production, it also develops and builds molecular pumps, integrated systems, abatement units and chillers, and supplies the semiconductor, display, solar, battery and LED industries.",
    },
    {
      q: "Should I contact Grand Hitek headquarters directly?",
      a: "Product inquiries and quotations from customers in Korea are handled by OHI Tech, the official distributor. Leave your process conditions through the inquiry button at the bottom of this page and OHI Tech will reply based on Grand Hitek's data.",
    },
  ],
};

export const ABOUT: L4Page = { ko: KO, en: EN, zh: ABOUT_ZH ?? EN, ja: ABOUT_JA ?? EN };
