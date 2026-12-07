import type { PageCopy } from "../types";

export const TECH_ZH: PageCopy = {
  title: "干泵节能与技术 GMR 功耗与费用 | Grand Hitek — OHI Tech",
  description:
    "介绍 Grand Hitek 干泵的定转子一体结构、三重轴封、永磁电机和温度控制，以及各工艺难题的应对措施，并给出 GMR 的功耗和五年公用工程费用对比（人民币）。",
  keyword: "干泵节能",
  keywords: "干泵节能, 真空泵降耗, 干泵功耗, 真空泵公用工程费用, 干泵轴封, 永磁同步电机, PPACS, GMR, 通嘉科技",
  eyebrow: "TECHNOLOGY & ENERGY · 技术与节能",
  h1: "干泵技术与节能：结构、密封、温度控制与功耗",
  lead: "干泵能用多久、运行要花多少钱，取决于转子设计、轴封、电机，以及按工艺调好的温度控制。本页汇总 Grand Hitek 如何应对严苛的工艺条件，以及 GMR 系列在功耗和公用工程费用上与对比机型的差别。",
  labels: {
    energySource: "对比来源：Grand Hitek 公司介绍资料（2025 年 12 月）。所比较的机型名称（iXM、SGM）依原资料照录。",
    perTitle: "同一数据换算成每台每年的费用",
    perSub: "按每台每年折算（人民币）：OHI Tech 把上方的五年费用（1,000 台）换算成每台每年的费用。",
    perCols: "类别|GMR|iXM|SGM|GMR 对比 SGM",
    perNote: "计算方法：五年费用 ÷ 1,000 台 ÷ 5 年。金额为原资料的人民币数值，电价、氮气与冷却水单价为原资料的假设值，实际费用随合同单价与运行条件而变。",
  },
  blocks: [
    { kind: "slot", name: "tech" },
    { kind: "slot", name: "energy" },
    { kind: "slot", name: "perUnit" },
  ],
  faq: [
    {
      q: "GMR 系列能节省多少能耗？",
      a: "GMR600 的功耗为 0.8 kW，GMR1200 为 1.0 kW，比所对比的 SGM600A 和 SGM1200A 分别低 50% 和 44%（0.8 kW）。按 600 级、1200 级泵各 1,000 台运行五年来假设，电力、PCW 和 N₂ 的费用分别约低 50% 和 49%。实际节省多少，要看工艺和运行条件。",
    },
    {
      q: "为什么干泵的温度控制这么重要？",
      a: "泵内温度不同，工艺副产物会凝固（冷凝）、分解（热分解），或与泵体发生反应。像金属刻蚀这类冷凝是问题的工序，泵要在较高温度下运行；像 PEALD、WCVD 这类分解是问题的工序，则要降低泵内的气体温度。Grand Hitek 还按工艺调整氮气吹扫，并提供 T、Z、L 三种温度版本。",
    },
    {
      q: "PPACS® 产品理念是什么？",
      a: "这是 Grand Hitek 的产品开发方向，包含五个目标：Performance Enhanced、Power Optimized、Area Compacted、Cost Reduced 和 Safety Assured。公司自述的目标，是到 2030 年把真空系统的能耗、占地和总拥有成本各降低 30–50%。",
    },
  ],
};
