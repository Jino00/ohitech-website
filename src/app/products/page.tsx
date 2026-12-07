import { redirect, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getLocale, lp, buildAlternates } from "@/lib/locale";
import { t } from "@/i18n/dictionaries";
import { getDb } from "@/db/schema";
import ProductList from "./ProductList";
import { REMOVED_CATEGORIES_SQL } from "@/lib/removedCategories";
import { categoryPath } from "@/lib/categoryPath";
import {
  PRODUCTS_META,
  getMetaForCategory,
  getOgImages,
  getTwitterImages,
} from "./_seo";

const BASE_URL = "https://www.ohitech.co.kr";

/** CollectionPage + ItemList 스키마 — 제품 카테고리 목록 (DB 기준) */
function ProductsCollectionJsonLd({
  locale,
  categories,
}: {
  locale: "ko" | "en" | "zh" | "ja";
  categories: { slug: string; name_ko: string; name_en: string; name_zh: string; name_ja: string }[];
}) {
  const meta = PRODUCTS_META[locale];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: meta.title,
    description: meta.description,
    url: `${BASE_URL}/products`,
    inLanguage: locale === "ko" ? "ko" : locale === "zh" ? "zh" : locale === "ja" ? "ja" : "en",
    isPartOf: { "@type": "WebSite", "@id": `${BASE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: categories.map((c, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: locale === "ko" ? c.name_ko : locale === "zh" ? c.name_zh : locale === "ja" ? c.name_ja : c.name_en,
        url: `${BASE_URL}${categoryPath(c.slug)}`,
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const locale = getLocale(params);
  // generateMetadata runs before the page component — no redirect here, just use /products meta
  const meta = PRODUCTS_META[locale];

  return {
    title: { absolute: meta.title },
    description: meta.description,
    keywords: meta.keywords,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: `${BASE_URL}/products`,
      siteName: "OHI Tech",
      locale: locale === "ko" ? "ko_KR" : locale === "zh" ? "zh_CN" : locale === "ja" ? "ja_JP" : "en_US",
      type: "website",
      images: getOgImages("", meta.title),
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: getTwitterImages(""),
    },
    alternates: buildAlternates(`${BASE_URL}/products`, locale),
    robots: { index: true, follow: true },
  };
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const locale = getLocale(params);
  const categorySlug = typeof params.category === "string" ? params.category : "";
  const subSlug = typeof params.sub === "string" ? params.sub : "";

  // Redirect legacy ?category=X URLs to path-based URLs
  if (categorySlug) {
    const langParam = lp(locale);
    // 주소를 옮긴 카테고리(vacuum-pump → /products/grandhitek)는 옛 경유지 없이 최종 주소로 바로 영구 이동(1홉).
    const moved = categoryPath(categorySlug);
    if (moved !== `/products/${categorySlug}`) {
      permanentRedirect(`${moved}${langParam}`);
    }
    if (subSlug) {
      redirect(`/products/${categorySlug}/${subSlug}${langParam}`);
    } else {
      redirect(`/products/${categorySlug}${langParam}`);
    }
  }

  const db = getDb();

  const categories = db.prepare(`SELECT * FROM product_categories WHERE slug NOT IN (${REMOVED_CATEGORIES_SQL}) ORDER BY sort_order`).all() as any[];
  const products = db.prepare(`
    SELECT p.*, c.slug as category_slug, c.name_ko as cat_name_ko, c.name_en as cat_name_en, c.name_zh as cat_name_zh,
           pr.name_ko as partner_name_ko, pr.name_en as partner_name_en, pr.name_zh as partner_name_zh
    FROM products p
    JOIN product_categories c ON p.category_id = c.id
    JOIN partners pr ON p.partner_id = pr.id
    WHERE p.is_active = 1 AND c.slug NOT IN (${REMOVED_CATEGORIES_SQL})
    ORDER BY p.sort_order
  `).all() as any[];

  // 삭제 카테고리(레이저·TECO) 라인업은 RSC payload로도 내보내지 않는다 — 화면엔 안 보여도 크롤러·LLM은 소스를 읽는다.
  const lineups = db.prepare(`
    SELECT l.* FROM product_lineups l
    JOIN products p ON l.product_id = p.id
    JOIN product_categories c ON p.category_id = c.id
    WHERE l.is_active = 1 AND c.slug NOT IN (${REMOVED_CATEGORIES_SQL})
    ORDER BY l.sort_order
  `).all() as any[];

  const lineupsByProduct: Record<number, any[]> = {};
  for (const l of lineups) {
    if (!lineupsByProduct[l.product_id]) lineupsByProduct[l.product_id] = [];
    lineupsByProduct[l.product_id].push(l);
  }

  return (
    <>
      <ProductsCollectionJsonLd locale={locale} categories={categories} />
      <Header locale={locale} />
      <main className="pt-16 min-h-screen bg-[var(--bg-alt)]">
        <section className="hero-gradient py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-3">{t(locale, "products.title")}</h1>
            <p className="text-white/60 text-lg">{t(locale, "products.subtitle")}</p>
          </div>
        </section>

        <ProductList
          locale={locale}
          categories={categories}
          products={products}
          lineupsByProduct={lineupsByProduct}
          initialCategory=""
          initialSub=""
        />
      </main>
      <Footer locale={locale} />
    </>
  );
}
