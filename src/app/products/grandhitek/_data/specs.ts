import type { SeriesId } from "./legacy";

/*
 * 사양표(언어 무관 값) — 출처: Grand Hitek 중문 홈페이지 제품 상세 사양표(2026-12-07 재수집,
 * docs/mockups/grandhitek-hub/content-inventory.md). 중·영 공식 사이트 값이 어긋난 칸은 고객에게 더 유리한 값을 쓴다(Jino 12-07 22:51):
 *   GMR200 극한 진공 — 중문 0.005 mbar 채택(영문은 ＜1×10⁻² mbar; 낮은 압력이 유리) ·
 *   GHR600 운전 전력 — 중문 4.2 kW 채택(영문은 4.5 kW; 낮은 전력이 유리).
 *   GS6000(H) 소음은 원문 칸이 깨져 «—»로 둔다.
 * 열 순서는 우리 표 기준(배기속도 → 흡기/배기 → 극한 진공 → 전력 → 무게 → 소음 → 크기)이다.
 */

export type DrySpecRow = {
  model: string;
  speed: string; // m³/h
  ports: string; // 흡기 / 배기
  ult: string; // mbar
  power: string; // 정격 / 운전 kW (GT는 정격 / 극한 진공 시)
  weight: string; // kg
  noise: string; // dB(A)
  dims: string; // L×W×H mm
};

export const DRY_SPECS: Record<SeriesId, DrySpecRow[]> = {
  glr: [
    { model: "GLR120", speed: "110", ports: "ISO63 / NW25", ult: "0.03", power: "2.2 / 0.45", weight: "69", noise: "< 60", dims: "448×230×275" },
    { model: "GLR500", speed: "500", ports: "ISO63 / NW50", ult: "0.01", power: "15 / 5.7", weight: "350", noise: "< 70", dims: "1310×620×682" },
    { model: "GLR600", speed: "680", ports: "ISO100 / NW25", ult: "0.002", power: "5 / 0.8", weight: "190", noise: "< 67", dims: "629×280×650" },
    { model: "GLR1200", speed: "930", ports: "ISO100 / NW25", ult: "0.002", power: "5 / 0.9", weight: "190", noise: "< 67", dims: "629×280×650" },
    { model: "GLR2000(P)", speed: "2,300", ports: "ISO160 / NW50", ult: "0.007", power: "26 / 6.7", weight: "750", noise: "< 70", dims: "1310×620×1002" },
    { model: "GLR3000(P)", speed: "3,350", ports: "ISO160 / NW50", ult: "0.007", power: "26 / 6.7", weight: "820", noise: "< 70", dims: "1370×620×1010" },
    { model: "GLR3500", speed: "3,500", ports: "ISO160 / NW50", ult: "0.005", power: "26 / 9.5", weight: "820", noise: "< 75", dims: "1370×620×1070" },
    { model: "GLR5000", speed: "3,600", ports: "ISO160 / NW50", ult: "0.008", power: "30 / 7.5", weight: "970", noise: "< 80", dims: "1370×680×1400" },
  ],
  gmr: [
    { model: "GMR200", speed: "210", ports: "ISO63 / NW25", ult: "0.005", power: "1.9 / 0.7", weight: "140", noise: "< 63", dims: "695×290×434" },
    { model: "GMR600", speed: "630", ports: "ISO100 / NW25", ult: "0.005", power: "4.8 / 0.8", weight: "203", noise: "< 63", dims: "685×275×706" },
    { model: "GMR1200", speed: "1,100", ports: "ISO100 / NW25", ult: "0.005", power: "4.8 / 1.0", weight: "203", noise: "< 63", dims: "685×275×706" },
    { model: "GMR1800", speed: "1,800", ports: "ISO160 / NW40", ult: "0.005", power: "6.5 / 1.7", weight: "350", noise: "< 63", dims: "901×390×780" },
  ],
  ghc: [
    { model: "GHC200", speed: "220", ports: "ISO100 / NW40", ult: "0.02", power: "7.5 / 2.7", weight: "265", noise: "< 70", dims: "1150×442×519" },
    { model: "GHC500", speed: "510", ports: "ISO100 / NW40", ult: "0.02", power: "11 / 6", weight: "360", noise: "< 70", dims: "1196×580×617" },
    { model: "GHC600(T)", speed: "680", ports: "ISO100 / NW40", ult: "0.005", power: "12 / 4.1", weight: "467", noise: "< 70", dims: "901×396×790" },
    { model: "GHC1200(T/Z/L)", speed: "1,250", ports: "ISO100 / NW40", ult: "0.005", power: "12 / 4.6", weight: "467", noise: "< 70", dims: "901×396×790" },
    { model: "GHC1800(T/Z/L)", speed: "1,850", ports: "ISO160 / NW40", ult: "0.005", power: "12 / 4.9", weight: "500", noise: "< 70", dims: "901×396×787" },
    { model: "GHC3000(T/Z/L)", speed: "3,300", ports: "ISO160 / NW40", ult: "0.005", power: "18.5 / 7.8", weight: "853", noise: "< 70", dims: "1000×517×970" },
    { model: "GHC5000(T/Z/L)", speed: "4,480", ports: "ISO200 / NW40", ult: "0.005", power: "18.5 / 9.3", weight: "905", noise: "< 70", dims: "1000×517×970" },
    { model: "GHC6000(T/Z/L)", speed: "5,500", ports: "ISO250 / NW40", ult: "0.005", power: "18.5 / 9.3", weight: "945", noise: "< 70", dims: "1080×517×970" },
  ],
  gs: [
    { model: "GS1800(H)", speed: "1,800", ports: "ISO160 / NW40", ult: "0.005", power: "12 / 3.5", weight: "503", noise: "< 70", dims: "1020×442×787" },
    { model: "GS2000E", speed: "2,000", ports: "ISO160 / NW40", ult: "0.005", power: "12 / 3.5", weight: "488", noise: "< 70", dims: "900×442×787" },
    { model: "GS2400E", speed: "2,400", ports: "ISO160 / NW40", ult: "0.005", power: "18.5 / 5.6", weight: "865", noise: "< 70", dims: "1125×517×969" },
    { model: "GS3000", speed: "3,300", ports: "ISO160 / NW40", ult: "0.005", power: "18.5 / 7.3", weight: "865", noise: "< 70", dims: "1125×517×969" },
    { model: "GS3600E", speed: "3,600", ports: "ISO160 / NW40", ult: "0.005", power: "18.5 / 7", weight: "865", noise: "< 70", dims: "1125×517×969" },
    { model: "GS4200S", speed: "4,200", ports: "ISO200 / NW40", ult: "0.001", power: "12 / 4", weight: "740", noise: "< 75", dims: "1220×584×974" },
    { model: "GS5000", speed: "4,480", ports: "ISO200 / NW40", ult: "0.005", power: "18.5 / 7.3", weight: "948", noise: "< 70", dims: "1240×580×966" },
    { model: "GS6000(H)", speed: "5,500", ports: "ISO250 / NW40", ult: "0.005", power: "18.5 / 7.3", weight: "955", noise: "—", dims: "1125×517×969" },
  ],
  ghr: [
    { model: "GHR600", speed: "600", ports: "NW50 / NW40", ult: "0.005", power: "8 / 4.2", weight: "390", noise: "< 75", dims: "1016×400×806" },
    { model: "GHR700", speed: "650", ports: "NW50 / NW40", ult: "0.005", power: "8 / 3.2", weight: "410", noise: "< 75", dims: "1000×400×806" },
  ],
  gt: [
    { model: "GT200S", speed: "200", ports: "NW50 / NW40", ult: "0.01", power: "7.5 / 3", weight: "—", noise: "—", dims: "1140×584×615" },
    { model: "GT300S", speed: "370", ports: "NW50 / NW40", ult: "0.01", power: "7.5 / 3.4", weight: "—", noise: "—", dims: "1140×584×615" },
    { model: "GT850S", speed: "800", ports: "ISO100 / ISO63", ult: "0.01", power: "22 / 13", weight: "—", noise: "—", dims: "1400×700×500" },
    { model: "GT1800S", speed: "1,800", ports: "ISO160 / NW40", ult: "0.001", power: "7.5+7.5 / 3.6", weight: "—", noise: "—", dims: "1050×442×820" },
    { model: "GT3000S", speed: "2,600", ports: "ISO160 / NW40", ult: "0.001", power: "7.5+7.5 / 4", weight: "—", noise: "—", dims: "1220×584×974" },
    { model: "GT5000S", speed: "4,500", ports: "ISO250 / ISO63", ult: "≤ 0.001", power: "22+22 / 14.4", weight: "—", noise: "—", dims: "1600×670×1250" },
  ],
};

/** 시리즈 공통 전원 사양(사양표 전압 열). */
export const DRY_VOLTAGE: Record<SeriesId, string> = {
  glr: "208/380 V",
  gmr: "208/380 V",
  ghc: "208/380 V",
  gs: "380–480 V",
  ghr: "380–480 V",
  gt: "380–480 V",
};

/* ── 통합 시스템: 사양표가 있는 두 기종(Mizar 중·영 일치, Megrez 최대 배기속도는 [주의]라 뺌) ── */
export const SYSTEM_SPECS = {
  mizar: {
    build: "GMB6000 + GS3000",
    speed: "7,000 m³/h",
    ult: "< 5×10⁻⁴ mbar",
    ports: "ISO250 / NW40",
    power: "7.5+18.5 kW / 1.9+7.3 kW",
    utility: "380–480 V 3Ø 50/60 Hz",
    cooling: "15 L/min",
    n2: "96 / 133 slm",
    noise: "< 75 dB(A)",
    weight: "1,450 kg",
    dims: "1525×800×1662 mm",
  },
  megrez: {
    build: "GHC5000T + plasma",
    speed: "—",
    ult: "5×10⁻³ mbar",
    ports: "ISO100 / NW40",
    power: "36.8 kVA · 102 A",
    utility: "220 V",
    cooling: "18 L/min",
    n2: "96 / 133 slm",
    noise: "< 75 dB(A)",
    weight: "650 kg",
    dims: "1300×710×1981 mm",
  },
} as const;

/* ── 분자 펌프 GTP-G/L(중·영 일치) ── */
export const GTP_G = [
  { model: "GTP-G300", speed: "300 / 220", ports: "DN100 ISO-K·CF / DN25 ISO-KF", rpm: "33,000", weight: "10–11 kg", backing: "2–6 L/s", ratio: "> 1×10¹⁰" },
  { model: "GTP-G800", speed: "650 / 550", ports: "DN160 ISO-K·CF / KF40", rpm: "24,000", weight: "≈ 27 kg", backing: "4–10 L/s", ratio: "> 1×10¹¹" },
  { model: "GTP-G1400", speed: "1,350 / 1,200", ports: "DN200 ISO-K·CF / KF40", rpm: "24,000", weight: "≈ 30 kg", backing: "8–16 L/s", ratio: "> 1×10¹¹" },
  { model: "GTP-G2400", speed: "2,050 / 1,800", ports: "DN250 ISO-K·CF / KF50", rpm: "24,000", weight: "≈ 35 kg", backing: "16–24 L/s", ratio: "> 1×10¹⁰" },
  { model: "GTP-L4400", speed: "4,200 / 3,500", ports: "DN400 ISO-K·CF / DN100 ISO-K", rpm: "15,600", weight: "≈ 100 kg", backing: "30–70 L/s", ratio: "> 1×10⁸" },
] as const;

/* ── 분자 펌프 GTP-H(중문 기준, H80D 영문 표의 모델명 오기는 무시) ── */
export const GTP_H = [
  { model: "GTP-H80", speed: "90", ult: "< 8×10⁻⁶ Pa", ports: "DN63 / KF16", rpm: "72,000", backing: "0.5–1 L/s", weight: "3 kg (LF) · 4.6 kg (CF)" },
  { model: "GTP-H80D", speed: "90 / 10 / 10", ult: "—", ports: "DN63 / KF16", rpm: "72,000", backing: "0.5–1 L/s", weight: "4.3 kg" },
] as const;

/* ── 배가스 처리 GLS(중·영 일치) ── */
export const GLS_ROUTES = [
  { id: "heat", model: "GLS-H1200Si", temp: "850–1,050 ℃", flow: "1,200 LPM", inlet: "KF40 × 4 (+2)", power: "3Ø 208 V · 60 A" },
  { id: "burn", model: "GLS-B1200Si", temp: "1,600 ℃", flow: "600 slm (max 1,200 slm)", inlet: "NW40 × 6", power: "3Ø 208 V · 20 A" },
  { id: "plasma", model: "GLS-P1200Si", temp: "10,000 ℃", flow: "1,200 slm", inlet: "NW40 × 6", power: "3Ø 208 V · 100 A" },
  { id: "catalyst", model: "—", temp: "750 ℃", flow: "1,200 slm", inlet: "NW40 × 6", power: "3Ø 208 V · 20–100 A" },
] as const;

/* ── 칠러 GLC(중·영 일치). 안정도 ±0.1℃는 모델마다 표기 상태가 달라 표에 따로 적지 않는다. ── */
export const GLC_MODELS = [
  { id: "u9200s", model: "GLC-U9200S", range: "-80 ~ +50 ℃", capacity: "5,000 W @ -70 ℃", footprint: "0.56 ㎡", fluid: "HFE-7200", breaker: "125 A", dims: "580×980×1900", weight: "700 kg" },
  { id: "p8000s", model: "GLC-P8000S", range: "+30 ~ +90 ℃", capacity: "5,000 W @ +50 ℃", footprint: "0.09 ㎡", fluid: "FC-40", breaker: "15 A", dims: "230×425×530", weight: "80 kg" },
  { id: "r6000s", model: "GLC-R6000S", range: "-20 ~ +60 ℃", capacity: "4,000 W @ -20 ℃", footprint: "0.38 ㎡", fluid: "HT-170", breaker: "40 A", dims: "380×1000×1400", weight: "280 kg" },
  { id: "c9100t", model: "GLC-C9100T", range: "-20 ~ +170 ℃ (3 ch)", capacity: "15,000 W @ -20 ℃ · 20,000 W @ +80 ℃ ×2", footprint: "—", fluid: "—", breaker: "175 A / 100 A", dims: "130×1500×1750", weight: "950 kg" },
  { id: "h9200s", model: "GLC-H9200S", range: "-30 ~ +200 ℃", capacity: "20,000 W @ +150 ℃", footprint: "0.28 ㎡", fluid: "HT-270", breaker: "40 A", dims: "340×850×1650", weight: "380 kg" },
] as const;
