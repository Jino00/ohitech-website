import type { Locale } from "@/i18n/dictionaries";
import type { Img } from "./legacy";
import type { PageKey } from "./site";

export type Faq = { q: string; a: string };

/** 쪽 본문 블록 — 글(prose)·표(table)·카드(cards)·자리(slot: 쪽 전용 컴포넌트를 끼울 곳). */
export type Block =
  | { kind: "prose"; id?: string; title: string; paras: string[]; alt?: boolean }
  | {
      kind: "table";
      id?: string;
      title: string;
      sub?: string;
      cols: string[];
      rows: string[][];
      note?: string;
      alt?: boolean;
      /** 첫 열을 행 머리(th)로 */
      rowHead?: boolean;
    }
  | {
      kind: "cards";
      id?: string;
      title: string;
      sub?: string;
      items: { title: string; tag?: string; body: string; points?: string[]; img?: Img; page?: PageKey; hash?: string }[];
      cols?: 2 | 3 | 4;
      note?: string;
      alt?: boolean;
    }
  | { kind: "slot"; name: string; alt?: boolean };

export type PageCopy = {
  /** <title> (브랜드명 포함, 60자 안팎) */
  title: string;
  description: string;
  /** 이 쪽의 대표 검색어(쪽끼리 겹치지 않게) */
  keyword: string;
  keywords?: string;
  eyebrow: string;
  h1: string;
  lead: string;
  blocks: Block[];
  faq: Faq[];
  /** 쪽 전용 컴포넌트(slot)에 넘기는 짧은 문구 */
  labels?: Record<string, string>;
  /** 쪽 전용 컴포넌트에 넘기는 짧은 목록 */
  lists?: Record<string, string[]>;
};

export type L4Page = Record<Locale, PageCopy>;
