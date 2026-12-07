import type { L4Page } from "./types";

/*
 * /products/grandhitek/dry-vacuum-pump — 대표 검색어 «드라이 펌프 사양»(홈의 «드라이 진공 펌프»와 겹치지 않게).
 * 옛 쪽의 시리즈 카드·공정별 지정 모델·모델명 규칙·카탈로그 + 12-07 재수집 사양표(specs.ts) + GT 스크루 시리즈.
 * FAQ: 옛 2번(시리즈 차이 — GLR 범위를 현재 사양표 3,600으로, GT 추가)·5번(모델명) + 새 1문항.
 */

export const DRY: L4Page = {
  ko: {
    title: "드라이 펌프 사양 GLR·GMR·GHC·GS·GHR·GT | Grand Hitek — OHI Tech",
    description:
      "Grand Hitek 드라이 진공 펌프 6개 시리즈의 사양표. 루츠·클로·스크루 구조별로 최대 배기속도, 극한 진공, 정격·운전 전력, 무게, 소음, 크기를 비교하고 공정별 지정 모델과 모델명 규칙을 확인하세요.",
    keyword: "드라이 펌프 사양",
    keywords: "드라이 펌프 사양, 드라이 진공 펌프 사양, 루츠 드라이 펌프, 클로 드라이 펌프, 스크루 진공 펌프, GLR, GMR, GHC, GS, GHR, GT, Grand Hitek",
    eyebrow: "DRY VACUUM PUMPS · 干式真空泵",
    h1: "드라이 펌프 시리즈별 사양과 고르는 법",
    lead: "Grand Hitek 드라이 진공 펌프는 다단 루츠(GLR·GMR·GHR), 일체형 클로(GHC·GS), 스크루(GT) 세 구조로 여섯 시리즈를 갖췄습니다. 카드에서 시리즈의 성격을 보고, 사양표에서 배기속도·극한 진공·전력·크기를 비교해 후보 모델을 좁혀 보세요.",
    labels: {
      specTitle: "시리즈별 사양표",
      specSub: "모델마다 최대 배기속도, 흡기·배기 포트, 극한 진공, 전력, 무게, 소음, 크기를 한 줄로 정리했습니다.",
      specCols: "모델|최대 배기속도 (m³/h)|흡기 / 배기|극한 진공 (mbar)|정격 / 운전 전력 (kW)|무게 (kg)|소음 dB(A)|크기 L×W×H (mm)",
      specNote: "출처: Grand Hitek 제품 사양표(2026년 12월 확인). GT 시리즈 전력의 둘째 값은 극한 진공에 도달했을 때의 전력입니다. «—»는 자료에 값이 없거나 중문·영문 자료가 서로 달라 싣지 않은 칸입니다. 수치는 제조사 표준 조건 기준이며 실제 공정 조건에서는 달라질 수 있습니다.",
      volt: "전원",
      specLink: "사양표",
      catSource: "타사 대응 모델은 Grand Hitek 회사소개서(2025.12) 기준 참고 정보입니다.",
    },
    lists: { gtProcesses: ["슬러리 혼합", "진공 주액", "진공 베이킹", "화성·실링", "전고체 건식 혼합"] },
    blocks: [
      {
        kind: "table",
        id: "mechanisms",
        title: "구조별 비교",
        sub: "같은 배기속도라도 구조에 따라 잘 견디는 부산물과 전력 특성이 다릅니다. OHI Tech가 사양표를 바탕으로 정리한 비교입니다.",
        cols: ["구조", "시리즈", "잘 맞는 조건", "고를 때 볼 점"],
        rows: [
          ["다단 루츠", "GLR · GMR · GHR", "클린·일반 공정, 로드락·이송, 식각·이온주입, 고유량 수소 공정", "운전 전력이 낮은 모델이 많습니다(GMR600 0.8 kW). 소음은 모델별 60~80 dB(A) 이하."],
          ["일체형 클로", "GHC · GS", "분진·응축성 부산물이 많은 CVD·ALD, 태양광 셀 공정", "온도 사양(T 고온 · Z 초고온 · L 저온)과 질소 퍼지 조건. 3,000 m³/h 이상 대형 모델까지."],
          ["스크루", "GT", "2차전지·잉곳 성장·진공 코팅 같은 산업용 진공, 분진이 많은 현장", "1,800 m³/h급부터는 모터 두 개 구성(7.5+7.5 kW). 극한 진공은 대형 모델 0.001 mbar."],
        ],
      },
      { kind: "slot", name: "series" },
      { kind: "slot", name: "specs" },
      { kind: "slot", name: "assign" },
      {
        kind: "prose",
        id: "how-to-read",
        title: "사양표를 읽을 때 확인할 것",
        paras: [
          "최대 배기속도는 펌프 입구 압력이 높을 때 낼 수 있는 최대값입니다. 실제로 필요한 값은 챔버 부피, 목표 압력에 도달해야 하는 시간, 공정 중 흘리는 가스 유량으로 정해지므로, 같은 등급 안에서도 공정 조건을 알려 주시면 한 단계 위나 아래 모델을 함께 비교해 드립니다.",
          "극한 진공은 가스를 흘리지 않을 때 도달하는 가장 낮은 압력입니다. 로드락처럼 자주 대기압과 진공을 오가는 공정은 배기 시간이, CVD·ALD처럼 부산물이 많은 공정은 펌프 내부 온도와 질소 퍼지 조건이 더 중요한 경우가 많습니다.",
          "정격 전력은 모터 용량이고 운전 전력은 실제로 돌 때 쓰는 전력입니다. 전기요금과 발열 계산에는 운전 전력을 씁니다. 흡기 포트 규격(ISO63·ISO100·ISO160·ISO200·ISO250 등)은 기존 배관과 바로 이어지는지 확인하는 데 필요합니다.",
        ],
        alt: true,
      },
      { kind: "slot", name: "catalog" },
    ],
    faq: [
      {
        q: "드라이 펌프 시리즈는 어떻게 다른가요?",
        a: "구조와 용도로 나뉩니다. GLR은 클린·일반 공정용 다단 루츠(110~3,600 m³/h), GMR은 식각·이온주입 챔버용 다단 루츠(210~1,800 m³/h), GHC는 분진에 강한 가혹 공정용 일체형 클로(220~5,500 m³/h), GS는 태양광 등에 쓰는 일체형 클로(1,800~5,500 m³/h), GHR은 고유량 수소 공정용 다단 루츠(600~650 m³/h), GT는 산업용 진공과 2차전지용 스크루(200~4,500 m³/h)입니다. 괄호 안은 최대 배기속도입니다.",
      },
      {
        q: "모델명(예: GHC1800T)은 어떻게 읽나요?",
        a: "명명 규칙상 G 다음 글자가 적용 공정(H: Harsh/H₂, M: Medium, L: Light), 그다음 글자가 구조(C: 클로, R: 루츠, S: 스크루), 숫자가 배기속도 등급(m³/h)입니다. 끝 글자는 온도 사양(T: 고온, Z: 초고온, L: 저온, 없음: 표준)과 내식 사양(N: 니켈합금, C: 코팅, 없음: 구상흑연주철)입니다. GHC1800T는 Harsh 공정용 클로 펌프, 1,800 m³/h급, 고온 사양입니다.",
      },
      {
        q: "정격 전력과 운전 전력은 어떻게 다른가요?",
        a: "정격 전력은 모터 용량이고, 운전 전력은 펌프가 실제로 돌 때 소비하는 전력입니다. 전기요금과 발열은 운전 전력으로 계산하는 것이 맞습니다. 예를 들어 GMR1200은 정격 4.8 kW이지만 운전 전력은 1.0 kW입니다. GT 시리즈 표의 둘째 값은 극한 진공에 도달했을 때의 전력입니다.",
      },
    ],
  },
  en: {
    title: "Dry Pump Specifications by Series | Grand Hitek — OHI Tech",
    description:
      "Specs for six Grand Hitek dry pump series: pumping speed, ultimate vacuum, power, weight, noise and size by Roots, claw and screw design, plus model naming.",
    keyword: "dry pump specifications",
    keywords: "dry pump specifications, dry vacuum pump specs, Roots dry pump, claw dry pump, screw vacuum pump, GLR, GMR, GHC, GS, GHR, GT, Grand Hitek",
    eyebrow: "DRY VACUUM PUMPS · 干式真空泵",
    h1: "Dry pump series: specifications and how to choose",
    lead: "Grand Hitek builds six dry pump series on three designs: multistage Roots (GLR, GMR, GHR), integrated claw (GHC, GS) and screw (GT). Use the cards to understand each series, then compare pumping speed, ultimate vacuum, power and footprint in the tables to shortlist a model.",
    labels: {
      specTitle: "Specification tables by series",
      specSub: "One line per model: maximum pumping speed, inlet and outlet ports, ultimate vacuum, power, weight, noise and dimensions.",
      specCols: "Model|Max. pumping speed (m³/h)|Inlet / outlet|Ultimate vacuum (mbar)|Rated / running power (kW)|Weight (kg)|Noise dB(A)|Size L×W×H (mm)",
      specNote: "Source: Grand Hitek product specification tables (checked December 2026). For the GT series the second power figure is the draw at ultimate vacuum. A dash marks a cell with no published value, or where the Chinese and English data disagree and we left it out. Values are the maker's standard conditions and will differ under real process loads.",
      volt: "Supply",
      specLink: "specifications",
      catSource: "Equivalent models from other makers follow Grand Hitek's company introduction (Dec 2025) and are for reference only.",
    },
    lists: { gtProcesses: ["Slurry mixing", "Vacuum electrolyte filling", "Vacuum baking", "Formation and sealing", "Solid-state dry mixing"] },
    blocks: [
      {
        kind: "table",
        id: "mechanisms",
        title: "Comparison by pump design",
        sub: "Two pumps with the same speed rating can behave very differently with by-products and power draw. OHI Tech compiled this comparison from the specification tables.",
        cols: ["Design", "Series", "Where it fits", "What to check when choosing"],
        rows: [
          ["Multistage Roots", "GLR · GMR · GHR", "Clean and general duty, load locks and transfer, etch and implant, high-flow hydrogen", "Many models run on very little power (GMR600 at 0.8 kW). Noise ratings range from below 60 to below 80 dB(A) by model."],
          ["Integrated claw", "GHC · GS", "CVD and ALD with heavy powder or condensable by-products, solar cell steps", "Temperature option (T high, Z ultra-high, L low) and nitrogen purge settings. Sizes run past 3,000 m³/h."],
          ["Screw", "GT", "Industrial vacuum such as battery lines, crystal pulling and vacuum coating; dusty sites", "From the 1,800 m³/h class up, two motors are fitted (7.5 + 7.5 kW). Larger models reach 0.001 mbar."],
        ],
      },
      { kind: "slot", name: "series" },
      { kind: "slot", name: "specs" },
      { kind: "slot", name: "assign" },
      {
        kind: "prose",
        id: "how-to-read",
        title: "Reading the specification tables",
        paras: [
          "Maximum pumping speed is the peak a pump delivers while its inlet pressure is still high. What you actually need depends on chamber volume, how fast you must reach the target pressure and how much gas flows during the process, so if you share those conditions we will compare the models one size above and below as well.",
          "Ultimate vacuum is the lowest pressure reached with no gas load. For load locks that cycle between atmosphere and vacuum, pump-down time usually matters more; for CVD and ALD steps with heavy by-products, internal pump temperature and nitrogen purge settings tend to decide the outcome.",
          "Rated power is the motor size, while running power is what the pump draws in operation, and it is the running figure that belongs in electricity and heat-load estimates. The inlet flange size (ISO63, ISO100, ISO160, ISO200, ISO250 and so on) tells you whether the pump connects straight to your existing foreline.",
        ],
        alt: true,
      },
      { kind: "slot", name: "catalog" },
    ],
    faq: [
      {
        q: "How do the dry pump series differ?",
        a: "They differ by design and duty. GLR is a multistage Roots pump for clean and general steps (110–3,600 m³/h); GMR is a multistage Roots pump for etch and implant chambers (210–1,800 m³/h); GHC is an integrated claw pump that tolerates heavy powder in harsh steps (220–5,500 m³/h); GS is an integrated claw pump used mainly in solar PV (1,800–5,500 m³/h); GHR is a multistage Roots pump for high-flow hydrogen (600–650 m³/h); and GT is a screw pump for industrial vacuum and battery lines (200–4,500 m³/h). The figures are maximum pumping speeds.",
      },
      {
        q: "How do I read a model name such as GHC1800T?",
        a: "Under the naming rule, the first letter after G is the application (H: Harsh/H₂, M: Medium, L: Light), the second is the mechanism (C: Claw, R: Roots, S: Screw), and the number is the pumping speed class in m³/h. Trailing letters give the temperature version (T: high, Z: ultra-high, L: low, none: standard) and anti-corrosion material (N: nickel alloy, C: coating, none: SG iron). GHC1800T is a harsh-duty claw pump, 1,800 m³/h class, high-temperature version.",
      },
      {
        q: "What is the difference between rated power and running power?",
        a: "Rated power is the size of the motor; running power is what the pump actually consumes while it operates. Electricity cost and heat load should be worked out from the running figure. A GMR1200, for example, is rated at 4.8 kW but runs at 1.0 kW. In the GT table, the second value is the draw at ultimate vacuum.",
      },
    ],
  },
  zh: {
    title: "干泵规格 GLR·GMR·GHC·GS·GHR·GT | Grand Hitek — OHI Tech",
    description:
      "Grand Hitek 六个干泵系列的规格表。按罗茨、爪式、螺杆结构比较最大抽速、极限真空、额定与运行功率、重量、噪音和尺寸，并查看按工艺指定的型号和型号命名规则。",
    keyword: "干泵规格",
    keywords: "干泵规格, 干式真空泵参数, 罗茨干泵, 爪式干泵, 螺杆真空泵, GLR, GMR, GHC, GS, GHR, GT, 通嘉科技",
    eyebrow: "DRY VACUUM PUMPS · 干式真空泵",
    h1: "各系列干泵的规格与选型方法",
    lead: "Grand Hitek 干泵按多级罗茨（GLR、GMR、GHR）、一体爪式（GHC、GS）、螺杆（GT）三种结构分为六个系列。先从卡片了解各系列的特点，再在规格表里比较抽速、极限真空、功率和尺寸，缩小候选型号。",
    labels: {
      specTitle: "各系列规格表",
      specSub: "每个型号一行，列出最大抽速、进排气口、极限真空、功率、重量、噪音和外形尺寸。",
      specCols: "型号|最大抽速 (m³/h)|进气 / 排气|极限真空 (mbar)|额定 / 运行功率 (kW)|重量 (kg)|噪音 dB(A)|尺寸 长×宽×高 (mm)",
      specNote: "来源：Grand Hitek 产品规格表（2026 年 12 月核对）。GT 系列功率的第二个数值是达到极限真空时的功率。“—”表示资料中没有数值，或中英文资料不一致而未列出。数值为厂家标准条件，实际工艺条件下会有差异。",
      volt: "电源",
      specLink: "规格表",
      catSource: "其他品牌的对应型号依据 Grand Hitek 公司介绍资料（2025.12），仅供参考。",
    },
    lists: { gtProcesses: ["浆料搅拌", "真空注液", "真空烘烤", "化成与封口", "固态电池干混"] },
    blocks: [
      {
        kind: "table",
        id: "mechanisms",
        title: "按结构比较",
        sub: "抽速相同的泵，因结构不同，耐受的副产物和功耗特点也不同。以下由 OHI Tech 根据规格表整理。",
        cols: ["结构", "系列", "适合的条件", "选型时要看的点"],
        rows: [
          ["多级罗茨", "GLR · GMR · GHR", "洁净和一般工艺，装载腔与传送，刻蚀与离子注入，大流量氢气工艺", "不少型号运行功率很低（GMR600 为 0.8 kW）。噪音按型号在 60 至 80 dB(A) 以下。"],
          ["一体爪式", "GHC · GS", "粉尘或易冷凝副产物多的 CVD、ALD，光伏电池片工艺", "温度版本（T 高温、Z 超高温、L 低温）与氮气吹扫条件；大型号超过 3,000 m³/h。"],
          ["螺杆", "GT", "电池产线、单晶拉制、真空镀膜等工业真空，粉尘多的现场", "1,800 m³/h 级以上为双电机（7.5+7.5 kW），大型号极限真空 0.001 mbar。"],
        ],
      },
      { kind: "slot", name: "series" },
      { kind: "slot", name: "specs" },
      { kind: "slot", name: "assign" },
      {
        kind: "prose",
        id: "how-to-read",
        title: "看规格表时要注意什么",
        paras: [
          "最大抽速是泵入口压力较高时能达到的峰值。实际需要多少，要看腔体容积、到达目标压力的时间要求，以及工艺中通入的气体流量。告诉我们这些条件，我们会把同级别上下相邻的型号一起比较。",
          "极限真空是不通气时能达到的最低压力。像装载腔这样频繁在大气和真空之间切换的工艺，更看重抽气时间；CVD、ALD 这类副产物多的工艺，泵内温度和氮气吹扫条件往往更关键。",
          "额定功率是电机容量，运行功率是实际运转时的耗电，估算电费和发热时应使用运行功率。进气口规格（ISO63、ISO100、ISO160、ISO200、ISO250 等）决定能否直接接上现有前级管路。",
        ],
        alt: true,
      },
      { kind: "slot", name: "catalog" },
    ],
    faq: [
      {
        q: "各干泵系列有什么不同？",
        a: "按结构和用途区分。GLR 是用于洁净和一般工艺的多级罗茨泵（110~3,600 m³/h）；GMR 是用于刻蚀和离子注入腔体的多级罗茨泵（210~1,800 m³/h）；GHC 是耐粉尘、面向严苛工艺的一体爪式泵（220~5,500 m³/h）；GS 是主要用于光伏的一体爪式泵（1,800~5,500 m³/h）；GHR 是面向大流量氢气的多级罗茨泵（600~650 m³/h）；GT 是用于工业真空和锂电池产线的螺杆泵（200~4,500 m³/h）。括号内为最大抽速。",
      },
      {
        q: "型号（例如 GHC1800T）怎么读？",
        a: "按命名规则，G 后面的第一个字母表示工况（H：Harsh/H₂，M：Medium，L：Light），第二个字母表示结构（C：爪式，R：罗茨，S：螺杆），数字是抽速等级（m³/h）。末尾字母表示温度版本（T 高温、Z 超高温、L 低温，不写为标准）和防腐材质（N 镍合金、C 涂层，不写为球墨铸铁）。GHC1800T 就是严苛工况用爪式泵、1,800 m³/h 级、高温版。",
      },
      {
        q: "额定功率和运行功率有什么区别？",
        a: "额定功率是电机的容量，运行功率是泵实际运转时消耗的功率。计算电费和发热量时应以运行功率为准。例如 GMR1200 额定 4.8 kW，运行功率只有 1.0 kW。GT 系列表中的第二个数值是达到极限真空时的功率。",
      },
    ],
  },
  ja: {
    title: "ドライポンプ仕様 GLR・GMR・GHC・GS・GHR・GT | Grand Hitek — OHI Tech",
    description:
      "Grand Hitekドライポンプ6シリーズの仕様表。ルーツ・クロー・スクリューの構造別に最大排気速度、到達真空、定格・運転電力、重量、騒音、寸法を比較し、プロセス別の指定モデルと型番の読み方を確認できます。",
    keyword: "ドライポンプ 仕様",
    keywords: "ドライポンプ 仕様, ドライ真空ポンプ 仕様, ルーツ ドライポンプ, クロー ドライポンプ, スクリュー 真空ポンプ, GLR, GMR, GHC, GS, GHR, GT, Grand Hitek",
    eyebrow: "DRY VACUUM PUMPS · 干式真空泵",
    h1: "ドライポンプのシリーズ別仕様と選び方",
    lead: "Grand Hitekのドライ真空ポンプは、多段ルーツ（GLR・GMR・GHR）、一体型クロー（GHC・GS）、スクリュー（GT）の3構造で6シリーズをそろえています。カードでシリーズの性格をつかみ、仕様表で排気速度・到達真空・電力・寸法を比べて候補モデルを絞り込んでください。",
    labels: {
      specTitle: "シリーズ別仕様表",
      specSub: "モデルごとに最大排気速度、吸気・排気ポート、到達真空、電力、重量、騒音、寸法を1行にまとめました。",
      specCols: "モデル|最大排気速度 (m³/h)|吸気 / 排気|到達真空 (mbar)|定格 / 運転電力 (kW)|重量 (kg)|騒音 dB(A)|寸法 L×W×H (mm)",
      specNote: "出典：Grand Hitek製品仕様表（2026年12月確認）。GTシリーズの電力の2つ目の値は到達真空時の電力です。「—」は資料に値がない、または中国語版と英語版の資料が食い違うため掲載していない欄です。数値はメーカー標準条件で、実際のプロセス条件では変わることがあります。",
      volt: "電源",
      specLink: "仕様表",
      catSource: "他社対応モデルはGrand Hitek会社紹介資料（2025.12）に基づく参考情報です。",
    },
    lists: { gtProcesses: ["スラリー混合", "真空注液", "真空ベーキング", "化成・封止", "全固体電池の乾式混合"] },
    blocks: [
      {
        kind: "table",
        id: "mechanisms",
        title: "構造別の比較",
        sub: "同じ排気速度でも、構造によって耐えられる副生成物と電力特性が異なります。OHI Techが仕様表をもとに整理した比較です。",
        cols: ["構造", "シリーズ", "向いている条件", "選ぶときの確認点"],
        rows: [
          ["多段ルーツ", "GLR · GMR · GHR", "クリーン・一般プロセス、ロードロック・搬送、エッチング・イオン注入、高流量水素プロセス", "運転電力の低いモデルが多くあります（GMR600は0.8 kW）。騒音はモデルにより60〜80 dB(A)以下。"],
          ["一体型クロー", "GHC · GS", "粉じん・凝縮性副生成物の多いCVD・ALD、太陽電池セル工程", "温度仕様（T 高温・Z 超高温・L 低温）と窒素パージ条件。3,000 m³/hを超える大型モデルまで。"],
          ["スクリュー", "GT", "二次電池・インゴット育成・真空コーティングなどの産業用真空、粉じんの多い現場", "1,800 m³/hクラス以上はモーター2台構成（7.5+7.5 kW）。大型モデルの到達真空は0.001 mbar。"],
        ],
      },
      { kind: "slot", name: "series" },
      { kind: "slot", name: "specs" },
      { kind: "slot", name: "assign" },
      {
        kind: "prose",
        id: "how-to-read",
        title: "仕様表を見るときの確認点",
        paras: [
          "最大排気速度は、ポンプ入口の圧力が高いときに出せる最大値です。実際に必要な値はチャンバー容積、目標圧力までの到達時間、プロセス中に流すガス流量で決まるため、条件をお知らせいただければ同クラスの一つ上・一つ下のモデルも合わせて比較します。",
          "到達真空は、ガスを流さないときに届く最も低い圧力です。ロードロックのように大気と真空を頻繁に行き来するプロセスでは排気時間が、CVD・ALDのように副生成物の多いプロセスではポンプ内部の温度と窒素パージ条件が、より重要になることが多くあります。",
          "定格電力はモーターの容量、運転電力は実際に回るときの消費電力です。電気料金と発熱の計算には運転電力を使います。吸気ポート規格（ISO63・ISO100・ISO160・ISO200・ISO250など）は、既存配管にそのままつながるかを確かめるのに必要です。",
        ],
        alt: true,
      },
      { kind: "slot", name: "catalog" },
    ],
    faq: [
      {
        q: "ドライポンプの各シリーズの違いは何ですか？",
        a: "構造と用途で分かれます。GLRはクリーン・一般プロセス向け多段ルーツ（110〜3,600 m³/h）、GMRはエッチング・イオン注入チャンバー向け多段ルーツ（210〜1,800 m³/h）、GHCは粉じんに強い過酷プロセス向け一体型クロー（220〜5,500 m³/h）、GSは太陽光などで使う一体型クロー（1,800〜5,500 m³/h）、GHRは高流量水素プロセス向け多段ルーツ（600〜650 m³/h）、GTは産業用真空と二次電池向けスクリュー（200〜4,500 m³/h）です。括弧内は最大排気速度です。",
      },
      {
        q: "型番（例：GHC1800T）はどう読みますか？",
        a: "命名規則では、Gの次の文字が用途（H：Harsh/H₂、M：Medium、L：Light）、その次が構造（C：クロー、R：ルーツ、S：スクリュー）、数字が排気速度クラス（m³/h）です。末尾の文字は温度仕様（T：高温、Z：超高温、L：低温、なし：標準）と耐食仕様（N：ニッケル合金、C：コーティング、なし：球状黒鉛鋳鉄）を表します。GHC1800TはHarsh用クローポンプ、1,800 m³/hクラス、高温仕様です。",
      },
      {
        q: "定格電力と運転電力はどう違いますか？",
        a: "定格電力はモーターの容量、運転電力はポンプが実際に回るときに消費する電力です。電気料金と発熱は運転電力で計算するのが適切です。たとえばGMR1200は定格4.8 kWですが、運転電力は1.0 kWです。GTシリーズの表の2つ目の値は到達真空時の電力です。",
      },
    ],
  },
};
