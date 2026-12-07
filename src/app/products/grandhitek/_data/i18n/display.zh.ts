import type { PageCopy } from "../types";
import { IMG } from "../legacy";

export const DISPLAY_ZH: PageCopy = {
  title: "显示面板真空泵 FPD 工艺干泵 | Grand Hitek — OHI Tech",
  description:
    "为 OLED、LCD 面板的 PECVD、刻蚀、PVD、蒸镀、贴合和光刻工序，推荐 Grand Hitek 的 GHC、GLR、GLR-P 干泵，说明各工序难点，附分子泵与温控机。",
  keyword: "显示面板真空泵",
  keywords: "显示面板真空泵, FPD 真空泵, OLED 真空泵, LCD 真空泵, 面板 PECVD 泵, 显示刻蚀泵, 蒸镀真空泵, GHC, GLR, 通嘉科技",
  eyebrow: "DISPLAY · 新型显示",
  h1: "面向显示面板（FPD）工艺的干式真空泵",
  lead: "OLED 和 LCD 面板产线里，既有 PECVD、刻蚀这类副产物很多的重负荷工序，也有 PVD、蒸镀、贴合这类整天在大气与真空之间往返的轻负荷工序。Grand Hitek 对重负荷工序推荐一体爪式的 GHC，对轻负荷工序推荐多级罗茨的 GLR。",
  labels: { otherIndustries: "其他行业" },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "面板产线上泵要面对什么",
      paras: [
        "制作薄膜晶体管的 PECVD 工序要沉积 SiN、SiON 和 SiO₂ 薄膜，会留下粉尘和易冷凝的副产物，还要用到硅烷这类可燃气体。金属与非金属刻蚀工序则以腐蚀性气体为主。这些场合推荐耐粉尘的 GHC 系列。",
        "溅射（PVD）、装载腔与传送腔（LL/TC）、有机蒸镀和贴合，负担主要不在副产物，而在不停地抽气。它们一天要在大气与真空之间往返许多次，抽气时间和运行功率最要紧，推荐 GLR。光刻工序里的涂布机会出现冷凝，所以指定使用 P 型号（GLR-P）。",
        "Grand Hitek 在 2017 年以 GHC 系列进入严苛的显示工艺。按公司数据，2024 年其在中国平板显示领域的份额超过 65%。",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-group",
      title: "按负荷类型分组的工艺",
      sub: "OHI Tech 整理的对照表：把重负荷与轻负荷两类工序，对应到系列和优先核对的规格。",
      cols: ["工艺分组", "工艺", "主要难点", "系列", "优先核对"],
      rows: [
        ["沉积（重负荷）", "PECVD SiN · SiON · SiO₂", "冷凝 · 腐蚀 · 粉尘 · 可燃气体", "GHC", "大腔体看 GHC3000 – GHC6000；温度版本（T、Z 或 L）"],
        ["刻蚀", "金属刻蚀 · 非金属刻蚀", "腐蚀 · 冷凝", "GHC", "腐蚀性气体浓度和氮气吹扫条件"],
        ["成膜与传送（轻负荷）", "PVD · LL/TC · 蒸镀 · 贴合", "频繁抽气", "GLR", "抽气时间与运行功率（GLR600 为 0.8 kW）"],
        ["光刻", "涂布机（光刻）", "冷凝", "GLR-P", "P 型号 GLR2000(P) · GLR3000(P)"],
      ],
      alt: true,
    },
    {
      kind: "prose",
      id: "pick-notes",
      title: "选型时还要看什么",
      paras: [
        "对显示面板产线来说，选泵不能只看抽速。GHC 面向清洁、一般和严苛三类工艺，粉尘处理能力强、可靠性高，所以 PECVD 和刻蚀工序通常先从它看起。型号从 GHC200 到 GHC6000，抽速在 220 至 5,500 m³/h 之间，可以按腔体大小对应。",
        "GLR 是通用型的多级罗茨泵，适合清洁和一般工艺，在 FPD、LED 等行业都有应用，特点是可靠性高、使用成本低。GLR600 的运行功率只有 0.8 kW，更适合每天反复抽气的轻负荷工序。遇到涂布机这类有冷凝的工序，就改选带 P 标记的型号。",
        "实际选型时，建议同时确认三件事：工艺气体与副产物的种类、腔体要求的抽速和极限压力，以及现场的电源、冷却水和氮气条件。条件齐了，OHI Tech 才能把候选缩小到具体型号并报价。",
      ],
    },
    {
      kind: "cards",
      id: "related",
      title: "与泵一起评估的设备",
      items: [
        { title: "GTP 分子泵", body: "磁悬浮 GTP-M 用于显示和真空镀膜设备；脂润滑的 GTP-G1400、G2400 用于 ITO 玻璃和 LCD。", img: { src: `${IMG}/gtp-m.webp`, w: 372, h: 480 }, page: "molecular" },
        { title: "温控机 GLC", body: "五个型号，面向半导体与显示生产中的刻蚀、CVD、扩散和 ALD 工序。", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
        { title: "干泵规格表", body: "GHC 与 GLR 全部型号的抽速、极限真空、功率和尺寸，在一处就能比较。", img: { src: `${IMG}/glr.webp`, w: 640, h: 621 }, page: "dry", hash: "specs" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "显示面板的 PECVD 用哪种泵？",
      a: "推荐 GHC。沉积 SiN、SiON 和 SiO₂ 的 PECVD 会产生大量粉尘和易冷凝副产物，还要通入硅烷等可燃气体，耐粉尘的一体爪式结构比较合适。大腔体可以从 GHC3000 及以上的型号看起。",
    },
    {
      q: "PVD、装载腔这类轻负荷工序适合什么？",
      a: "推荐 GLR。PVD、LL/TC、蒸镀和贴合的负担主要来自在大气与真空之间往返，抽气时间短、运行功率低的多级罗茨泵更合适。光刻工序的涂布机会出现冷凝，指定使用 GLR-P。",
    },
    {
      q: "Grand Hitek 在显示领域有什么业绩？",
      a: "Grand Hitek 在 2017 年以 GHC 系列进入严苛的显示工艺。公司数据显示，2024 年其在中国平板显示领域的份额超过 65%。",
    },
  ],
};
