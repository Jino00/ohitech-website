import type { L4Page, PageCopy } from "./types";
import { MOLECULAR_ZH } from "./i18n/molecular.zh";
import { MOLECULAR_JA } from "./i18n/molecular.ja";

/*
 * /products/grandhitek/molecular-pump — 대표 검색어 «분자 펌프».
 * 사실: content-inventory §3(GTP-M 원리·공통 사양, GTP-G/L 표, GTP-H, 전용 전원).
 * N₂ 배기속도 상한: 중문 사양표 4,300 L/s 채택(영문표는 4,000까지 6개 값 — 큰 값이 유리, Jino 12-07 22:51). 모델별 대응은 확인 안 돼 범위로만 쓴다.
 * 싣지 않음: GTP-M 모델별 사양표(병합 셀로 열↔모델 대응 확인 안 됨),
 *            전원의 적합 모델명(전원표 G2000/G4200 ↔ 목록 G2400/L4400 불일치).
 * 옛 쪽의 다섯째 산업 «LED·기타»는 여기 «다른 적용 분야» 구획으로 옮겼다(계약 ⑥).
 */

const KO: PageCopy = {
  title: "분자 펌프 GTP-M·GTP-G·GTP-H | Grand Hitek 한국 총판 — OHI Tech",
  description:
    "Grand Hitek GTP 분자 펌프: 반도체 식각·PVD용 자기부상 GTP-M, 코팅·태양광·과학기기용 그리스 윤활 GTP-G·L, 질량분석·리크 검사용 GTP-H. 용도별 선정표와 모델별 배기속도·플랜지·회전수를 비교하세요.",
  keyword: "분자 펌프",
  keywords: "분자 펌프, 터보 분자 펌프, 자기부상 분자 펌프, 마그네틱 베어링 분자 펌프, 그리스 윤활 분자 펌프, 고진공 펌프, GTP-M, GTP-G, GTP-L4400, GTP-H80, Grand Hitek",
  eyebrow: "MOLECULAR PUMPS · 分子泵",
  h1: "고진공을 맡는 GTP 분자 펌프 — 자기부상·그리스 윤활·계측기용",
  lead: "드라이 펌프가 대기압에서 저진공까지 끌어내리면, 그다음 고진공 구간은 분자 펌프가 맡습니다. Grand Hitek GTP 시리즈는 반도체 식각·PVD용 자기부상형 GTP-M, 코팅·태양광·과학기기용 그리스 윤활형 GTP-G·L, 질량분석기와 리크 디텍터에 들어가는 소형 GTP-H로 나뉩니다.",
  labels: {
    gTitle: "GTP-G · GTP-L 사양",
    gSub: "그리스 윤활 세라믹 볼 베어링을 쓰는 다섯 모델입니다.",
    gCols: "모델|N₂ / He 배기속도 (L/s)|흡기 / 배기|압축비 (N₂)|회전수 (rpm)|무게|권장 전단 펌프",
    gNote: "공통: RS-485 통신, 임의 각도 설치(GTP-L4400은 수직 ±5°), 극한 압력 5×10⁻⁶ Pa(ISO-K)·5×10⁻⁷ Pa(CF), 사용 환경 자기장 3 mT 이하. GTP-G300은 진동 0.1 μm 이하·소음 55 dB 이하(공랭 표준), G800·G1400·G2400은 진동 0.05 μm 이하·최대 입력 1,000 W.",
    hTitle: "GTP-H 계측기용 사양",
    hSub: "질량분석기·리크 디텍터 같은 장비 안에 들어가는 소형 분자 펌프입니다.",
    hCols: "모델|N₂ 배기속도 (L/s)|극한 압력|흡기 / 배기|회전수 (rpm)|권장 전단 펌프|무게",
    hNote: "GTP-H80D의 배기속도는 흡기구별 값입니다. 두 모델 모두 기동 압력 1,500 Pa, 공랭·수냉 선택, 사용 온도 5–45 ℃입니다.",
    ledTitle: "LED·과학기기 등 다른 적용 분야",
    ledSub: "드라이 펌프와 분자 펌프가 반도체 밖에서 쓰이는 곳을 모았습니다.",
  },
  blocks: [
    { kind: "slot", name: "cards" },
    {
      kind: "table",
      id: "choose",
      title: "용도별로 먼저 볼 모델",
      sub: "용도에서 출발해 GTP 모델을 좁히는 OHI Tech 선정표입니다.",
      cols: ["용도", "먼저 볼 모델", "N₂ 배기속도", "고르는 이유"],
      rows: [
        ["반도체 식각·PVD·HDP-CVD·이온주입", "GTP-M", "1,850 – 4,300 L/s", "비접촉 자기 베어링. 공정 가스 부하·목표 압력·플랜지에 맞춰 모델을 나눠 고릅니다."],
        ["디스플레이·진공 코팅의 대형 챔버", "GTP-M · GTP-G2400", "2,050 – 4,300 L/s", "큰 배기속도가 필요하고 설치 각도가 자유로워야 할 때"],
        ["광학 코팅·경질 코팅·범반도체 장비", "GTP-G800", "650 L/s", "중형 챔버용, 전단 펌프 4–10 L/s"],
        ["태양광 제조·ITO 유리·LCD·환경 시뮬레이션", "GTP-G1400 · GTP-G2400", "1,350 – 2,050 L/s", "임의 각도 설치, 그리스 윤활로 관리가 단순"],
        ["진공로·진공 소결·분진 섞인 가스", "GTP-L4400", "4,200 L/s", "분진이 섞인 가스도 배기 가능, 수직 ±5° 설치"],
        ["리크 디텍터·질량분석·주사전자현미경", "GTP-G300", "300 L/s", "진동 0.1 μm 이하·소음 55 dB 이하"],
        ["질량분석기·미량 원소 분석", "GTP-H80", "90 L/s", "72,000 rpm 소형, 무게 3 kg(LF)"],
        ["리크 검사·환경 모니터링", "GTP-H80D", "90 / 10 / 10 L/s", "흡기구가 여러 개인 분류형 — 한 대로 두세 대 몫"],
      ],
      note: "실제 선정은 챔버 부피, 공정 가스 종류와 유량, 목표 압력, 흡기 플랜지 규격을 확인한 뒤 확정합니다.",
    },
    {
      kind: "cards",
      id: "gtp-m-design",
      title: "GTP-M 자기부상 분자 펌프의 구조",
      sub: "로터가 어디에도 닿지 않고 떠서 도는 구조라 마찰과 마모가 적습니다.",
      cols: 3,
      items: [
        { title: "5자유도 능동 자기 베어링", body: "비접촉 방식으로 로터 위치를 검출하고 다섯 방향을 능동 제어합니다.", points: ["기계적 접촉 없이 떠서 회전해 마찰·마모가 적습니다.", "어느 각도로든 설치할 수 있습니다."] },
        { title: "고속 직결 모터와 로터", body: "고강도 알루미늄 합금 로터를 5축으로 정밀 가공하고 날개 형상을 다듬었습니다.", points: ["정격 회전수 24,000 – 36,500 rpm(모델별)", "흡기 플랜지 VG200 · ISO200F · ICF253부터 VG400 · ISO400F · ICF458까지"] },
        { title: "지능형 제어", body: "운전 상태를 감시하고 전단 펌프·밸브와 연동합니다.", points: ["고장 예고와 예지 보전", "정전 시 보호 기능", "공통: 극한 압력 10⁻⁷ Pa(베이킹 후), 배기 KF40, 수냉, 소음 55 dB, 입력 200–240 V"] },
      ],
      alt: true,
    },
    { kind: "slot", name: "gtpG" },
    { kind: "slot", name: "gtpH" },
    {
      kind: "prose",
      id: "power",
      title: "분자 펌프 전용 전원",
      paras: [
        "IGBT와 고속 프로그래머블 소자로 만든 디지털 제어 전원입니다. 회전 속도를 따라가는 자동 추종 기능과 제동 기능이 있고, 가속·운전 중 과전류, 감속 중 과전압, 저전압, 과열, 펌프 과열을 감지해 보호합니다. 출력 정합 변압기를 안에 넣었습니다.",
        "외부 제어는 버튼 하나로 기동·정지, 무전압 고장 신호, 0–10 V 주파수 아날로그 출력, RS-485 통신으로 할 수 있습니다. 입력은 220 V AC ±10%, 50/60 Hz, 사용 환경은 0–40 ℃·습도 80% 미만입니다. 어떤 펌프 모델과 짝을 이루는지는 자료마다 표기가 달라 문의하실 때 확인해 드립니다.",
      ],
      alt: true,
    },
    { kind: "slot", name: "led" },
  ],
  faq: [
    {
      q: "분자 펌프는 드라이 펌프와 무엇이 다른가요?",
      a: "드라이 펌프는 대기압에서 저진공까지 배기하는 포어라인 펌프이고, 분자 펌프는 그 뒤 고진공 구간을 맡습니다. 분자 펌프는 혼자서는 대기압에서 시작할 수 없어 전단에 드라이 펌프 같은 배기 펌프가 필요합니다. 예를 들어 GTP-G300은 2–6 L/s, GTP-L4400은 30–70 L/s 전단 펌프를 권장합니다.",
    },
    {
      q: "자기부상 분자 펌프(GTP-M)는 무엇이 좋은가요?",
      a: "로터를 5자유도 능동 자기 베어링으로 띄워 돌리기 때문에 기계적 접촉이 없어 마찰과 마모가 적고, 어느 각도로든 설치할 수 있습니다. 운전 상태 감시, 전단 펌프·밸브 연동, 고장 예고, 정전 보호 기능도 갖췄습니다.",
    },
    {
      q: "GTP-M은 모델을 어떻게 고르나요?",
      a: "GTP-M은 M2201·M3400·M4500 세 계열이 있고 흡기 플랜지는 VG200부터 ISO400F까지, N₂ 배기속도는 1,850–4,300 L/s 범위입니다. 공정 가스 부하, 목표 압력, 플랜지 규격에 따라 모델을 나눠 고르므로 OHI Tech가 조건을 확인한 뒤 모델과 사양을 안내합니다.",
    },
  ],
};

const EN: PageCopy = {
  title: "Molecular Pumps GTP-M, GTP-G, GTP-H | Grand Hitek",
  description:
    "Grand Hitek GTP molecular pumps: maglev GTP-M for etch and PVD, grease-lubricated GTP-G/L for coating and solar, compact GTP-H for instruments.",
  keyword: "molecular pump",
  keywords: "molecular pump, turbomolecular pump, maglev molecular pump, magnetic bearing turbo pump, grease lubricated molecular pump, high vacuum pump, GTP-M, GTP-G, GTP-L4400, GTP-H80, Grand Hitek",
  eyebrow: "MOLECULAR PUMPS · 分子泵",
  h1: "GTP molecular pumps for the high-vacuum stage — maglev, grease-lubricated and instrument types",
  lead: "A dry pump takes a chamber from atmosphere down to rough vacuum; the molecular pump takes over from there into high vacuum. Grand Hitek's GTP range comes in three families: maglev GTP-M for semiconductor etch and PVD, grease-lubricated GTP-G and GTP-L for coating, solar and scientific equipment, and the compact GTP-H built into mass spectrometers and leak detectors.",
  labels: {
    gTitle: "GTP-G and GTP-L specifications",
    gSub: "Five models running on grease-lubricated ceramic ball bearings.",
    gCols: "Model|N₂ / He speed (L/s)|Inlet / outlet|Compression ratio (N₂)|Speed (rpm)|Weight|Recommended backing pump",
    gNote: "Common to all: RS-485 interface, mounting at any angle (GTP-L4400 vertical within ±5°), ultimate pressure 5×10⁻⁶ Pa (ISO-K) or 5×10⁻⁷ Pa (CF), ambient magnetic field up to 3 mT. GTP-G300 vibration ≤ 0.1 μm and noise ≤ 55 dB with standard air cooling; G800, G1400 and G2400 vibration ≤ 0.05 μm and maximum input 1,000 W.",
    hTitle: "GTP-H instrument pump specifications",
    hSub: "Compact molecular pumps that sit inside instruments such as mass spectrometers and leak detectors.",
    hCols: "Model|N₂ speed (L/s)|Ultimate pressure|Inlet / outlet|Speed (rpm)|Recommended backing pump|Weight",
    hNote: "For GTP-H80D the speed is given per inlet port. Both models start at 1,500 Pa, offer air or water cooling and run at 5–45 ℃.",
    ledTitle: "Other applications: LED, scientific instruments and more",
    ledSub: "Where Grand Hitek dry and molecular pumps are used outside semiconductor fabs.",
  },
  blocks: [
    { kind: "slot", name: "cards" },
    {
      kind: "table",
      id: "choose",
      title: "Which model to look at first",
      sub: "OHI Tech's selection table: start from the application and narrow down to a GTP model.",
      cols: ["Application", "Model to check first", "N₂ pumping speed", "Why it fits"],
      rows: [
        ["Semiconductor etch, PVD, HDP-CVD and implant", "GTP-M", "1,850 – 4,300 L/s", "Contact-free magnetic bearings; the model is chosen by gas load, target pressure and flange."],
        ["Large display and vacuum-coating chambers", "GTP-M · GTP-G2400", "2,050 – 4,300 L/s", "When you need high speed and freedom in mounting angle"],
        ["Optical and hard coating, pan-semiconductor tools", "GTP-G800", "650 L/s", "Mid-size chambers; 4–10 L/s backing pump"],
        ["Solar manufacturing, ITO glass, LCD, environmental test", "GTP-G1400 · GTP-G2400", "1,350 – 2,050 L/s", "Any-angle mounting; grease lubrication keeps upkeep simple"],
        ["Vacuum furnaces, sintering, gas carrying dust", "GTP-L4400", "4,200 L/s", "Can pump gas that carries dust; mounted vertically within ±5°"],
        ["Leak detectors, mass spectrometry, SEM", "GTP-G300", "300 L/s", "Vibration ≤ 0.1 μm, noise ≤ 55 dB"],
        ["Mass spectrometers, trace-element analysis", "GTP-H80", "90 L/s", "Compact 72,000 rpm unit weighing 3 kg (LF)"],
        ["Leak testing, environmental monitoring", "GTP-H80D", "90 / 10 / 10 L/s", "Split-flow pump with several inlets that replaces two or three pumps"],
      ],
      note: "The final model is confirmed after we check chamber volume, gas type and flow, target pressure and inlet flange size.",
    },
    {
      kind: "cards",
      id: "gtp-m-design",
      title: "Inside the GTP-M maglev molecular pump",
      sub: "The rotor floats without touching anything, so friction and wear stay low.",
      cols: 3,
      items: [
        { title: "Five-axis active magnetic bearings", body: "Rotor position is sensed without contact and controlled actively along five axes.", points: ["The rotor spins suspended with no mechanical contact, keeping friction and wear low.", "The pump can be mounted at any angle."] },
        { title: "High-speed direct-drive motor and rotor", body: "A high-strength aluminium-alloy rotor is machined on five axes and its blade profile refined.", points: ["Rated speed 24,000 – 36,500 rpm depending on model", "Inlet flanges from VG200, ISO200F and ICF253 up to VG400, ISO400F and ICF458"] },
        { title: "Intelligent control", body: "Monitors running conditions and works in step with the backing pump and valves.", points: ["Fault warning and predictive maintenance", "Protection on power failure", "Common data: 10⁻⁷ Pa ultimate after bake-out, KF40 exhaust, water cooling, 55 dB, 200–240 V input"] },
      ],
      alt: true,
    },
    { kind: "slot", name: "gtpG" },
    { kind: "slot", name: "gtpH" },
    {
      kind: "prose",
      id: "power",
      title: "Dedicated power supply for molecular pumps",
      paras: [
        "The digitally controlled supply is built on IGBTs and fast programmable devices. It tracks rotor speed automatically, can brake the pump, and protects against over-current while accelerating or running, over-voltage while decelerating, under-voltage, overheating of the supply and overheating of the pump. An output-matching transformer is built in.",
        "External control covers one-button start and stop, a volt-free fault contact, a 0–10 V analogue frequency signal and RS-485. Input is 220 V AC ±10% at 50/60 Hz, for 0–40 ℃ and below 80% humidity. Sources differ on which pump models each supply is paired with, so we confirm the pairing when you inquire.",
      ],
      alt: true,
    },
    { kind: "slot", name: "led" },
  ],
  faq: [
    {
      q: "How does a molecular pump differ from a dry pump?",
      a: "A dry pump is the foreline pump that works from atmosphere down to rough vacuum; the molecular pump then handles the high-vacuum range. A molecular pump cannot start from atmosphere on its own, so it needs a backing pump such as a dry pump. GTP-G300, for instance, calls for a 2–6 L/s backing pump and GTP-L4400 for 30–70 L/s.",
    },
    {
      q: "What are the benefits of the maglev GTP-M?",
      a: "Its rotor is levitated by five-axis active magnetic bearings, so there is no mechanical contact, little friction or wear, and the pump can be mounted at any angle. It also monitors its own condition, interlocks with the backing pump and valves, warns of faults and protects itself on power loss.",
    },
    {
      q: "How is a GTP-M model chosen?",
      a: "GTP-M comes in three families — M2201, M3400 and M4500 — with inlet flanges from VG200 up to ISO400F and N₂ speeds between 1,850 and 4,300 L/s. The model depends on the process gas load, target pressure and flange, so OHI Tech confirms your conditions and then recommends a model with its specification.",
    },
  ],
};

export const MOLECULAR_PAGE: L4Page = { ko: KO, en: EN, zh: MOLECULAR_ZH ?? EN, ja: MOLECULAR_JA ?? EN };
