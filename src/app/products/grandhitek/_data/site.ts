import type { Locale } from "@/i18n/dictionaries";
import { BRAND_BASE } from "@/lib/categoryPath";

/*
 * Grand Hitek 브랜드 홈(/products/grandhitek) 쪽 목록 · 브랜드 메뉴 · 공통 문구.
 * 쪽을 더하거나 빼면 여기 PAGES 한 곳만 고친다 — 메뉴·sitemap·JSON-LD가 이 목록을 읽는다.
 */

export type PageKey =
  | "home"
  | "dry"
  | "system"
  | "molecular"
  | "abatement"
  | "chiller"
  | "semi"
  | "display"
  | "solar"
  | "battery"
  | "tech"
  | "about";

export type IndustryKey = "semi" | "display" | "solar" | "battery";

/** 쪽 → 주소(브랜드 홈 기준 상대 경로). */
export const PAGE_PATH: Record<PageKey, string> = {
  home: "",
  dry: "/dry-vacuum-pump",
  system: "/integrated-system",
  molecular: "/molecular-pump",
  abatement: "/abatement",
  chiller: "/chiller",
  semi: "/industries/semiconductor",
  display: "/industries/display",
  solar: "/industries/solar",
  battery: "/industries/battery",
  tech: "/technology",
  about: "/about",
};

/** 산업 쪽 주소 조각(industries/[industry]) ↔ 쪽 키. */
export const INDUSTRY_SLUG: Record<IndustryKey, string> = {
  semi: "semiconductor",
  display: "display",
  solar: "solar",
  battery: "battery",
};

export const ALL_PAGES: PageKey[] = ["home", "dry", "system", "molecular", "abatement", "chiller", "semi", "display", "solar", "battery", "tech", "about"];

export function pageUrl(key: PageKey): string {
  return `${BRAND_BASE}${PAGE_PATH[key]}`;
}

/** ?lang= 를 붙인 브랜드 쪽 주소(ko는 쿼리 없음). hash는 # 없이 넘긴다. */
export function pageHref(key: PageKey, locale: Locale, hash?: string): string {
  return `${pageUrl(key)}${locale === "ko" ? "" : `?lang=${locale}`}${hash ? `#${hash}` : ""}`;
}

type NavCopy = {
  label: Record<Exclude<PageKey, IndustryKey>, string>;
  industries: string;
  industry: Record<IndustryKey, string>;
  brandTop: string;
  brandBottom: string;
  cta: string;
  menuLabel: string;
  crumbHome: string;
  crumbProducts: string;
  ctaBandTitle: string;
  ctaBandDesc: string;
  ctaInquiry: string;
  ctaQuote: string;
  faqTitle: string;
  more: string;
  backToHub: string;
};

export const NAV: Record<Locale, NavCopy> = {
  ko: {
    label: {
      home: "홈",
      dry: "드라이 진공 펌프",
      system: "통합 진공 시스템",
      molecular: "분자 펌프",
      abatement: "배가스 처리",
      chiller: "칠러",
      tech: "기술·에너지",
      about: "Grand Hitek 소개",
    },
    industries: "적용 산업",
    industry: { semi: "반도체", display: "디스플레이", solar: "태양광", battery: "2차전지" },
    brandTop: "한국 공식 총판",
    brandBottom: "OHI Tech",
    cta: "견적·선정 문의",
    menuLabel: "Grand Hitek 메뉴",
    crumbHome: "홈",
    crumbProducts: "제품/솔루션",
    ctaBandTitle: "Grand Hitek 장비 도입은 한국 공식 총판 OHI Tech에 문의하세요",
    ctaBandDesc: "적용 공정, 필요한 배기속도, 공정 가스 조건을 알려 주시면 OHI Tech가 맞는 모델을 고르고 견적을 보내 드립니다.",
    ctaInquiry: "제품 문의하기",
    ctaQuote: "견적 요청",
    faqTitle: "자주 묻는 질문",
    more: "자세히 보기",
    backToHub: "Grand Hitek 홈으로",
  },
  en: {
    label: {
      home: "Home",
      dry: "Dry Pumps",
      system: "Integrated Systems",
      molecular: "Molecular Pumps",
      abatement: "Abatement",
      chiller: "Chillers",
      tech: "Technology",
      about: "About",
    },
    industries: "Industries",
    industry: { semi: "Semiconductor", display: "Display", solar: "Solar PV", battery: "Battery" },
    brandTop: "Official Korea Distributor",
    brandBottom: "OHI Tech",
    cta: "Ask for a quote",
    menuLabel: "Grand Hitek menu",
    crumbHome: "Home",
    crumbProducts: "Products",
    ctaBandTitle: "Bring Grand Hitek equipment to your fab through OHI Tech, the official distributor in Korea",
    ctaBandDesc: "Share your process, the pumping speed you need and the gases involved, and OHI Tech will shortlist a model and send you a quotation.",
    ctaInquiry: "Send an inquiry",
    ctaQuote: "Request a quote",
    faqTitle: "Frequently asked questions",
    more: "Learn more",
    backToHub: "Back to Grand Hitek home",
  },
  zh: {
    label: {
      home: "首页",
      dry: "干式真空泵",
      system: "集成真空系统",
      molecular: "分子泵",
      abatement: "尾气处理",
      chiller: "温控机",
      tech: "技术与节能",
      about: "关于通嘉",
    },
    industries: "应用行业",
    industry: { semi: "半导体", display: "显示面板", solar: "光伏", battery: "锂电池" },
    brandTop: "韩国官方总代理",
    brandBottom: "OHI Tech",
    cta: "选型与报价咨询",
    menuLabel: "Grand Hitek 菜单",
    crumbHome: "首页",
    crumbProducts: "产品/解决方案",
    ctaBandTitle: "在韩国引进 Grand Hitek 设备，请联系官方总代理 OHI Tech",
    ctaBandDesc: "告诉我们您的工艺、所需抽速和工艺气体条件，OHI Tech 会为您挑选合适型号并提供报价。",
    ctaInquiry: "产品咨询",
    ctaQuote: "索取报价",
    faqTitle: "常见问题",
    more: "查看详情",
    backToHub: "返回 Grand Hitek 首页",
  },
  ja: {
    label: {
      home: "ホーム",
      dry: "ドライ真空ポンプ",
      system: "統合真空システム",
      molecular: "分子ポンプ",
      abatement: "排ガス処理",
      chiller: "チラー",
      tech: "技術・省エネ",
      about: "Grand Hitekについて",
    },
    industries: "適用産業",
    industry: { semi: "半導体", display: "ディスプレイ", solar: "太陽光", battery: "二次電池" },
    brandTop: "韓国公式総代理店",
    brandBottom: "OHI Tech",
    cta: "選定・見積りのご相談",
    menuLabel: "Grand Hitekメニュー",
    crumbHome: "ホーム",
    crumbProducts: "製品/ソリューション",
    ctaBandTitle: "Grand Hitek装置の導入は韓国公式総代理店OHI Techへご相談ください",
    ctaBandDesc: "適用プロセス、必要な排気速度、プロセスガスの条件をお知らせいただければ、OHI Techが合うモデルを選び、お見積りをお送りします。",
    ctaInquiry: "製品のお問い合わせ",
    ctaQuote: "お見積り依頼",
    faqTitle: "よくある質問",
    more: "詳しく見る",
    backToHub: "Grand Hitekホームへ",
  },
};

/** 메뉴 순서(산업은 드롭다운). */
export const NAV_ORDER: (Exclude<PageKey, IndustryKey> | "industries")[] = ["home", "dry", "system", "molecular", "abatement", "chiller", "industries", "tech", "about"];
export const INDUSTRY_ORDER: IndustryKey[] = ["semi", "display", "solar", "battery"];
