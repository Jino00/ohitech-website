import type { L4Page } from "./types";
import { IMG } from "./legacy";

/*
 * 브랜드 홈(/products/grandhitek) — 대표 검색어 «드라이 진공 펌프»(옛 /products/vacuum-pump title 머리 계승).
 * 사실은 제조사 홈페이지·회사소개서(content-inventory.md), 문장은 새로 쓴다.
 * FAQ: 옛 쪽 1번(구매처)·3번(적용 산업)·9번(제품군 — 유지보수·코팅 서비스 문장은 계약 ③로 뺌)을 옮겼다.
 */

export const HOME: L4Page = {
  ko: {
    title: "드라이 진공 펌프 | Grand Hitek 한국 총판 — OHI Tech",
    description:
      "Grand Hitek(通嘉科技) 한국 공식 총판 OHI Tech. 반도체·디스플레이·태양광·2차전지 공정용 드라이 진공 펌프와 통합 진공 시스템, 분자 펌프, 배가스 처리 장치, 칠러를 공정에 맞게 골라 견적합니다.",
    keyword: "드라이 진공 펌프",
    keywords: "드라이 진공 펌프, 드라이 펌프, 건식 진공 펌프, 반도체 진공 펌프, Grand Hitek, 그랜드하이텍, 通嘉科技, 진공 펌프 총판, 통합 진공 시스템, 분자 펌프, 스크러버, 칠러",
    eyebrow: "GRAND HITEK · 通嘉科技",
    h1: "공정에 맞는 드라이 진공 펌프, 한국 공식 총판이 고릅니다",
    lead: "반도체·디스플레이·태양광·2차전지 공정용 드라이 진공 펌프와 통합 진공 시스템, 분자 펌프, 배가스 처리 장치와 칠러까지. OHI Tech가 공정 조건에 맞는 모델 선정부터 견적·공급까지 한국에서 직접 맡습니다.",
    labels: {
      heroPrimary: "공정별 모델 선정 문의",
      heroSecondary: "전체 라인업 보기",
      industriesTitle: "적용 산업",
      industriesSub: "산업을 고르면 그 산업의 공정과 권장 시리즈를 모아 보여 줍니다.",
    },
    blocks: [
      { kind: "slot", name: "stats" },
      {
        kind: "cards",
        id: "products",
        title: "제품",
        sub: "제품군을 고르면 시리즈별 사양과 공정별 권장 모델이 있는 쪽으로 이동합니다.",
        items: [
          { title: "드라이 진공 펌프", tag: "GLR · GMR · GHC · GS · GHR · GT", body: "최대 배기속도 110 – 5,500 m³/h. 루츠·클로·스크루 세 가지 구조 가운데 공정 가스와 부산물 조건에 맞는 시리즈를 고릅니다.", img: { src: `${IMG}/glr.webp`, w: 640, h: 621 }, page: "dry" },
          { title: "통합 진공 시스템", tag: "Mizar · Megrez · Merak · Alioth · Phecda", body: "펌프·부스터·배가스 처리를 한 프레임에 묶어 배관 연결과 설치 면적을 줄이는 다섯 기종입니다.", img: { src: `${IMG}/system-merak.webp`, w: 560, h: 557 }, page: "system" },
          { title: "분자 펌프", tag: "GTP-M · GTP-G/L · GTP-H", body: "N₂ 90 – 4,200 L/s. 자기부상형, 그리스 윤활형, 계측기용 소형까지 고진공 단계를 맡습니다.", img: { src: `${IMG}/gtp-m.webp`, w: 372, h: 480 }, page: "molecular" },
          { title: "배가스 처리 장치", tag: "GLS 시리즈 · 스크러버", body: "전기 가열·연소·플라즈마·촉매 복합의 네 가지 방식으로 공정 배기가스를 정화합니다. 한 대 설치 면적 0.80 ㎡.", img: { src: `${IMG}/gls-heat.webp`, w: 340, h: 368 }, page: "abatement" },
          { title: "칠러", tag: "GLC 시리즈 · 온도 컨트롤러", body: "-80 ℃부터 +200 ℃까지 구간을 나눠 맡는 다섯 모델로 식각·CVD·ALD 장비의 온도를 맞춥니다.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
        ],
      },
      { kind: "slot", name: "industries", alt: true },
      {
        kind: "cards",
        id: "shortcuts",
        title: "바로 가기",
        cols: 4,
        items: [
          { title: "공정별 선정 가이드", body: "식각·CVD·ALD·이온주입 등 반도체 공정마다 어떤 시리즈가 맞는지 과제별로 정리했습니다.", page: "semi", hash: "selection" },
          { title: "에너지 절감", body: "GMR 시리즈 소비전력과 5년 유틸리티 비용을 비교 대상과 함께 원화로 환산해 봅니다.", page: "tech", hash: "energy" },
          { title: "카탈로그", body: "모델명 읽는 법과 속도 등급별 모델, 다른 회사 장비와 대응되는 모델을 한 표로 봅니다.", page: "dry", hash: "catalog" },
          { title: "자주 묻는 질문", body: "구매 창구, 산업별 쓰임, 제품군 구성처럼 처음 문의할 때 많이 묻는 내용입니다.", page: "home", hash: "faq" },
        ],
      },
      { kind: "slot", name: "systemMap" },
      {
        kind: "table",
        id: "choose",
        title: "어떤 제품군이 필요한가요",
        sub: "하려는 일에서 출발해 제품군과 시리즈를 좁히는 OHI Tech 선정표입니다.",
        cols: ["하려는 일", "제품군", "먼저 볼 시리즈·모델", "자세히"],
        rows: [
          ["대기압에서 공정 압력까지 챔버 배기(포어라인)", "드라이 진공 펌프", "GLR · GMR · GHC · GS · GHR · GT", "드라이 진공 펌프"],
          ["분진·부산물이 많은 CVD·ALD 배기", "드라이 진공 펌프(클로)", "GHC · GS", "드라이 진공 펌프"],
          ["식각·이온주입 챔버, 저전력이 중요한 라인", "드라이 진공 펌프(루츠)", "GMR", "기술·에너지"],
          ["수소를 많이 흘리는 MOCVD·에피·HJT", "드라이 진공 펌프(루츠)", "GHR", "반도체 · 태양광"],
          ["2차전지·잉곳 성장 같은 산업용 진공", "드라이 진공 펌프(스크루)", "GT", "2차전지"],
          ["10⁻⁶ Pa급 고진공을 만드는 단계", "분자 펌프", "GTP-M · GTP-G/L · GTP-H", "분자 펌프"],
          ["펌프와 처리 장치를 한 프레임으로 묶어 면적·배관 줄이기", "통합 진공 시스템", "Mizar · Merak · Alioth · Phecda · Megrez", "통합 진공 시스템"],
          ["가연성·부식성·PFC 배기가스 정화", "배가스 처리 장치", "GLS-H · GLS-B · GLS-P · 촉매 복합", "배가스 처리"],
          ["챔버·전극 온도 제어", "칠러", "GLC-U · P · R · C · H", "칠러"],
        ],
        note: "실제 선정은 공정 가스·부산물·필요 배기속도·설치 조건을 확인한 뒤 확정합니다.",
        alt: true,
      },
      {
        kind: "prose",
        id: "distributor",
        title: "한국 공식 총판 OHI Tech가 맡는 일",
        paras: [
          "OHI Tech는 Grand Hitek(北京通嘉宏瑞科技股份有限公司)의 한국 공식 총판입니다. 국내 반도체·디스플레이·태양광·2차전지 현장에서 Grand Hitek 장비를 들이려면 OHI Tech가 하나의 창구가 됩니다.",
          "문의를 받으면 공정 이름과 챔버 수, 공정 가스와 부산물, 필요한 배기속도와 도달 압력, 설치 공간과 전원·냉각수 조건부터 확인합니다. 이 조건으로 시리즈와 모델을 좁힌 뒤 사양표와 함께 견적을 보내 드립니다.",
          "Grand Hitek은 드라이 펌프부터 분자 펌프, 통합 시스템, 배가스 처리 장치, 칠러까지 진공 라인의 주요 장비를 한 회사에서 만듭니다. 여러 장비를 함께 검토하면 연결 순서와 설치 면적을 한 번에 맞춰 볼 수 있습니다.",
        ],
      },
    ],
    faq: [
      {
        q: "Grand Hitek(通嘉科技) 드라이 진공 펌프는 한국에서 어디서 구매하나요?",
        a: "OHI Tech가 Grand Hitek(北京通嘉宏瑞科技股份有限公司)의 한국 공식 총판입니다. 드라이 펌프·통합 진공 시스템·분자 펌프·배가스 처리 장치·칠러의 모델 선정과 견적 문의를 OHI Tech에서 받습니다.",
      },
      {
        q: "반도체 외에 어떤 산업에 쓰이나요?",
        a: "디스플레이(PECVD·식각은 GHC, PVD·LL/TC·증착·Lami 합착은 GLR), 태양광(잉곳 성장과 셀 PECVD·LPCVD·ALD는 GS, 모듈 라미네이션은 GLR-P, HJT는 GHR), 2차전지(슬러리·주액·건조 등은 스크루형 GT, GLR도 적용), LED·산업용 진공에 쓰입니다. 회사 자료 기준으로 디스플레이 분야 중국 내 점유율은 65%(2024), 태양광 셀 분야는 50%(2023)를 넘었습니다.",
      },
      {
        q: "드라이 펌프 외에 어떤 제품이 있나요?",
        a: "통합 진공 시스템 5종(Mizar·Megrez·Merak·Alioth·Phecda), GTP 분자 펌프(자기부상 GTP-M, 그리스 윤활 GTP-G·L, 계측기용 GTP-H), GLS 배가스 처리 장치(스크러버) 4종, GLC 칠러 5종이 있습니다. 쪽마다 사양과 맞는 공정을 정리해 두었습니다.",
      },
    ],
  },
  en: {
    title: "Dry Vacuum Pumps | Grand Hitek Korea Distributor — OHI Tech",
    description:
      "OHI Tech, Grand Hitek's official distributor in Korea, selects and quotes dry vacuum pumps, molecular pumps, integrated systems, scrubbers and chillers.",
    keyword: "dry vacuum pump",
    keywords: "dry vacuum pump, dry pump, semiconductor vacuum pump, Grand Hitek, Grandhitek, 通嘉科技, Korea distributor, integrated vacuum system, molecular pump, scrubber, chiller",
    eyebrow: "GRAND HITEK · 通嘉科技",
    h1: "The right dry vacuum pump for your process, selected by the official Korea distributor",
    lead: "Dry vacuum pumps, integrated vacuum systems, molecular pumps, abatement units and chillers for semiconductor, display, solar PV and battery production. In Korea, OHI Tech takes you from model selection to quotation and delivery.",
    labels: {
      heroPrimary: "Ask for a process-based selection",
      heroSecondary: "See the full lineup",
      industriesTitle: "Industries",
      industriesSub: "Pick an industry to see its processes and the series recommended for each one.",
    },
    blocks: [
      { kind: "slot", name: "stats" },
      {
        kind: "cards",
        id: "products",
        title: "Products",
        sub: "Choose a product family to open its page with series specifications and process recommendations.",
        items: [
          { title: "Dry vacuum pumps", tag: "GLR · GMR · GHC · GS · GHR · GT", body: "Maximum pumping speed from 110 to 5,500 m³/h. Choose among Roots, claw and screw designs according to the gases and by-products your process produces.", img: { src: `${IMG}/glr.webp`, w: 640, h: 621 }, page: "dry" },
          { title: "Integrated vacuum systems", tag: "Mizar · Megrez · Merak · Alioth · Phecda", body: "Five platforms that put pumps, boosters and abatement in one frame to cut hookup work and floor space.", img: { src: `${IMG}/system-merak.webp`, w: 560, h: 557 }, page: "system" },
          { title: "Molecular pumps", tag: "GTP-M · GTP-G/L · GTP-H", body: "N₂ 90 to 4,200 L/s. Maglev, grease-lubricated and compact instrument pumps for the high-vacuum stage.", img: { src: `${IMG}/gtp-m.webp`, w: 372, h: 480 }, page: "molecular" },
          { title: "Abatement systems", tag: "GLS series · scrubbers", body: "Four treatment routes — electric heat, burn, plasma and catalyst hybrid — in a cabinet that occupies 0.80 ㎡.", img: { src: `${IMG}/gls-heat.webp`, w: 340, h: 368 }, page: "abatement" },
          { title: "Chillers", tag: "GLC series · temperature control units", body: "Five models that split the range from -80 ℃ to +200 ℃ to hold etch, CVD and ALD tools at temperature.", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
        ],
      },
      { kind: "slot", name: "industries", alt: true },
      {
        kind: "cards",
        id: "shortcuts",
        title: "Shortcuts",
        cols: 4,
        items: [
          { title: "Selection guide by process", body: "Which series fits etch, CVD, ALD or implant, laid out against the problems each process creates.", page: "semi", hash: "selection" },
          { title: "Energy savings", body: "GMR power draw and five-year utility cost next to the compared pumps, converted to US dollars.", page: "tech", hash: "energy" },
          { title: "Catalog", body: "How to read a model name, models by speed class and the models they correspond to from other makers.", page: "dry", hash: "catalog" },
          { title: "FAQ", body: "Where to buy, which industries use the pumps and what the product range covers.", page: "home", hash: "faq" },
        ],
      },
      { kind: "slot", name: "systemMap" },
      {
        kind: "table",
        id: "choose",
        title: "Which product family do you need?",
        sub: "OHI Tech's selection table: start from the job to be done and narrow down to a family and series.",
        cols: ["What you need to do", "Product family", "Series or models to check first", "Where to read more"],
        rows: [
          ["Pump a chamber down from atmosphere to process pressure (foreline)", "Dry vacuum pump", "GLR · GMR · GHC · GS · GHR · GT", "Dry pumps"],
          ["Exhaust CVD or ALD steps that leave heavy powder and by-products", "Dry vacuum pump (claw)", "GHC · GS", "Dry pumps"],
          ["Etch and implant chambers where low power draw matters", "Dry vacuum pump (Roots)", "GMR", "Technology"],
          ["MOCVD, epitaxy or HJT steps with large hydrogen flows", "Dry vacuum pump (Roots)", "GHR", "Semiconductor · Solar PV"],
          ["Industrial vacuum such as battery lines and crystal pulling", "Dry vacuum pump (screw)", "GT", "Battery"],
          ["Reach high vacuum in the 10⁻⁶ Pa range", "Molecular pump", "GTP-M · GTP-G/L · GTP-H", "Molecular pumps"],
          ["Combine pumps and treatment in one frame to save space and piping", "Integrated vacuum system", "Mizar · Merak · Alioth · Phecda · Megrez", "Integrated systems"],
          ["Clean flammable, corrosive or PFC exhaust", "Abatement system", "GLS-H · GLS-B · GLS-P · catalyst hybrid", "Abatement"],
          ["Control chamber and electrode temperature", "Chiller", "GLC-U · P · R · C · H", "Chillers"],
        ],
        note: "The final choice is confirmed after we check process gases, by-products, required pumping speed and installation conditions.",
        alt: true,
      },
      {
        kind: "prose",
        id: "distributor",
        title: "What OHI Tech does as the official distributor in Korea",
        paras: [
          "OHI Tech is the official Korean distributor of Grand Hitek (Beijing Grand Hitek Co., Ltd.). Semiconductor, display, solar and battery manufacturers in Korea can source the full Grand Hitek range through OHI Tech as a single point of contact.",
          "When an inquiry comes in, we first confirm the process name and chamber count, the gases and by-products involved, the pumping speed and base pressure you need, and the floor space, power and cooling water available. With that we narrow the field to a series and model and send a quotation together with the specification sheet.",
          "Grand Hitek builds most of the equipment in a vacuum line in-house, from dry pumps and molecular pumps to integrated systems, abatement units and chillers. Reviewing several of them together lets you settle the connection sequence and the floor plan in one pass.",
        ],
      },
    ],
    faq: [
      {
        q: "Where can I buy Grand Hitek (通嘉科技) dry vacuum pumps in Korea?",
        a: "OHI Tech is the official Korean distributor of Grand Hitek (Beijing Grand Hitek Co., Ltd.). Model selection and quotation requests for its dry pumps, integrated vacuum systems, molecular pumps, abatement systems and chillers all go through OHI Tech.",
      },
      {
        q: "Which industries besides semiconductor use these pumps?",
        a: "Display lines use GHC for PECVD and etch and GLR for PVD, LL/TC, evaporation and lamination; solar PV uses GS for crystal pulling and cell PECVD, LPCVD and ALD, GLR-P for module lamination and GHR for HJT; battery plants use the screw-type GT for slurry, filling and drying steps, with GLR also applicable; LED and general industrial vacuum are covered as well. According to company data, Grand Hitek's domestic share topped 65% in displays (2024) and 50% in PV cells (2023).",
      },
      {
        q: "What else does Grand Hitek make besides dry pumps?",
        a: "Five integrated vacuum systems (Mizar, Megrez, Merak, Alioth, Phecda), GTP molecular pumps (maglev GTP-M, grease-lubricated GTP-G/L and the compact GTP-H for instruments), four GLS abatement routes and five GLC chillers. Each family has its own page with specifications and matching processes.",
      },
    ],
  },
  zh: {
    title: "干式真空泵 | Grand Hitek 韩国官方总代理 — OHI Tech",
    description:
      "OHI Tech 是 Grand Hitek（通嘉科技）在韩国的官方总代理，针对半导体、显示面板、光伏、锂电池工艺，为客户挑选干式真空泵、集成真空系统、分子泵、尾气处理设备与温控机并报价。",
    keyword: "干式真空泵",
    keywords: "干式真空泵, 干泵, 半导体真空泵, 通嘉科技, Grand Hitek, 韩国总代理, 集成真空系统, 分子泵, 尾气处理, 温控机",
    eyebrow: "GRAND HITEK · 通嘉科技",
    h1: "按工艺挑选干式真空泵，由韩国官方总代理把关",
    lead: "覆盖半导体、显示面板、光伏和锂电池产线的干式真空泵、集成真空系统、分子泵，以及尾气处理设备与温控机。在韩国，从选型、报价到供货都由 OHI Tech 直接负责。",
    labels: {
      heroPrimary: "按工艺咨询选型",
      heroSecondary: "查看全部产品",
      industriesTitle: "应用行业",
      industriesSub: "选择行业后，可以看到该行业的工艺和每道工艺建议使用的系列。",
    },
    blocks: [
      { kind: "slot", name: "stats" },
      {
        kind: "cards",
        id: "products",
        title: "产品",
        sub: "点开产品线，即可进入各系列规格与工艺建议型号的页面。",
        items: [
          { title: "干式真空泵", tag: "GLR · GMR · GHC · GS · GHR · GT", body: "最大抽速 110 – 5,500 m³/h。在罗茨、爪式、螺杆三种结构中，按工艺气体与副产物的情况选定系列。", img: { src: `${IMG}/glr.webp`, w: 640, h: 621 }, page: "dry" },
          { title: "集成真空系统", tag: "Mizar · Megrez · Merak · Alioth · Phecda", body: "把泵、增压泵和尾气处理放进同一机架，减少管路连接和占地的五款机型。", img: { src: `${IMG}/system-merak.webp`, w: 560, h: 557 }, page: "system" },
          { title: "分子泵", tag: "GTP-M · GTP-G/L · GTP-H", body: "N₂ 90 – 4,200 L/s。磁悬浮型、脂润滑型以及仪器用小型泵，负责高真空段。", img: { src: `${IMG}/gtp-m.webp`, w: 372, h: 480 }, page: "molecular" },
          { title: "尾气处理设备", tag: "GLS 系列 · Scrubber", body: "电加热、燃烧、等离子、催化复合四种路线处理工艺废气，单台只占 0.80 ㎡。", img: { src: `${IMG}/gls-heat.webp`, w: 340, h: 368 }, page: "abatement" },
          { title: "温控机", tag: "GLC 系列 · Chiller", body: "五个型号分段覆盖 -80 ℃ 到 +200 ℃，为刻蚀、CVD、ALD 设备控温。", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
        ],
      },
      { kind: "slot", name: "industries", alt: true },
      {
        kind: "cards",
        id: "shortcuts",
        title: "快速入口",
        cols: 4,
        items: [
          { title: "按工艺选型指南", body: "刻蚀、CVD、ALD、离子注入等半导体工艺各适合哪个系列，按工艺难点整理。", page: "semi", hash: "selection" },
          { title: "节能对比", body: "GMR 系列的功耗与五年公用工程费用，与对比机型放在一起看。", page: "tech", hash: "energy" },
          { title: "型号目录", body: "型号命名的读法、各抽速等级的型号，以及与其他品牌设备相对应的型号。", page: "dry", hash: "catalog" },
          { title: "常见问题", body: "购买渠道、行业用途、产品线构成等首次咨询时常问的内容。", page: "home", hash: "faq" },
        ],
      },
      { kind: "slot", name: "systemMap" },
      {
        kind: "table",
        id: "choose",
        title: "您需要哪一类产品？",
        sub: "OHI Tech 选型表：从要解决的问题出发，逐步缩小到产品线和系列。",
        cols: ["要做的事", "产品线", "优先查看的系列/型号", "详细页面"],
        rows: [
          ["把腔体从大气抽到工艺压力（前级）", "干式真空泵", "GLR · GMR · GHC · GS · GHR · GT", "干式真空泵"],
          ["粉尘和副产物较多的 CVD、ALD 排气", "干式真空泵（爪式）", "GHC · GS", "干式真空泵"],
          ["刻蚀和离子注入腔体，看重低功耗", "干式真空泵（罗茨）", "GMR", "技术与节能"],
          ["通入大量氢气的 MOCVD、外延、HJT", "干式真空泵（罗茨）", "GHR", "半导体 · 光伏"],
          ["电池产线、单晶拉制等工业真空", "干式真空泵（螺杆）", "GT", "锂电池"],
          ["获得 10⁻⁶ Pa 级高真空", "分子泵", "GTP-M · GTP-G/L · GTP-H", "分子泵"],
          ["泵与处理装置合并到一个机架，省空间、省管路", "集成真空系统", "Mizar · Merak · Alioth · Phecda · Megrez", "集成真空系统"],
          ["净化可燃、腐蚀性或含 PFC 的废气", "尾气处理设备", "GLS-H · GLS-B · GLS-P · 催化复合", "尾气处理"],
          ["控制腔体与电极温度", "温控机", "GLC-U · P · R · C · H", "温控机"],
        ],
        note: "最终型号要在确认工艺气体、副产物、所需抽速和安装条件之后确定。",
        alt: true,
      },
      {
        kind: "prose",
        id: "distributor",
        title: "韩国官方总代理 OHI Tech 做什么",
        paras: [
          "OHI Tech 是 Grand Hitek（北京通嘉宏瑞科技股份有限公司）在韩国的官方总代理。韩国的半导体、显示面板、光伏和锂电池工厂引进 Grand Hitek 设备，都可以通过 OHI Tech 这一个窗口办理。",
          "收到咨询后，我们先确认工艺名称和腔体数量、工艺气体与副产物、需要的抽速和极限压力，以及安装空间、电源和冷却水条件。据此缩小到具体系列和型号，再连同规格表一起提供报价。",
          "Grand Hitek 自己生产真空产线上的大部分主要设备，从干泵、分子泵到集成系统、尾气处理和温控机。把几类设备放在一起评估，可以一次定好连接顺序和占地布局。",
        ],
      },
    ],
    faq: [
      {
        q: "在韩国从哪里购买 Grand Hitek（通嘉科技）干式真空泵？",
        a: "OHI Tech 是 Grand Hitek 在韩国的官方总代理。干泵、集成真空系统、分子泵、尾气处理设备和温控机的选型与报价，都由 OHI Tech 受理。",
      },
      {
        q: "除了半导体，还用在哪些行业？",
        a: "显示面板产线的 PECVD 和刻蚀用 GHC，PVD、LL/TC、蒸镀、贴合用 GLR；光伏的拉晶及电池片 PECVD、LPCVD、ALD 用 GS，组件层压用 GLR-P，HJT 用 GHR；锂电池的浆料、注液、烘烤等工序用螺杆式 GT，GLR 也可使用；此外还用于 LED 和一般工业真空。按公司数据，显示领域国内份额在 2024 年超过 65%，光伏电池片在 2023 年超过 50%。",
      },
      {
        q: "干泵之外还有哪些产品？",
        a: "有 5 款集成真空系统（Mizar、Megrez、Merak、Alioth、Phecda），GTP 分子泵（磁悬浮 GTP-M、脂润滑 GTP-G/L、仪器用 GTP-H），4 种路线的 GLS 尾气处理设备，以及 5 款 GLC 温控机。各产品线都有单独页面介绍规格和适用工艺。",
      },
    ],
  },
  ja: {
    title: "ドライ真空ポンプ | Grand Hitek 韓国総代理店 — OHI Tech",
    description:
      "OHI TechはGrand Hitek（通嘉科技）の韓国公式総代理店です。半導体・ディスプレイ・太陽光・二次電池向けのドライ真空ポンプ、統合真空システム、分子ポンプ、排ガス処理装置、チラーをプロセスに合わせて選び、お見積りします。",
    keyword: "ドライ真空ポンプ",
    keywords: "ドライ真空ポンプ, ドライポンプ, 半導体 真空ポンプ, Grand Hitek, 通嘉科技, 韓国総代理店, 統合真空システム, 分子ポンプ, スクラバー, チラー",
    eyebrow: "GRAND HITEK · 通嘉科技",
    h1: "プロセスに合うドライ真空ポンプを、韓国公式総代理店が選びます",
    lead: "半導体・ディスプレイ・太陽光・二次電池向けのドライ真空ポンプ、統合真空システム、分子ポンプ、さらに排ガス処理装置とチラーまで。韓国ではOHI Techがモデル選定から見積り・供給まで直接担当します。",
    labels: {
      heroPrimary: "プロセス別の選定を相談",
      heroSecondary: "ラインアップを見る",
      industriesTitle: "適用産業",
      industriesSub: "産業を選ぶと、その産業のプロセスと推奨シリーズをまとめて表示します。",
    },
    blocks: [
      { kind: "slot", name: "stats" },
      {
        kind: "cards",
        id: "products",
        title: "製品",
        sub: "製品群を選ぶと、シリーズ別の仕様とプロセス別の推奨モデルをまとめたページに移動します。",
        items: [
          { title: "ドライ真空ポンプ", tag: "GLR · GMR · GHC · GS · GHR · GT", body: "最大排気速度110〜5,500 m³/h。ルーツ・クロー・スクリューの3構造から、プロセスガスと副生成物に合うシリーズを選びます。", img: { src: `${IMG}/glr.webp`, w: 640, h: 621 }, page: "dry" },
          { title: "統合真空システム", tag: "Mizar · Megrez · Merak · Alioth · Phecda", body: "ポンプ・ブースター・排ガス処理を一つのフレームにまとめ、配管接続と設置面積を減らす5機種です。", img: { src: `${IMG}/system-merak.webp`, w: 560, h: 557 }, page: "system" },
          { title: "分子ポンプ", tag: "GTP-M · GTP-G/L · GTP-H", body: "N₂ 90〜4,200 L/s。磁気浮上型、グリース潤滑型、計測機器用の小型まで高真空段を担います。", img: { src: `${IMG}/gtp-m.webp`, w: 372, h: 480 }, page: "molecular" },
          { title: "排ガス処理装置", tag: "GLSシリーズ・スクラバー", body: "電気加熱・燃焼・プラズマ・触媒複合の4方式でプロセス排ガスを浄化します。1台の設置面積は0.80 ㎡。", img: { src: `${IMG}/gls-heat.webp`, w: 340, h: 368 }, page: "abatement" },
          { title: "チラー", tag: "GLCシリーズ・温調機", body: "-80 ℃から+200 ℃までを5モデルで分担し、エッチング・CVD・ALD装置の温度を合わせます。", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
        ],
      },
      { kind: "slot", name: "industries", alt: true },
      {
        kind: "cards",
        id: "shortcuts",
        title: "クイックリンク",
        cols: 4,
        items: [
          { title: "プロセス別の選定ガイド", body: "エッチング・CVD・ALD・イオン注入など、半導体プロセスごとに合うシリーズを課題別に整理しました。", page: "semi", hash: "selection" },
          { title: "省エネ", body: "GMRシリーズの消費電力と5年間のユーティリティ費用を、比較対象と並べて円換算で確認できます。", page: "tech", hash: "energy" },
          { title: "カタログ", body: "型番の読み方、速度クラス別のモデル、他社装置と対応するモデルを一つの表で確認できます。", page: "dry", hash: "catalog" },
          { title: "よくある質問", body: "購入窓口、産業別の用途、製品群の構成など、初めてのお問い合わせでよく聞かれる内容です。", page: "home", hash: "faq" },
        ],
      },
      { kind: "slot", name: "systemMap" },
      {
        kind: "table",
        id: "choose",
        title: "どの製品群が必要ですか",
        sub: "やりたいことから出発し、製品群とシリーズを絞り込むOHI Techの選定表です。",
        cols: ["やりたいこと", "製品群", "まず見るシリーズ・モデル", "詳細ページ"],
        rows: [
          ["大気圧からプロセス圧力までチャンバーを排気（フォアライン）", "ドライ真空ポンプ", "GLR · GMR · GHC · GS · GHR · GT", "ドライ真空ポンプ"],
          ["粉じん・副生成物の多いCVD・ALDの排気", "ドライ真空ポンプ（クロー）", "GHC · GS", "ドライ真空ポンプ"],
          ["エッチング・イオン注入チャンバー、低消費電力が重要なライン", "ドライ真空ポンプ（ルーツ）", "GMR", "技術・省エネ"],
          ["水素を大量に流すMOCVD・エピ・HJT", "ドライ真空ポンプ（ルーツ）", "GHR", "半導体・太陽光"],
          ["二次電池・インゴット育成などの産業用真空", "ドライ真空ポンプ（スクリュー）", "GT", "二次電池"],
          ["10⁻⁶ Pa級の高真空をつくる段階", "分子ポンプ", "GTP-M · GTP-G/L · GTP-H", "分子ポンプ"],
          ["ポンプと処理装置を一つのフレームにまとめ面積と配管を減らす", "統合真空システム", "Mizar · Merak · Alioth · Phecda · Megrez", "統合真空システム"],
          ["可燃性・腐食性・PFCを含む排ガスの浄化", "排ガス処理装置", "GLS-H · GLS-B · GLS-P · 触媒複合", "排ガス処理"],
          ["チャンバー・電極の温度制御", "チラー", "GLC-U · P · R · C · H", "チラー"],
        ],
        note: "最終的な選定は、プロセスガス・副生成物・必要な排気速度・設置条件を確認したうえで確定します。",
        alt: true,
      },
      {
        kind: "prose",
        id: "distributor",
        title: "韓国公式総代理店OHI Techが担うこと",
        paras: [
          "OHI TechはGrand Hitek（北京通嘉宏瑞科技股份有限公司）の韓国公式総代理店です。韓国の半導体・ディスプレイ・太陽光・二次電池の現場でGrand Hitek装置を導入する際は、OHI Techが一つの窓口になります。",
          "お問い合わせを受けると、まずプロセス名とチャンバー数、プロセスガスと副生成物、必要な排気速度と到達圧力、設置スペースと電源・冷却水の条件を確認します。その条件でシリーズとモデルを絞り込み、仕様表とともにお見積りをお送りします。",
          "Grand Hitekはドライポンプから分子ポンプ、統合システム、排ガス処理装置、チラーまで、真空ラインの主要装置を一社で製造しています。複数の装置をまとめて検討すれば、接続の順序と設置面積を一度に合わせられます。",
        ],
      },
    ],
    faq: [
      {
        q: "Grand Hitek（通嘉科技）のドライ真空ポンプは韓国でどこから購入できますか？",
        a: "OHI TechがGrand Hitek（北京通嘉宏瑞科技股份有限公司）の韓国公式総代理店です。ドライポンプ・統合真空システム・分子ポンプ・排ガス処理装置・チラーのモデル選定とお見積りのご相談をOHI Techで承ります。",
      },
      {
        q: "半導体以外にどのような産業で使われていますか？",
        a: "ディスプレイ（PECVD・エッチングはGHC、PVD・LL/TC・蒸着・Lami貼合はGLR）、太陽光（インゴット育成とセルのPECVD・LPCVD・ALDはGS、モジュールのラミネーションはGLR-P、HJTはGHR）、二次電池（スラリー・注液・乾燥などはスクリュー式GT、GLRも適用）、LED・産業用真空で使われています。会社資料によると、ディスプレイ分野の中国国内シェアは65%（2024年）、太陽電池セル分野は50%（2023年）を超えました。",
      },
      {
        q: "ドライポンプ以外にどのような製品がありますか？",
        a: "統合真空システム5種（Mizar・Megrez・Merak・Alioth・Phecda）、GTP分子ポンプ（磁気浮上GTP-M、グリース潤滑GTP-G・L、計測機器用GTP-H）、GLS排ガス処理装置（スクラバー）4方式、GLCチラー5機種があります。製品群ごとのページに仕様と合うプロセスをまとめています。",
      },
    ],
  },
};
