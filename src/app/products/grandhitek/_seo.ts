import type { Metadata } from "next";
import type { Locale } from "@/i18n/dictionaries";
import { buildAlternates } from "@/lib/locale";
import { CERTS } from "./_data/legacy";
import { INDUSTRY_ORDER, NAV, pageUrl, type IndustryKey, type PageKey } from "./_data/site";
import type { PageCopy } from "./_data/types";

/*
 * Grand Hitek 브랜드 쪽 SEO — 쪽마다 자기 주소 canonical·hreflang, JSON-LD(@graph).
 * schema.org Product 타입은 쓰지 않는다(견적형 B2B: offers·review·aggregateRating을 정직하게 채울 수 없음 —
 * src/app/products/_seo.tsx 머리 주석). 제품은 ItemList/ListItem, 제조사는 Organization.
 * FAQPage는 그 쪽 화면에 보이는 질문만 싣는다(질문은 쪽끼리 겹치지 않는다).
 */

export const BASE_URL = "https://www.ohitech.co.kr";
export const GH_ORG_ID = `${BASE_URL}${pageUrl("home")}#grandhitek`;

const OG_LOCALE: Record<Locale, string> = { ko: "ko_KR", en: "en_US", zh: "zh_CN", ja: "ja_JP" };

/** 기본 OG 이미지(1200×630). 다른 이미지는 실제 크기가 달라 width/height를 적지 않는다. */
const DEFAULT_OG = "/images/categories/vacuum-pump.jpg";

export function ghMetadata(key: PageKey, locale: Locale, copy: PageCopy, ogImage = DEFAULT_OG): Metadata {
  const url = `${BASE_URL}${pageUrl(key)}`;
  const alternates = buildAlternates(url, locale);
  return {
    title: { absolute: copy.title },
    description: copy.description,
    keywords: copy.keywords,
    openGraph: {
      title: copy.title,
      description: copy.description,
      url: alternates.canonical,
      siteName: "OHI Tech",
      locale: OG_LOCALE[locale],
      type: "website",
      images: [{ url: `${BASE_URL}${ogImage}`, ...(ogImage === DEFAULT_OG ? { width: 1200, height: 630 } : {}), alt: copy.h1 }],
    },
    twitter: { card: "summary_large_image", title: copy.title, description: copy.description, images: [`${BASE_URL}${ogImage}`] },
    alternates,
    robots: { index: true, follow: true },
  };
}

export type ListEntry = { name: string; description: string; url: string; image?: string };

function isIndustry(k: PageKey): k is IndustryKey {
  return (INDUSTRY_ORDER as PageKey[]).includes(k);
}

/** 쪽 JSON-LD @graph: OHI Tech · Grand Hitek(같은 @id) · WebPage · BreadcrumbList · (ItemList) · (FAQPage) */
export function ghJsonLd(key: PageKey, locale: Locale, copy: PageCopy, list?: { name: string; items: ListEntry[] }) {
  const n = NAV[locale];
  const url = `${BASE_URL}${pageUrl(key)}`;
  const pageUrlLocalized = locale === "ko" ? url : `${url}?lang=${locale}`;
  const home = `${BASE_URL}${pageUrl("home")}`;
  const crumbs: { name: string; item: string }[] = [
    { name: n.crumbHome, item: BASE_URL },
    { name: n.crumbProducts, item: `${BASE_URL}/products` },
    { name: "Grand Hitek", item: home },
  ];
  if (key !== "home") crumbs.push({ name: isIndustry(key) ? n.industry[key] : n.label[key], item: url });

  const graph: object[] = [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "OHI Tech",
      url: BASE_URL,
      description: "Official distributor in Korea of Grand Hitek dry vacuum pumps, integrated vacuum systems, molecular pumps, abatement systems and chillers",
    },
    {
      "@type": "Organization",
      "@id": GH_ORG_ID,
      name: "Beijing Grand Hitek Co., Ltd.",
      alternateName: ["Grand Hitek", "Grandhitek", "通嘉科技", "北京通嘉宏瑞科技股份有限公司"],
      logo: `${BASE_URL}/images/products/grandhitek/logo.webp`,
      foundingDate: "2012",
      address: { "@type": "PostalAddress", addressCountry: "CN", addressLocality: "Beijing" },
      numberOfEmployees: { "@type": "QuantitativeValue", minValue: 600 },
      hasCredential: [...CERTS.semi, ...CERTS.naeu, ...CERTS.system],
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrlLocalized}#webpage`,
      url: pageUrlLocalized,
      name: copy.title,
      description: copy.description,
      inLanguage: locale,
      isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
      about: { "@id": GH_ORG_ID },
      publisher: { "@id": `${BASE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.item })),
    },
  ];
  if (list && list.items.length) {
    graph.push({
      "@type": "ItemList",
      name: list.name,
      numberOfItems: list.items.length,
      itemListElement: list.items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        description: it.description,
        url: it.url,
        ...(it.image ? { image: it.image } : {}),
      })),
    });
  }
  if (copy.faq.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: copy.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
