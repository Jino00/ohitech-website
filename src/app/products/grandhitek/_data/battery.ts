import type { L4Page, PageCopy } from "./types";
import { IMG } from "./legacy";
import { BATTERY_ZH } from "./i18n/battery.zh";
import { BATTERY_JA } from "./i18n/battery.ja";

/*
 * /products/grandhitek/industries/battery — 대표 검색어 «2차전지 진공 펌프».
 * 사실: content-inventory §9(锂电 — GT ← 匀浆/搅拌·真空注液·真空烘烤·化成封口·干混/纤维化/等静压(固态)·磁控溅射/蒸镀(复合集流体)),
 *       GT 상세(锂电池·光伏拉晶·真空镀膜, 사양표), GLR 상세(锂电 포함). 옛 쪽의 GLR 공정 흐름표(분진·수분·용매)는 그대로 옮겼다.
 * 과제 열(●)은 리튬 페이지에서 열 정렬이 확인되지 않아 GT 표에는 싣지 않는다.
 */

const KO: PageCopy = {
  title: "2차전지 진공 펌프 — 배터리 공정 드라이 펌프 | Grand Hitek — OHI Tech",
  description:
    "리튬이온 배터리 극판 제조·주액·베이킹·화성과 전고체·복합 집전체 공정에 맞는 Grand Hitek 진공 펌프. 스크루형 GT와 다단 루츠 GLR을 공정·조건별로 비교하고 GT 사양을 확인하세요.",
  keyword: "2차전지 진공 펌프",
  keywords: "2차전지 진공 펌프, 배터리 진공 펌프, 리튬이온 배터리 진공 펌프, 전해액 주액 진공 펌프, 진공 베이킹, 전고체 배터리 진공, 스크루 진공 펌프, GT 시리즈, GLR, Grand Hitek",
  eyebrow: "LITHIUM BATTERY · 锂电",
  h1: "2차전지(리튬이온) 공정용 진공 펌프",
  lead: "배터리 공장은 극판 제조부터 셀 조립, 화성까지 진공을 쓰는 단계가 많고, 분진·수분·전해액 용매가 펌프에 부담을 줍니다. Grand Hitek은 분진에 강한 스크루형 GT 시리즈를 리튬 공정에 권장하고, 다단 루츠 GLR도 2차전지 라인에 씁니다.",
  labels: {
    otherIndustries: "다른 산업",
    glrTitle: "GLR 시리즈 적용 공정과 과제",
    glrSub: "다단 루츠 GLR도 2차전지 라인 전반에 쓰입니다. 공정별로 펌프가 견뎌야 할 조건(분진·수분·용매)을 함께 표시했습니다.",
    gtTitle: "GT 시리즈 빠른 비교",
    gtSub: "배터리 공정에 권장되는 스크루형 GT 여섯 모델입니다.",
    gtCols: "모델|최대 배기속도 (m³/h)|극한 진공 (mbar)|정격 전력 (kW)|흡기 / 배기|크기 L×W×H (mm)",
    gtNote: "출처: Grand Hitek GT 사양표. 전원 380–480 V. 1,800 m³/h급 이상은 모터 두 개 구성입니다.",
  },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "배터리 라인에서 진공을 쓰는 곳",
      paras: [
        "극판 제조에서는 활물질 슬러리를 섞고 코팅한 뒤 진공으로 건조합니다. 셀 조립에서는 전해액을 진공 상태에서 주입하고, 후공정에서는 화성 뒤 가스를 빼고 봉합합니다. 이 과정에서 펌프로 분진과 수분, 전해액 용매가 함께 들어옵니다.",
        "Grand Hitek은 현재 리튬 공정에 스크루형 GT 시리즈를 권장합니다. GT는 일반 진공과 저압 공정, 분진이 많은 환경을 위해 만든 펌프로 배기가 빠르고 도달 진공이 깊습니다. 200 m³/h급 GT200S부터 4,500 m³/h급 GT5000S까지 있으며, 1,800 m³/h급부터는 모터 두 개로 돌립니다.",
        "전고체 전지의 건식 혼합·섬유화·정수압 프레스, 복합 집전체를 만드는 마그네트론 스퍼터링·증착처럼 새로 생긴 공정도 GT 권장 목록에 들어 있습니다. 다단 루츠 GLR 역시 2차전지 라인에 쓰이는 시리즈입니다.",
      ],
    },
    {
      kind: "table",
      id: "selection",
      title: "공정별 권장 펌프",
      sub: "Grand Hitek 리튬 산업 자료 기준의 공정과 권장 시리즈를 단계별로 묶었습니다.",
      cols: ["단계", "공정", "권장", "비고"],
      rows: [
        ["극판 제조", "슬러리 혼합 · 교반", "GT", "분진이 많은 공정"],
        ["셀 조립", "진공 주액", "GT", "전해액 용매가 펌프로 들어옴"],
        ["건조", "진공 베이킹", "GT", "수분 제거"],
        ["후공정", "화성 · 실링", "GT", "가스 배출 뒤 봉합"],
        ["전고체 전지", "건식 혼합 · 섬유화 · 정수압 프레스", "GT", "차세대 공정"],
        ["복합 집전체", "마그네트론 스퍼터링 · 증착", "GT", "진공 코팅 공정"],
      ],
      note: "자료: Grand Hitek 리튬 산업 페이지(2026년 12월 확인). 실제 선정은 공정 조건을 확인한 뒤 확정합니다.",
    },
    { kind: "slot", name: "glr" },
    { kind: "slot", name: "gtSpecs" },
    {
      kind: "table",
      id: "gt-vs-glr",
      title: "GT와 GLR, 무엇이 다른가",
      sub: "두 시리즈의 사양표와 적용 자료를 나란히 놓은 OHI Tech 비교표입니다.",
      cols: ["비교 항목", "GT (스크루)", "GLR (다단 루츠)"],
      rows: [
        ["최대 배기속도", "200 – 4,500 m³/h", "110 – 3,600 m³/h"],
        ["극한 진공", "0.001 – 0.01 mbar", "0.002 – 0.03 mbar"],
        ["전원", "380–480 V", "208/380 V"],
        ["잘 맞는 조건", "분진이 많은 산업용 진공, 저압 공정", "클린·일반 공정, 잦은 배기"],
        ["리튬 공정 자료", "슬러리·주액·베이킹·화성·전고체·복합 집전체", "극판 제조·셀 조립·후공정 전반"],
        ["다른 산업", "태양광 잉곳 성장 · 진공 코팅", "반도체 · 디스플레이 · LED · 태양광"],
      ],
      alt: true,
    },
    {
      kind: "cards",
      id: "related",
      title: "함께 보면 좋은 쪽",
      items: [
        { title: "드라이 펌프 사양표", body: "GT·GLR 전 모델의 전력·무게·소음·크기를 한 표에서 비교합니다.", img: { src: `${IMG}/gt.webp`, w: 1200, h: 900 }, page: "dry", hash: "series-gt" },
        { title: "태양광", body: "GT가 함께 쓰이는 잉곳 성장과 셀·모듈 공정의 펌프 선정입니다.", img: { src: `${IMG}/industry-solar.webp`, w: 800, h: 400 }, page: "solar" },
        { title: "기술·에너지", body: "펌프 구조와 밀봉, 온도 제어, 에너지 절감 자료를 모았습니다.", img: { src: `${IMG}/pmsm-motor.webp`, w: 720, h: 514 }, page: "tech" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "2차전지 공정에는 어떤 진공 펌프를 쓰나요?",
      a: "Grand Hitek은 리튬 공정에 스크루형 GT 시리즈를 권장합니다. 슬러리 혼합, 진공 주액, 진공 베이킹, 화성·실링이 대상이며, 다단 루츠 GLR도 2차전지 라인에 쓰입니다. 공정과 챔버 조건을 알려 주시면 OHI Tech가 모델을 골라 드립니다.",
    },
    {
      q: "전고체 배터리 공정에도 쓸 수 있나요?",
      a: "Grand Hitek 리튬 자료에는 전고체 전지의 건식 혼합, 섬유화, 정수압 프레스 공정과 복합 집전체용 마그네트론 스퍼터링·증착 공정에 GT 시리즈가 권장돼 있습니다.",
    },
    {
      q: "GT 시리즈의 배기속도와 전원은 어떻게 되나요?",
      a: "GT200S(200 m³/h)부터 GT5000S(4,500 m³/h)까지 여섯 모델이 있고 전원은 380–480 V입니다. GT1800S부터는 모터 두 개(7.5+7.5 kW 등)로 구성되며, 대형 모델의 극한 진공은 0.001 mbar입니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "Battery Vacuum Pumps for Lithium-ion Lines | Grand Hitek",
  description:
    "Grand Hitek vacuum pumps for electrode making, electrolyte filling, baking, formation and solid-state steps. Compare screw GT and Roots GLR pumps.",
  keyword: "battery vacuum pump",
  keywords: "battery vacuum pump, lithium-ion battery vacuum pump, electrolyte filling vacuum pump, vacuum baking pump, solid-state battery vacuum, screw vacuum pump, GT series, GLR, Grand Hitek",
  eyebrow: "LITHIUM BATTERY · 锂电",
  h1: "Vacuum pumps for lithium-ion battery production",
  lead: "A battery plant uses vacuum at many points, from electrode making through cell assembly to formation, and powder, moisture and electrolyte solvent all reach the pump along the way. Grand Hitek recommends its powder-tolerant screw-type GT series for lithium processes, and the multistage-Roots GLR is used on battery lines as well.",
  labels: {
    otherIndustries: "Other industries",
    glrTitle: "Where GLR is used and what it must withstand",
    glrSub: "The multistage-Roots GLR also runs across battery lines. The table marks the conditions each step puts on the pump: powder, moisture and solvent.",
    gtTitle: "GT series at a glance",
    gtSub: "The six screw-type GT models recommended for battery processes.",
    gtCols: "Model|Max. pumping speed (m³/h)|Ultimate vacuum (mbar)|Rated power (kW)|Inlet / outlet|Size L×W×H (mm)",
    gtNote: "Source: Grand Hitek GT specification table. Supply 380–480 V. Models from the 1,800 m³/h class up use two motors.",
  },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "Where battery lines use vacuum",
      paras: [
        "In electrode making, active-material slurry is mixed and coated, then dried under vacuum. Cell assembly fills electrolyte under vacuum, and the back end removes gas after formation before sealing the cell. Along the way, powder, moisture and electrolyte solvent all find their way into the pump.",
        "Grand Hitek currently recommends its screw-type GT series for lithium processes. GT was built for general vacuum, low-pressure steps and dusty conditions; it pumps down quickly and reaches a deep vacuum. The range runs from the 200 m³/h GT200S to the 4,500 m³/h GT5000S, and from the 1,800 m³/h class up each pump runs on two motors.",
        "Newer processes are on the GT list too: dry mixing, fibrillation and isostatic pressing for solid-state cells, and magnetron sputtering and evaporation for composite current collectors. The multistage-Roots GLR is another series used on battery lines.",
      ],
    },
    {
      kind: "table",
      id: "selection",
      title: "Recommended pumps by process",
      sub: "Processes and recommended series from Grand Hitek's lithium-battery material, grouped by stage.",
      cols: ["Stage", "Process", "Recommended", "Notes"],
      rows: [
        ["Electrode making", "Slurry mixing and stirring", "GT", "Powder-heavy step"],
        ["Cell assembly", "Vacuum electrolyte filling", "GT", "Electrolyte solvent reaches the pump"],
        ["Drying", "Vacuum baking", "GT", "Moisture removal"],
        ["Back end", "Formation and sealing", "GT", "Sealing after gas is drawn off"],
        ["Solid-state cells", "Dry mixing · fibrillation · isostatic pressing", "GT", "Next-generation processes"],
        ["Composite current collectors", "Magnetron sputtering · evaporation", "GT", "Vacuum coating steps"],
      ],
      note: "Source: Grand Hitek lithium-battery industry page (checked December 2026). The final choice is made after we confirm your process conditions.",
    },
    { kind: "slot", name: "glr" },
    { kind: "slot", name: "gtSpecs" },
    {
      kind: "table",
      id: "gt-vs-glr",
      title: "GT and GLR compared",
      sub: "OHI Tech's comparison putting the two series' specification tables and application data side by side.",
      cols: ["Item", "GT (screw)", "GLR (multistage Roots)"],
      rows: [
        ["Max. pumping speed", "200 – 4,500 m³/h", "110 – 3,600 m³/h"],
        ["Ultimate vacuum", "0.001 – 0.01 mbar", "0.002 – 0.03 mbar"],
        ["Supply", "380–480 V", "208/380 V"],
        ["Where it fits", "Dusty industrial vacuum, low-pressure steps", "Clean and general duty, frequent pump-down"],
        ["Lithium processes in the data", "Slurry, filling, baking, formation, solid-state, composite collectors", "Electrode making, cell assembly and back end in general"],
        ["Other industries", "Solar crystal pulling · vacuum coating", "Semiconductor · display · LED · solar"],
      ],
      alt: true,
    },
    {
      kind: "cards",
      id: "related",
      title: "Related pages",
      items: [
        { title: "Dry pump specification tables", body: "Power, weight, noise and size for every GT and GLR model in one place.", img: { src: `${IMG}/gt.webp`, w: 1200, h: 900 }, page: "dry", hash: "series-gt" },
        { title: "Solar PV", body: "Pump selection for crystal pulling, cell and module steps, where GT is used as well.", img: { src: `${IMG}/industry-solar.webp`, w: 800, h: 400 }, page: "solar" },
        { title: "Technology", body: "Pump construction, sealing, temperature control and energy-saving data.", img: { src: `${IMG}/pmsm-motor.webp`, w: 720, h: 514 }, page: "tech" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "Which vacuum pumps are used in battery production?",
      a: "Grand Hitek recommends the screw-type GT series for lithium processes, covering slurry mixing, vacuum electrolyte filling, vacuum baking, and formation and sealing. The multistage-Roots GLR is also used on battery lines. Share your process and chamber conditions and OHI Tech will select a model.",
    },
    {
      q: "Can they be used for solid-state battery processes?",
      a: "Grand Hitek's lithium material lists the GT series for solid-state steps — dry mixing, fibrillation and isostatic pressing — and for magnetron sputtering and evaporation used to make composite current collectors.",
    },
    {
      q: "What pumping speeds and supply does the GT series cover?",
      a: "There are six models from the GT200S (200 m³/h) to the GT5000S (4,500 m³/h), all on a 380–480 V supply. From the GT1800S up the pump uses two motors (7.5 + 7.5 kW, for example), and the larger models reach an ultimate vacuum of 0.001 mbar.",
    },
  ],
};

export const BATTERY: L4Page = { ko: KO, en: EN, zh: BATTERY_ZH ?? EN, ja: BATTERY_JA ?? EN };
