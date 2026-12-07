import type { PageCopy } from "../types";
import { IMG } from "../legacy";

export const SEMI_ZH: PageCopy = {
  title: "半导体真空泵 按工艺选型 | Grand Hitek — OHI Tech",
  description:
    "按刻蚀、CVD、ALD、离子注入和外延工艺，对照冷凝、腐蚀、粉尘、热反应、氢气等难点，选 Grand Hitek 的 GLR、GMR、GHC、GHR 干泵，并附中国晶圆厂装机记录。",
  keyword: "半导体真空泵",
  keywords: "半导体真空泵, 半导体干泵, 刻蚀真空泵, CVD 真空泵, ALD 泵, PECVD 泵, 离子注入泵, MOCVD 泵, 装载腔泵, 通嘉科技",
  eyebrow: "SEMICONDUCTOR · 半导体",
  h1: "按半导体工艺选真空泵：刻蚀、CVD、ALD、离子注入与外延",
  lead: "在晶圆厂里，磨损泵的几类条件——冷凝、腐蚀、粉尘、热反应和可燃气体——会随工艺而变，即使同一台设备也不例外。Grand Hitek 针对这些难点，把推荐分到 GLR、GMR、GHC、GHR 四个系列，并已在中国主要晶圆厂获得重复订单。",
  labels: {
    sourceNote: "客户记录依据 Grand Hitek 公司介绍资料（2025 年 12 月）。",
    otherIndustries: "其他行业",
  },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "Grand Hitek 在半导体产线上",
      paras: [
        "Grand Hitek 在 2017 年开发了 GHC 系列，由此进入严苛的显示和半导体工序，并从 2021 年起正式进入半导体市场。公司称，到 2025 年其产品线已覆盖半导体的全部工艺，用于半导体的干泵出货已超过 5,000 台。",
        "按公司数据，2025 年其在中国大陆半导体市场的份额为 15%。每类工艺对应各自的系列：装载腔、传送等轻负荷工艺，刻蚀与离子注入，粉尘多的 CVD 和 ALD，以及通入大流量氢气的外延工序。",
        "请先在下表按工艺名称找到推荐系列，并核对该工艺的主要难点（●）。同一工艺会因晶圆厂规模或副产物负荷不同而适用不同系列，所以 OHI Tech 会先确认条件，再定型号。",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-challenge",
      title: "按工艺难点看先查哪个系列",
      sub: "OHI Tech 把工艺表和应对措施的数据，按各工艺面临的难点重新归类。",
      cols: ["工艺难点", "典型工艺", "优先查看的系列", "应对方式"],
      rows: [
        ["冷凝：副产物在泵内凝固", "金属刻蚀 (AlCl₃) · 涂布机 · LPCVD 氮化物", "GMR · GHC", "提高泵温，配合加热套和氮气流，让副产物保持气相。"],
        ["腐蚀性气体", "多晶硅刻蚀 · HDP", "GMR（N 镍合金版）", "采用镍合金部件、温度更低的泵体，并用氮气稀释。"],
        ["粉尘与固体副产物", "PECVD 氧化物 · HARP · ALD", "GHC（一体爪式）", "爪式结构耐粉尘，再配合氮气吹扫和粉尘捕集器。"],
        ["热分解", "PEALD · WCVD · SACVD", "GHC（T 或 L 温度版）", "降低泵内气体温度，或加装热捕集器。"],
        ["氢气流量大", "MOCVD · Si EPI · SiC EPI", "GHR", "专为大流量 H₂ 工艺开发的系列。"],
        ["大气与真空之间频繁切换", "装载腔 · 传送 · PVD", "GLR", "洁净和一般工况用的罗茨泵，从 110 m³/h 的 GLR120 起。"],
      ],
      alt: true,
    },
    { kind: "slot", name: "references" },
    {
      kind: "cards",
      id: "related",
      title: "与泵一起评估的设备",
      items: [
        { title: "集成真空系统", body: "把泵与尾气处理组合在一起的平台，例如用于 WCVD 和 PECVD 的 Alioth，或用于扩散、外延和 MOCVD 的 Phecda。", img: { src: `${IMG}/system-alioth.webp`, w: 465, h: 437 }, page: "system" },
        { title: "尾气处理设备 GLS", body: "共四种路线，其中燃烧水洗式对应氢气工序，等离子水洗式用来分解 PFC。", img: { src: `${IMG}/gls-burn.webp`, w: 339, h: 368 }, page: "abatement" },
        { title: "温控机 GLC", body: "五个型号，从 HBM 刻蚀用的超低温型，到 CVD、ALD 用的高温型。", img: { src: `${IMG}/glc.webp`, w: 1200, h: 1200 }, page: "chiller" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "各半导体工艺该选哪个系列？",
      a: "装载腔、传送、PVD 和涂布机推荐 GLR；IMP 源、去胶/灰化、氧化物/多晶硅刻蚀和 HDP 推荐 GMR；ALD、PECVD、LPCVD、SACVD、MOCVD 和金属刻蚀推荐 GHC；MOCVD、Si EPI、SiC EPI、HJT 这类大流量 H₂ 工艺推荐 GHR。6 英寸和 8 英寸晶圆厂的金属刻蚀也推荐 GMR。",
    },
    {
      q: "这些泵在量产晶圆厂得到验证了吗？",
      a: "Grand Hitek 已获得中国主要芯片厂商的重复订单。据公司介绍资料，CXMT（DRAM）超过 800 台，HH Group（逻辑）超过 700 台，BYD 超过 500 台，最佳连续运行时间因客户而异，在 9,000 小时到 23,000 多小时之间。累计出货已超过 35,000 台，其中半导体用超过 5,000 台，2025 年在中国大陆半导体市场的份额为 15%。",
    },
    {
      q: "金属刻蚀该用 GMR 还是 GHC？",
      a: "两者都在推荐之列。金属刻蚀的关键问题是 AlCl₃ 冷凝，对策是让泵在中等温度下运行；6 英寸和 8 英寸晶圆厂推荐 GMR，其余情况推荐 GHC。请告知晶圆厂规模和副产物负荷，OHI Tech 会选出更合适的一款。",
    },
  ],
};
