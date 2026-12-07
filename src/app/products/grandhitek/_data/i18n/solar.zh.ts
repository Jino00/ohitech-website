import type { PageCopy } from "../types";
import { IMG } from "../legacy";

export const SOLAR_ZH: PageCopy = {
  title: "光伏真空泵 拉晶·电池片·组件干泵 | Grand Hitek — OHI Tech",
  description:
    "为拉晶、电池片 PECVD/LPCVD/ALD、HJT 和组件层压选泵：Grand Hitek 的 GS、GT、GHR、GLR-P 与叠层 Mizar，附工序难点与 GS 对比表。",
  keyword: "光伏真空泵",
  keywords: "光伏真空泵, 太阳能真空泵, 电池片真空泵, 拉晶真空泵, 电池片 PECVD 泵, HJT 真空泵, 层压真空泵, GS 系列, 通嘉科技",
  eyebrow: "SOLAR PV · 太阳能光伏",
  h1: "面向光伏拉晶、电池片和组件生产的真空泵",
  lead: "光伏产线每一道工序的难题各不相同：拉晶有粉尘，电池片的 PECVD、LPCVD 和 ALD 有粉尘和热分解，HJT 则要通入大量氢气。Grand Hitek 以一体爪式的 GS 系列为主线，再按各工序的情况加入 GT、GHR、GLR-P 和叠层的 Mizar 系统。",
  labels: {
    otherIndustries: "其他行业",
    gsTitle: "GS 系列一览",
    gsSub: "GS 系列是光伏电池片产线的主力，这里按抽速、运行功率、重量和占地重新排列。",
    gsCols: "型号|最大抽速 (m³/h)|极限真空 (mbar)|运行功率 (kW)|重量 (kg)|占地 长×宽 (mm)",
    gsNote: "来源：Grand Hitek GS 规格表。运行功率取自该表的运行数值。电源 380–480 V。",
  },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "光伏工艺与真空泵",
      paras: [
        "生长单晶硅棒的拉晶炉要长时间保持真空，期间持续产生粉尘。这里推荐耐粉尘的 GS 系列（GS-S），螺杆式的 GT 系列也列在拉晶的推荐之中。",
        "电池片生产中，PECVD 和 LPCVD 以粉尘为主要难题，ALD 还要再加上热分解。这些工序推荐一体爪式 GS 系列，型号从 1,800 m³/h 级到 5,500 m³/h。通入大量氢气的 HJT 工序需要大流量的 GHR；氢气超过 100 slm 的 HJT PECVD a-Si 则用 Mizar，也就是在增压泵下方叠放 GS3000 的组合。",
        "组件层压会遇到冷凝问题，所以指定 P 型号 GLR。按公司数据，Grand Hitek 在 2022–2023 年于光伏电池片领域的份额超过 50%，GS1800 还获评北京市新技术新产品。",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-step",
      title: "按工序先查哪些设备",
      sub: "OHI Tech 整理：从拉晶到组件的每道工序，对应其主要难点和设备。",
      cols: ["工序", "主要难点", "优先查看的设备", "备注"],
      rows: [
        ["拉晶", "粉尘", "GS-S · GT", "GT 是螺杆泵，1,800 m³/h 级起为双电机"],
        ["电池片 PECVD · LPCVD", "粉尘", "GS", "1,800 – 5,500 m³/h；极限真空 0.005 mbar（GS4200S 为 0.001）"],
        ["电池片 ALD", "热分解 · 粉尘", "GS · Mizar", "热分解是主要问题时推荐 Mizar"],
        ["HJT PECVD a-Si", "氢气超过 100 slm", "GHR · Mizar", "Mizar 最高可达 7,000 m³/h"],
        ["组件层压", "冷凝", "GLR-P", "P 型号 GLR2000(P) · GLR3000(P)"],
      ],
      alt: true,
    },
    { kind: "slot", name: "gsSpecs" },
    {
      kind: "cards",
      id: "related",
      title: "与泵一起评估的设备",
      items: [
        { title: "Mizar 集成系统", body: "增压泵 GMB6000 下方叠放 GS3000 的泵组，推荐用于 HJT PECVD a-Si 和 ALD。", img: { src: `${IMG}/system-mizar.webp`, w: 458, h: 560 }, page: "system" },
        { title: "GTP-G 分子泵", body: "脂润滑的 GTP-G1400 和 G2400，用于光伏制造和 ITO 玻璃工艺。", img: { src: `${IMG}/gtp-g2400.webp`, w: 388, h: 480 }, page: "molecular" },
        { title: "GT 螺杆泵", body: "用于拉晶、真空镀膜和电池生产的螺杆式干泵。", img: { src: `${IMG}/gt.webp`, w: 1200, h: 900 }, page: "dry", hash: "series-gt" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "光伏电池片的 PECVD 和 ALD 用哪种泵？",
      a: "推荐一体爪式 GS 系列。PECVD 和 LPCVD 的主要难题是粉尘，ALD 还要加上热分解；GS 型号覆盖 1,800 至 5,500 m³/h。热分解是主要问题的 ALD，也推荐叠层的 Mizar 系统。",
    },
    {
      q: "HJT 工艺适合什么泵？",
      a: "通入大量氢气的 HJT 工序推荐大流量多级罗茨 GHR。氢气超过 100 slm 的 HJT PECVD a-Si，推荐 Mizar——增压泵 GMB6000 叠放在 GS3000 上方，最高 7,000 m³/h。",
    },
    {
      q: "GS 和 GHC 有什么不同？",
      a: "两者都是一体爪式泵。GS 主要面向光伏工艺，覆盖 1,800 至 5,500 m³/h，使用 380–480 V 电源；GHC 面向严苛的半导体和显示工序，从 220 m³/h 级起，有 T、Z、L 三种温度版本，使用 208/380 V 电源。",
    },
  ],
};
