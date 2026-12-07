import { permanentRedirect } from "next/navigation";
import { getLocale, lp } from "@/lib/locale";
import { pageUrl } from "../_data/site";

/** /products/grandhitek/industries 맨 주소는 따로 쪽이 없다 — 적용 산업 타일이 있는 브랜드 홈으로 보낸다. */
export default async function IndustriesIndex({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const locale = getLocale(await searchParams);
  permanentRedirect(`${pageUrl("home")}${lp(locale)}`);
}
