import type { PageCopy } from "../types";
import { IMG } from "../legacy";

export const SOLAR_JA: PageCopy = {
  title: "太陽光 真空ポンプ — インゴット・セル・モジュール向けドライポンプ | Grand Hitek",
  description:
    "単結晶の引き上げ、セルのPECVD・LPCVD・ALD、HJT、モジュールのラミネーションに合うGrand Hitekの真空ポンプ（GS・GT・GHR・GLR-P）と積層型Mizarを、工程ごとの課題とGS比較表であわせて紹介します。",
  keyword: "太陽光 真空ポンプ",
  keywords: "太陽光 真空ポンプ, 太陽電池 真空ポンプ, 結晶引き上げ 真空ポンプ, セル PECVD ポンプ, HJT 真空ポンプ, ラミネーション 真空ポンプ, GSシリーズ, Grand Hitek",
  eyebrow: "SOLAR PV · 太阳能光伏",
  h1: "太陽光発電のインゴット・セル・モジュール製造向け真空ポンプ",
  lead: "太陽光ラインでは、工程ごとに課題が変わります。結晶引き上げでは粉じん、セルのPECVD・LPCVD・ALDでは粉じんと熱分解、HJTでは大量の水素です。Grand Hitekは一体型クローのGSシリーズを軸に、それぞれの工程に合わせてGT・GHR・GLR-P、積層型のMizarを加えて推奨しています。",
  labels: {
    otherIndustries: "ほかの産業",
    gsTitle: "GSシリーズ一覧",
    gsSub: "太陽電池セルラインの主力であるGSシリーズを、排気速度・運転電力・重量・設置面積で並べ替えた表です。",
    gsCols: "モデル|最大排気速度 (m³/h)|到達真空 (mbar)|運転電力 (kW)|重量 (kg)|設置面積 L×W (mm)",
    gsNote: "出典：Grand Hitek GS仕様表。運転電力は同表の運転時の値です。電源は380〜480 V。",
  },
  blocks: [
    {
      kind: "prose",
      id: "overview",
      title: "太陽光プロセスと真空ポンプ",
      paras: [
        "単結晶インゴットを育成する結晶引き上げ炉は、長時間にわたって真空を保ち、その間ずっと粉じんが発生します。ここには粉じんに強いGSファミリー（GS-S）を推奨しており、結晶引き上げ向けにはスクリュー型のGTシリーズも挙げられています。",
        "セルの製造では、PECVDとLPCVDは粉じんが中心の課題で、ALDには熱分解が加わります。これらの工程には一体型クローのGSシリーズを推奨し、1,800 m³/hクラスから5,500 m³/hまでのモデルがあります。水素を大量に流すHJT工程には大流量向けのGHR、水素が100 slmを超えるHJT PECVD a-Siにはブースターの下にGS3000を配置したMizarが合います。",
        "モジュールのラミネーションでは凝縮が課題となるため、Pタイプ（GLR-P）を指定します。会社資料によると、Grand Hitekの太陽電池セル分野でのシェアは2022〜2023年に50%を超え、GS1800は「北京市新技術・新製品」に選ばれました。",
      ],
    },
    { kind: "slot", name: "selection" },
    {
      kind: "table",
      id: "by-step",
      title: "工程別に、まず確認する装置",
      sub: "インゴットからモジュールまでの各工程に、主な課題と装置を対応させたOHI Techのまとめです。",
      cols: ["工程", "主な課題", "最初に確認する装置", "備考"],
      rows: [
        ["結晶引き上げ", "粉じん", "GS-S · GT", "GTは1,800 m³/hクラス以上でモーター2台構成のスクリューポンプ"],
        ["セル PECVD · LPCVD", "粉じん", "GS", "1,800〜5,500 m³/h。到達真空は0.005 mbar（GS4200Sは0.001）"],
        ["セル ALD", "熱分解 · 粉じん", "GS · Mizar", "熱分解が課題の場合はMizarを推奨"],
        ["HJT PECVD a-Si", "水素100 slm超", "GHR · Mizar", "Mizarは最大7,000 m³/h"],
        ["モジュール ラミネーション", "凝縮", "GLR-P", "PタイプのGLR2000(P) · GLR3000(P)"],
      ],
      alt: true,
    },
    { kind: "slot", name: "gsSpecs" },
    {
      kind: "cards",
      id: "related",
      title: "ポンプとあわせて検討する装置",
      items: [
        { title: "統合システム Mizar", body: "ブースターGMB6000の下にGS3000を積み重ねたポンプセットで、HJT PECVD a-SiとALDに推奨されます。", img: { src: `${IMG}/system-mizar.webp`, w: 458, h: 560 }, page: "system" },
        { title: "分子ポンプ GTP-G", body: "グリース潤滑型のGTP-G1400・G2400は、太陽電池の製造やITOガラスの工程で使われます。", img: { src: `${IMG}/gtp-g2400.webp`, w: 388, h: 480 }, page: "molecular" },
        { title: "スクリューポンプ GT", body: "結晶引き上げ、真空コーティング、電池製造向けのスクリュー型ドライポンプです。", img: { src: `${IMG}/gt.webp`, w: 1200, h: 900 }, page: "dry", hash: "series-gt" },
      ],
    },
    { kind: "slot", name: "industries" },
  ],
  faq: [
    {
      q: "太陽電池セルのPECVDとALDにはどのポンプを使いますか？",
      a: "一体型クローのGSシリーズを推奨します。PECVDとLPCVDでは粉じんが主な課題で、ALDには熱分解が加わります。GSは1,800〜5,500 m³/hのモデルがそろっています。熱分解が課題のALDには、積層型のMizarも推奨されます。",
    },
    {
      q: "HJTプロセスにはどれが合いますか？",
      a: "水素を大量に流すHJT工程には、大流量向けの多段ルーツGHRを推奨します。水素が100 slmを超えるHJT PECVD a-Siには、GMB6000ブースターの下にGS3000を積み重ねた最大7,000 m³/hのMizarを推奨します。",
    },
    {
      q: "GSとGHCはどう違いますか？",
      a: "どちらも一体型クローポンプです。GSは主に太陽光プロセス向けで、1,800〜5,500 m³/hをカバーし、電源は380〜480 Vです。GHCは半導体・ディスプレイの過酷な工程向けで、220 m³/hクラスから始まり、T・Z・Lの温度仕様があり、電源は208/380 Vです。",
    },
  ],
};
