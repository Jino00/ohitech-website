/**
 * 제품 카테고리 slug(DB) → 사이트 주소. 링크를 만드는 곳은 모두 이 함수를 쓴다.
 *
 * DB의 카테고리 slug는 그대로 두고(문의 폼 `category=vacuum-pump` 등이 쓴다) 주소만 바꾼 카테고리를 여기 한 곳에 둔다.
 *  - vacuum-pump → /products/grandhitek (2026-12-07 Grand Hitek 브랜드 홈으로 이전, 옛 주소는 next.config.ts에서 1홉 영구 이동)
 */
export const BRAND_BASE = "/products/grandhitek";

const CATEGORY_PATH_OVERRIDE: Record<string, string> = {
  "vacuum-pump": BRAND_BASE,
};

/** slug → 카테고리 주소. sub가 있으면 하위 주소(주소를 바꾼 카테고리는 하위 없이 브랜드 홈). */
export function categoryPath(slug: string, sub?: string | null): string {
  // 요청값이 그대로 들어오므로 `constructor` 같은 Object 기본 속성 이름은 없는 키로 취급한다.
  if (Object.hasOwn(CATEGORY_PATH_OVERRIDE, slug)) return CATEGORY_PATH_OVERRIDE[slug];
  return sub ? `/products/${slug}/${sub}` : `/products/${slug}`;
}

/** 인사이트 relatedProductPath("vacuum-pump" · "semiconductor-parts/esc" 등) → 제품 주소. */
export function productPathFromRelated(related: string): string {
  const [slug, sub] = related.split("/");
  return categoryPath(slug, sub);
}
