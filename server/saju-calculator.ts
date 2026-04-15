// Saju (Four Pillars) calculation logic
// This is a simplified version for demonstration purposes

export type ElementType = "Wood" | "Fire" | "Earth" | "Metal" | "Water";

export type ZodiacAnimal = "rat" | "ox" | "tiger" | "rabbit" | "dragon" | "snake" | "horse" | "sheep" | "monkey" | "rooster" | "dog" | "pig";

export interface ZodiacInfo {
  animal: ZodiacAnimal;
  korean: string;
  hanja: string;
}

const zodiacAnimals: ZodiacInfo[] = [
  { animal: "rat", korean: "쥐띠", hanja: "子" },
  { animal: "ox", korean: "소띠", hanja: "丑" },
  { animal: "tiger", korean: "호랑이띠", hanja: "寅" },
  { animal: "rabbit", korean: "토끼띠", hanja: "卯" },
  { animal: "dragon", korean: "용띠", hanja: "辰" },
  { animal: "snake", korean: "뱀띠", hanja: "巳" },
  { animal: "horse", korean: "말띠", hanja: "午" },
  { animal: "sheep", korean: "양띠", hanja: "未" },
  { animal: "monkey", korean: "원숭이띠", hanja: "申" },
  { animal: "rooster", korean: "닭띠", hanja: "酉" },
  { animal: "dog", korean: "개띠", hanja: "戌" },
  { animal: "pig", korean: "돼지띠", hanja: "亥" },
];

export function calculateZodiac(birthDate: string): ZodiacInfo {
  const year = new Date(birthDate).getFullYear();
  const index = (year - 4) % 12;
  return zodiacAnimals[index];
}

export interface ElementDistribution {
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
}

export interface TenGod {
  name: string;
  korean: string;
  description: string;
}

export interface FourPillar {
  stem: { name: string; element: ElementType };
  branch: { name: string; element: ElementType };
  korean: string;
}

export interface MajorLuck {
  age: string;
  element: ElementType;
  stem: string;
  branch: string;
  description: string;
}

export interface ClashHarmony {
  type: "clash" | "harmony" | "punishment";
  branches: string[];
  korean: string;
  description: string;
}

export interface SajuAnalysis {
  elements: ElementDistribution;
  mainElement: ElementType;
  weakness: ElementType;
  luckyColor: string;
  luckyDirection: string;
  fourPillars?: {
    year: FourPillar;
    month: FourPillar;
    day: FourPillar;
    hour?: FourPillar;
  };
  tenGods?: TenGod[];
  dayBranch?: { name: string; korean: string; element: ElementType };
  clashHarmony?: ClashHarmony[];
  majorLuck?: MajorLuck[];
}

// Simple hash function for deterministic pseudo-random generation
function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

const elementColors: Record<ElementType, string> = {
  Wood: "녹색/청색 (Green/Blue)",
  Fire: "빨강/분홍 (Red/Pink)",
  Earth: "노랑/갈색 (Yellow/Brown)",
  Metal: "흰색/은색 (White/Silver)",
  Water: "검정/남색 (Black/Navy)",
};

const elementDirections: Record<ElementType, string> = {
  Wood: "동쪽 (East)",
  Fire: "남쪽 (South)",
  Earth: "중앙 (Center)",
  Metal: "서쪽 (West)",
  Water: "북쪽 (North)",
};

// Heavenly Stems (천간) and their elements
const heavenlyStems: { name: string; element: ElementType }[] = [
  { name: "甲", element: "Wood" },   // 갑
  { name: "乙", element: "Wood" },   // 을
  { name: "丙", element: "Fire" },   // 병
  { name: "丁", element: "Fire" },   // 정
  { name: "戊", element: "Earth" },  // 무
  { name: "己", element: "Earth" },  // 기
  { name: "庚", element: "Metal" },  // 경
  { name: "辛", element: "Metal" },  // 신
  { name: "壬", element: "Water" },  // 임
  { name: "癸", element: "Water" },  // 계
];

// Earthly Branches (지지) with hidden stems (지장간)
// Each branch contains hidden stems that contribute to element distribution
const earthlyBranches: { name: string; element: ElementType; hiddenStems: { element: ElementType; weight: number }[] }[] = [
  { name: "子", element: "Water", hiddenStems: [{ element: "Water", weight: 10 }] },  // 자: 癸水
  { name: "丑", element: "Earth", hiddenStems: [{ element: "Earth", weight: 5 }, { element: "Water", weight: 3 }, { element: "Metal", weight: 2 }] },  // 축: 己土, 癸水, 辛金
  { name: "寅", element: "Wood", hiddenStems: [{ element: "Wood", weight: 5 }, { element: "Fire", weight: 3 }, { element: "Earth", weight: 2 }] },   // 인: 甲木, 丙火, 戊土
  { name: "卯", element: "Wood", hiddenStems: [{ element: "Wood", weight: 10 }] },   // 묘: 乙木
  { name: "辰", element: "Earth", hiddenStems: [{ element: "Earth", weight: 5 }, { element: "Wood", weight: 3 }, { element: "Water", weight: 2 }] },  // 진: 戊土, 乙木, 癸水
  { name: "巳", element: "Fire", hiddenStems: [{ element: "Fire", weight: 5 }, { element: "Earth", weight: 3 }, { element: "Metal", weight: 2 }] },   // 사: 丙火, 戊土, 庚金
  { name: "午", element: "Fire", hiddenStems: [{ element: "Fire", weight: 7 }, { element: "Earth", weight: 3 }] },   // 오: 丁火, 己土
  { name: "未", element: "Earth", hiddenStems: [{ element: "Earth", weight: 5 }, { element: "Fire", weight: 3 }, { element: "Wood", weight: 2 }] },  // 미: 己土, 丁火, 乙木
  { name: "申", element: "Metal", hiddenStems: [{ element: "Metal", weight: 5 }, { element: "Water", weight: 3 }, { element: "Earth", weight: 2 }] },  // 신: 庚金, 壬水, 戊土
  { name: "酉", element: "Metal", hiddenStems: [{ element: "Metal", weight: 10 }] },  // 유: 辛金
  { name: "戌", element: "Earth", hiddenStems: [{ element: "Earth", weight: 5 }, { element: "Metal", weight: 3 }, { element: "Fire", weight: 2 }] },  // 술: 戊土, 辛金, 丁火
  { name: "亥", element: "Water", hiddenStems: [{ element: "Water", weight: 7 }, { element: "Wood", weight: 3 }] },  // 해: 壬水, 甲木
];

// Korean names for earthly branches
const branchKorean: Record<string, string> = {
  "子": "자(子)", "丑": "축(丑)", "寅": "인(寅)", "卯": "묘(卯)",
  "辰": "진(辰)", "巳": "사(巳)", "午": "오(午)", "未": "미(未)",
  "申": "신(申)", "酉": "유(酉)", "戌": "술(戌)", "亥": "해(亥)"
};

// Korean names for heavenly stems
const stemKorean: Record<string, string> = {
  "甲": "갑(甲)", "乙": "을(乙)", "丙": "병(丙)", "丁": "정(丁)",
  "戊": "무(戊)", "己": "기(己)", "庚": "경(庚)", "辛": "신(辛)",
  "壬": "임(壬)", "癸": "계(癸)"
};

// Ten Gods (십성) calculation based on relationship between day stem and other stems
const tenGodsData: { name: string; korean: string; description: string }[] = [
  { name: "비견", korean: "比肩", description: "나와 같은 기운, 형제자매의 인연, 경쟁심과 자존심이 강함" },
  { name: "겁재", korean: "劫財", description: "나와 같은 기운의 음양 반대, 승부욕이 강하고 대인관계 활발" },
  { name: "식신", korean: "食神", description: "내가 생하는 기운, 여유롭고 낙천적, 예술적 재능" },
  { name: "상관", korean: "傷官", description: "내가 생하는 기운의 음양 반대, 표현력이 뛰어나고 비판적" },
  { name: "편재", korean: "偏財", description: "내가 극하는 기운, 재물운과 사업수완이 좋음" },
  { name: "정재", korean: "正財", description: "내가 극하는 기운의 음양 반대, 꾸준한 재물운, 성실함" },
  { name: "편관", korean: "偏官", description: "나를 극하는 기운, 리더십과 권위, 카리스마" },
  { name: "정관", korean: "正官", description: "나를 극하는 기운의 음양 반대, 명예와 직장운, 책임감" },
  { name: "편인", korean: "偏印", description: "나를 생하는 기운, 학문과 지혜, 독창적 사고" },
  { name: "정인", korean: "正印", description: "나를 생하는 기운의 음양 반대, 인자하고 학문적, 모성애" }
];

// Calculate Ten God based on day stem element and target stem element
function calculateTenGod(dayStemIdx: number, targetStemIdx: number): TenGod {
  const dayElement = heavenlyStems[dayStemIdx].element;
  const targetElement = heavenlyStems[targetStemIdx].element;
  const dayYinYang = dayStemIdx % 2; // 0 = 양, 1 = 음
  const targetYinYang = targetStemIdx % 2;
  const sameYinYang = dayYinYang === targetYinYang;

  const elementOrder: ElementType[] = ["Wood", "Fire", "Earth", "Metal", "Water"];
  const dayIdx = elementOrder.indexOf(dayElement);
  const targetIdx = elementOrder.indexOf(targetElement);
  const diff = (targetIdx - dayIdx + 5) % 5;

  let godIdx = 0;
  switch (diff) {
    case 0: godIdx = sameYinYang ? 0 : 1; break; // 비견/겁재
    case 1: godIdx = sameYinYang ? 2 : 3; break; // 식신/상관
    case 2: godIdx = sameYinYang ? 4 : 5; break; // 편재/정재
    case 3: godIdx = sameYinYang ? 6 : 7; break; // 편관/정관
    case 4: godIdx = sameYinYang ? 8 : 9; break; // 편인/정인
  }
  return tenGodsData[godIdx];
}

// Clash (충) relationships between earthly branches
const clashPairs: [number, number, string][] = [
  [0, 6, "자오충(子午沖)"], // 子-午
  [1, 7, "축미충(丑未沖)"], // 丑-未
  [2, 8, "인신충(寅申沖)"], // 寅-申
  [3, 9, "묘유충(卯酉沖)"], // 卯-酉
  [4, 10, "진술충(辰戌沖)"], // 辰-戌
  [5, 11, "사해충(巳亥沖)"], // 巳-亥
];

// Harmony (합) relationships - 삼합 (Three Harmony)
const harmonyTriples: [number, number, number, string, ElementType][] = [
  [8, 0, 4, "신자진 수국(申子辰 水局)", "Water"],   // 申-子-辰
  [2, 6, 10, "인오술 화국(寅午戌 火局)", "Fire"],   // 寅-午-戌
  [5, 9, 1, "사유축 금국(巳酉丑 金局)", "Metal"],   // 巳-酉-丑
  [11, 3, 7, "해묘미 목국(亥卯未 木局)", "Wood"],   // 亥-卯-未
];

// 육합 (Six Harmony)
const sixHarmonyPairs: [number, number, string, ElementType][] = [
  [0, 1, "자축합 토(子丑合 土)", "Earth"],
  [2, 11, "인해합 목(寅亥合 木)", "Wood"],
  [3, 10, "묘술합 화(卯戌合 火)", "Fire"],
  [4, 9, "진유합 금(辰酉合 金)", "Metal"],
  [5, 8, "사신합 수(巳申合 水)", "Water"],
  [6, 7, "오미합 화(午未合 火)", "Fire"],
];

// Calculate clash and harmony in chart
function calculateClashHarmony(branches: number[]): ClashHarmony[] {
  const results: ClashHarmony[] = [];

  // Check for clashes
  for (const [b1, b2, korean] of clashPairs) {
    if (branches.includes(b1) && branches.includes(b2)) {
      results.push({
        type: "clash",
        branches: [earthlyBranches[b1].name, earthlyBranches[b2].name],
        korean,
        description: "충(沖)은 변화와 갈등의 에너지로, 삶에 역동성을 가져옵니다"
      });
    }
  }

  // Check for six harmony
  for (const [b1, b2, korean] of sixHarmonyPairs) {
    if (branches.includes(b1) && branches.includes(b2)) {
      results.push({
        type: "harmony",
        branches: [earthlyBranches[b1].name, earthlyBranches[b2].name],
        korean,
        description: "육합(六合)은 조화와 협력의 에너지로, 좋은 인연을 만듭니다"
      });
    }
  }

  // Check for three harmony
  for (const [b1, b2, b3, korean] of harmonyTriples) {
    const count = [b1, b2, b3].filter(b => branches.includes(b)).length;
    if (count >= 2) {
      results.push({
        type: "harmony",
        branches: [b1, b2, b3].filter(b => branches.includes(b)).map(b => earthlyBranches[b].name),
        korean: count === 3 ? korean : korean.replace(")", " 반합)"),
        description: count === 3 ? "삼합(三合)은 강력한 조화의 에너지입니다" : "반합(半合)은 조화를 향한 잠재력입니다"
      });
    }
  }

  return results;
}

// Calculate Major Luck (대운)
function calculateMajorLuck(yearStemIdx: number, monthStemIdx: number, monthBranchIdx: number, gender: string): MajorLuck[] {
  const results: MajorLuck[] = [];
  const yearYinYang = yearStemIdx % 2; // 0 = 양, 1 = 음
  const isMale = gender?.toLowerCase() === "male";
  
  // 순행/역행 결정: 양남음녀는 순행, 음남양녀는 역행
  const forward = (yearYinYang === 0 && isMale) || (yearYinYang === 1 && !isMale);
  
  let currentStem = monthStemIdx;
  let currentBranch = monthBranchIdx;
  
  const luckDescriptions: Record<ElementType, string> = {
    Wood: "성장과 새로운 시작의 시기",
    Fire: "열정과 성취의 시기",
    Earth: "안정과 결실의 시기",
    Metal: "결단과 변화의 시기",
    Water: "지혜와 준비의 시기"
  };

  for (let i = 0; i < 8; i++) {
    if (forward) {
      currentStem = (currentStem + 1) % 10;
      currentBranch = (currentBranch + 1) % 12;
    } else {
      currentStem = (currentStem - 1 + 10) % 10;
      currentBranch = (currentBranch - 1 + 12) % 12;
    }
    
    const startAge = (i + 1) * 10;
    const endAge = startAge + 9;
    const element = heavenlyStems[currentStem].element;
    
    results.push({
      age: `${startAge}-${endAge}세`,
      element,
      stem: heavenlyStems[currentStem].name,
      branch: earthlyBranches[currentBranch].name,
      description: luckDescriptions[element]
    });
  }
  
  return results;
}

// Map birth time to earthly branch index
const birthTimeToIndex: Record<string, number> = {
  "rat": 0,      // 자시
  "ox": 1,       // 축시
  "tiger": 2,    // 인시
  "rabbit": 3,   // 묘시
  "dragon": 4,   // 진시
  "snake": 5,    // 사시
  "horse": 6,    // 오시
  "sheep": 7,    // 미시
  "monkey": 8,   // 신시
  "rooster": 9,  // 유시
  "dog": 10,     // 술시
  "pig": 11,     // 해시
  "unknown": -1,
};

// Calculate the year pillar stem index
function getYearStemIndex(year: number): number {
  return (year - 4) % 10;
}

// Calculate the year pillar branch index
function getYearBranchIndex(year: number): number {
  return (year - 4) % 12;
}

// Solar terms (절기) for month branch calculation
// Sorted in calendar order (1월~12월)
const solarTerms: { month: number; day: number; branchIndex: number }[] = [
  { month: 1, day: 6, branchIndex: 1 },   // 소한(小寒) - 丑月 시작
  { month: 2, day: 4, branchIndex: 2 },   // 입춘(立春) - 寅月 시작
  { month: 3, day: 6, branchIndex: 3 },   // 경칩(驚蟄) - 卯月 시작
  { month: 4, day: 5, branchIndex: 4 },   // 청명(清明) - 辰月 시작
  { month: 5, day: 6, branchIndex: 5 },   // 입하(立夏) - 巳月 시작
  { month: 6, day: 6, branchIndex: 6 },   // 망종(芒種) - 午月 시작
  { month: 7, day: 7, branchIndex: 7 },   // 소서(小暑) - 未月 시작
  { month: 8, day: 8, branchIndex: 8 },   // 입추(立秋) - 申月 시작
  { month: 9, day: 8, branchIndex: 9 },   // 백로(白露) - 酉月 시작
  { month: 10, day: 9, branchIndex: 10 }, // 한로(寒露) - 戌月 시작
  { month: 11, day: 8, branchIndex: 11 }, // 입동(立冬) - 亥月 시작
  { month: 12, day: 7, branchIndex: 0 },  // 대설(大雪) - 子月 시작
];

// Get month branch index based on solar terms (절기)
function getMonthBranchIndex(month: number, day: number): number {
  // Iterate backwards through the sorted terms to find which period the date falls into
  for (let i = solarTerms.length - 1; i >= 0; i--) {
    const term = solarTerms[i];
    if (month > term.month || (month === term.month && day >= term.day)) {
      return term.branchIndex;
    }
  }
  // Before 소한 (early January, 1월 1-5일) - still 子月 from previous month
  return 0;
}

// Calculate the month stem index based on year stem and month branch
function getMonthStemIndex(yearStemIndex: number, monthBranchIndex: number): number {
  // 년간에 따른 월간 조견표
  // 甲/己년: 丙寅월부터 시작 (index 2)
  // 乙/庚년: 戊寅월부터 시작 (index 4)
  // 丙/辛년: 庚寅월부터 시작 (index 6)
  // 丁/壬년: 壬寅월부터 시작 (index 8)
  // 戊/癸년: 甲寅월부터 시작 (index 0)
  const yearStemGroup = yearStemIndex % 5;
  const baseMonthStem = [2, 4, 6, 8, 0][yearStemGroup]; // 寅월의 천간
  
  // 월지가 寅(2)부터 시작, 寅월 기준으로 offset 계산
  const monthOffset = (monthBranchIndex - 2 + 12) % 12;
  return (baseMonthStem + monthOffset) % 10;
}

// Calculate the day stem index using verified baseline
// Reference: 1900-01-31 was 甲辰 (stem=0, branch=4) - verified against 만세력
const BASE_DATE = new Date(1900, 0, 31);
const BASE_STEM = 0;  // 甲
const BASE_BRANCH = 4; // 辰

function getDayStemIndex(year: number, month: number, day: number): number {
  const targetDate = new Date(year, month - 1, day);
  const diffDays = Math.floor((targetDate.getTime() - BASE_DATE.getTime()) / (1000 * 60 * 60 * 24));
  return ((diffDays + BASE_STEM) % 10 + 10) % 10;
}

// Calculate the day branch index
function getDayBranchIndex(year: number, month: number, day: number): number {
  const targetDate = new Date(year, month - 1, day);
  const diffDays = Math.floor((targetDate.getTime() - BASE_DATE.getTime()) / (1000 * 60 * 60 * 24));
  return ((diffDays + BASE_BRANCH) % 12 + 12) % 12;
}

// Calculate the hour stem index based on day stem
// 시간 천간 조견표 (일간별 자시 천간)
// 甲/己일: 甲子시 (0)
// 乙/庚일: 丙子시 (2)
// 丙/辛일: 戊子시 (4)
// 丁/壬일: 庚子시 (6)
// 戊/癸일: 壬子시 (8)
function getHourStemIndex(dayStemIndex: number, hourBranchIndex: number): number {
  const dayStemGroup = dayStemIndex % 5;
  const baseHourStem = [0, 2, 4, 6, 8][dayStemGroup]; // 子시의 천간
  return (baseHourStem + hourBranchIndex) % 10;
}

export function calculateSaju(
  name: string,
  birthDate: string,
  birthTime: string,
  calendarType: string,
  gender?: string
): SajuAnalysis {
  const date = new Date(birthDate);
  let year = date.getFullYear();
  let month = date.getMonth() + 1;
  let day = date.getDate();

  // Hour pillar
  const hourBranchIdx = birthTimeToIndex[birthTime] ?? -1;

  // Calculate Four Pillars
  const yearStemIdx = getYearStemIndex(year);
  const yearBranchIdx = getYearBranchIndex(year);
  
  // Month branch based on solar terms (절기)
  const monthBranchIdx = getMonthBranchIndex(month, day);
  const monthStemIdx = getMonthStemIndex(yearStemIdx, monthBranchIdx);
  
  // Day pillar - 일주는 해당 날짜 그대로 사용
  const dayStemIdx = getDayStemIndex(year, month, day);
  const dayBranchIdx = getDayBranchIndex(year, month, day);
  
  // Hour stem calculation - 야자시(夜子時) 처리
  // 자시(23:00-01:00)의 경우, 시간 천간은 다음 날 일간을 기준으로 계산
  let hourStemIdx = -1;
  if (hourBranchIdx >= 0) {
    if (birthTime === "rat") {
      // 야자시: 다음 날 일간을 기준으로 시간 천간 계산
      const nextDay = new Date(year, month - 1, day + 1);
      const nextDayStemIdx = getDayStemIndex(
        nextDay.getFullYear(),
        nextDay.getMonth() + 1,
        nextDay.getDate()
      );
      hourStemIdx = getHourStemIndex(nextDayStemIdx, hourBranchIdx);
    } else {
      hourStemIdx = getHourStemIndex(dayStemIdx, hourBranchIdx);
    }
  }

  // Count elements from all pillars using simple counting method
  // Each heavenly stem and earthly branch main element counts as 1
  const elementCounts: Record<ElementType, number> = {
    Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0
  };

  // Year pillar - heavenly stem + earthly branch main element
  elementCounts[heavenlyStems[yearStemIdx].element] += 1;
  elementCounts[earthlyBranches[yearBranchIdx].element] += 1;

  // Month pillar - heavenly stem + earthly branch main element
  elementCounts[heavenlyStems[monthStemIdx].element] += 1;
  elementCounts[earthlyBranches[monthBranchIdx].element] += 1;

  // Day pillar - heavenly stem + earthly branch main element
  elementCounts[heavenlyStems[dayStemIdx].element] += 1;
  elementCounts[earthlyBranches[dayBranchIdx].element] += 1;

  // Hour pillar (if known) - heavenly stem + earthly branch main element
  if (hourStemIdx >= 0 && hourBranchIdx >= 0) {
    elementCounts[heavenlyStems[hourStemIdx].element] += 1;
    elementCounts[earthlyBranches[hourBranchIdx].element] += 1;
  }

  // Total count is 8 if hour is known, 6 if unknown
  // Store raw counts directly (not normalized to 100)
  const elements: ElementDistribution = {
    wood: elementCounts.Wood,
    fire: elementCounts.Fire,
    earth: elementCounts.Earth,
    metal: elementCounts.Metal,
    water: elementCounts.Water,
  };

  const elementTypes: ElementType[] = ["Wood", "Fire", "Earth", "Metal", "Water"];
  const elementValues = [elements.wood, elements.fire, elements.earth, elements.metal, elements.water];
  
  // Main element is the day stem element (일간)
  const mainElement = heavenlyStems[dayStemIdx].element;
  
  // Find the weakest element as the needed element
  const minVal = Math.min(...elementValues);
  const weakIdx = elementValues.indexOf(minVal);
  const weakness = elementTypes[weakIdx];

  // Build Four Pillars structure
  const fourPillars = {
    year: {
      stem: { name: heavenlyStems[yearStemIdx].name, element: heavenlyStems[yearStemIdx].element },
      branch: { name: earthlyBranches[yearBranchIdx].name, element: earthlyBranches[yearBranchIdx].element },
      korean: `${stemKorean[heavenlyStems[yearStemIdx].name]} ${branchKorean[earthlyBranches[yearBranchIdx].name]}`
    },
    month: {
      stem: { name: heavenlyStems[monthStemIdx].name, element: heavenlyStems[monthStemIdx].element },
      branch: { name: earthlyBranches[monthBranchIdx].name, element: earthlyBranches[monthBranchIdx].element },
      korean: `${stemKorean[heavenlyStems[monthStemIdx].name]} ${branchKorean[earthlyBranches[monthBranchIdx].name]}`
    },
    day: {
      stem: { name: heavenlyStems[dayStemIdx].name, element: heavenlyStems[dayStemIdx].element },
      branch: { name: earthlyBranches[dayBranchIdx].name, element: earthlyBranches[dayBranchIdx].element },
      korean: `${stemKorean[heavenlyStems[dayStemIdx].name]} ${branchKorean[earthlyBranches[dayBranchIdx].name]}`
    },
    ...(hourStemIdx >= 0 && hourBranchIdx >= 0 ? {
      hour: {
        stem: { name: heavenlyStems[hourStemIdx].name, element: heavenlyStems[hourStemIdx].element },
        branch: { name: earthlyBranches[hourBranchIdx].name, element: earthlyBranches[hourBranchIdx].element },
        korean: `${stemKorean[heavenlyStems[hourStemIdx].name]} ${branchKorean[earthlyBranches[hourBranchIdx].name]}`
      }
    } : {})
  };

  // Calculate Ten Gods for each pillar
  const tenGods: TenGod[] = [
    calculateTenGod(dayStemIdx, yearStemIdx),
    calculateTenGod(dayStemIdx, monthStemIdx),
    calculateTenGod(dayStemIdx, dayStemIdx),
  ];
  if (hourStemIdx >= 0) {
    tenGods.push(calculateTenGod(dayStemIdx, hourStemIdx));
  }

  // Day Branch info
  const dayBranch = {
    name: earthlyBranches[dayBranchIdx].name,
    korean: branchKorean[earthlyBranches[dayBranchIdx].name],
    element: earthlyBranches[dayBranchIdx].element
  };

  // Calculate Clash and Harmony
  const branches = [yearBranchIdx, monthBranchIdx, dayBranchIdx];
  if (hourBranchIdx >= 0) branches.push(hourBranchIdx);
  const clashHarmony = calculateClashHarmony(branches);

  // Calculate Major Luck (대운)
  const majorLuck = gender ? calculateMajorLuck(yearStemIdx, monthStemIdx, monthBranchIdx, gender) : [];

  return {
    elements,
    mainElement,
    weakness,
    luckyColor: elementColors[weakness],
    luckyDirection: elementDirections[weakness],
    fourPillars,
    tenGods,
    dayBranch,
    clashHarmony,
    majorLuck
  };
}

// 일지 육합 (Day Branch Six Harmonies) - 결혼/연애에서 가장 중요
const dayBranchHarmonies: Record<string, string> = {
  "子": "丑", "丑": "子", // 자축합 (토)
  "寅": "亥", "亥": "寅", // 인해합 (목)
  "卯": "戌", "戌": "卯", // 묘술합 (화)
  "辰": "酉", "酉": "辰", // 진유합 (금)
  "巳": "申", "申": "巳", // 사신합 (수)
  "午": "未", "未": "午", // 오미합 (토/화)
};

// 일지 충 (Day Branch Clash) - 연애에서 주의
const dayBranchClashes: Record<string, string> = {
  "子": "午", "午": "子",
  "丑": "未", "未": "丑",
  "寅": "申", "申": "寅",
  "卯": "酉", "酉": "卯",
  "辰": "戌", "戌": "辰",
  "巳": "亥", "亥": "巳",
};

// 십성 기반 연애 궁합 (Ten Gods Romance Compatibility)
// 정관/정재: 정통적인 배우자 인연
// 편관/편재: 강렬한 끌림, 도전적 관계
function getTenGodRomanceScore(mainElement1: ElementType, mainElement2: ElementType): number {
  const elementOrder: ElementType[] = ["Wood", "Fire", "Earth", "Metal", "Water"];
  const idx1 = elementOrder.indexOf(mainElement1);
  const idx2 = elementOrder.indexOf(mainElement2);
  
  if (idx1 === -1 || idx2 === -1) return 0;
  
  const diff = (idx2 - idx1 + 5) % 5;
  
  // diff 2: 재성 (내가 극함) - 남자에게 여자 인연
  // diff 3: 관성 (나를 극함) - 여자에게 남자 인연
  // 전통 사주에서 재성/관성이 배우자 인연
  if (diff === 2 || diff === 3) return 15;
  
  // diff 4: 인성 (나를 생함) - 서포트하는 관계
  if (diff === 4) return 10;
  
  // diff 1: 식상 (내가 생함) - 표현/감정 공유
  if (diff === 1) return 8;
  
  // diff 0: 비겁 (같은 원소) - 친구 같은 연인
  if (diff === 0) return 5;
  
  return 0;
}

// Calculate compatibility score between two profiles based on Five Elements, Ten Gods, and Day Branch
// 점수 체계: 기본 40점, 최대 100점 (100%는 일지합 + 오행 완벽 보완 시에만)
export function calculateCompatibility(
  profile1: SajuAnalysis,
  profile2: SajuAnalysis,
  relationType: "Romance" | "Business" | "Friendship"
): number {
  let score = 40; // Base score (낮춤)

  // === 오행 (Five Elements) Analysis ===
  
  // If partner's main element matches your weakness (balancing effect)
  if (profile1.weakness === profile2.mainElement) {
    score += 15;
  }
  
  // If your main element matches partner's weakness - mutual benefit
  if (profile1.mainElement === profile2.weakness) {
    score += 12;
  }

  // Element interaction bonuses (상생)
  const generativeCycles: Record<ElementType, ElementType> = {
    Wood: "Fire",
    Fire: "Earth",
    Earth: "Metal",
    Metal: "Water",
    Water: "Wood",
  };

  // Generative cycle bonus (한 방향만)
  if (generativeCycles[profile1.mainElement] === profile2.mainElement ||
      generativeCycles[profile2.mainElement] === profile1.mainElement) {
    score += 8;
  }

  // === Romance-specific: 십성 + 일지 충합 분석 ===
  if (relationType === "Romance") {
    // 십성 기반 연애 점수
    const tenGodScore = getTenGodRomanceScore(profile1.mainElement, profile2.mainElement);
    score += Math.min(tenGodScore, 10); // 최대 10점
    
    // 일지 (Day Branch) 충합 분석
    if (profile1.dayBranch && profile2.dayBranch) {
      const dayBranch1 = profile1.dayBranch.name;
      const dayBranch2 = profile2.dayBranch.name;
      
      // 일지 육합 - 결혼 인연의 핵심! (최대 보너스)
      if (dayBranchHarmonies[dayBranch1] === dayBranch2) {
        score += 15; // 일지합은 최고의 배우자 인연
      }
      
      // 일지 충 - 강한 끌림이지만 갈등도 있음
      if (dayBranchClashes[dayBranch1] === dayBranch2) {
        score += 3; // 충은 끌림은 있지만 갈등 가능성
      }
    }
    
    // 오행 차이 - 연애에서는 적당한 차이가 좋음
    const difference = calculateElementDifference(profile1.elements, profile2.elements);
    score += Math.round(difference * 5);
  }

  // === Friendship: 비겁/식상 조화 ===
  if (relationType === "Friendship") {
    const similarity = calculateElementSimilarity(profile1.elements, profile2.elements);
    score += Math.round(similarity * 10);
    
    // 같은 원소끼리 (비겁) - 친구에게 좋음
    if (profile1.mainElement === profile2.mainElement) {
      score += 8;
    }
    // 내가 생하는 관계 (식상) - 편하게 도와주는 관계
    else if (generativeCycles[profile1.mainElement] === profile2.mainElement ||
             generativeCycles[profile2.mainElement] === profile1.mainElement) {
      score += 6;
    }
  }

  // === Business: 재성/관성 + 안정 ===
  if (relationType === "Business") {
    const similarity = calculateElementSimilarity(profile1.elements, profile2.elements);
    score += Math.round(similarity * 8);
    
    // 토/금/수 조합 - 비즈니스에 안정적
    const stableElements: ElementType[] = ["Earth", "Metal", "Water"];
    if (stableElements.includes(profile1.mainElement) && stableElements.includes(profile2.mainElement)) {
      score += 8;
    }
    
    // 재성/관성 관계 - 비즈니스에서 생산적
    const elementOrder: ElementType[] = ["Wood", "Fire", "Earth", "Metal", "Water"];
    const idx1 = elementOrder.indexOf(profile1.mainElement);
    const idx2 = elementOrder.indexOf(profile2.mainElement);
    const diff = (idx2 - idx1 + 5) % 5;
    if (diff === 2 || diff === 3) {
      score += 6; // 재성/관성 관계
    }
  }

  // Ensure score is between 0-100
  return Math.min(100, Math.max(0, Math.round(score)));
}

const elementKorean: Record<ElementType, string> = {
  Wood: "목(木)",
  Fire: "화(火)",
  Earth: "토(土)",
  Metal: "금(金)",
  Water: "수(水)"
};

const generativeCycleDescriptions: Record<ElementType, { generates: ElementType; description: string }> = {
  Wood: { generates: "Fire", description: "목(木)이 화(火)를 생하여 열정을 불러일으킵니다" },
  Fire: { generates: "Earth", description: "화(火)가 토(土)를 생하여 안정감을 줍니다" },
  Earth: { generates: "Metal", description: "토(土)가 금(金)을 생하여 결단력을 키워줍니다" },
  Metal: { generates: "Water", description: "금(金)이 수(水)를 생하여 지혜를 더해줍니다" },
  Water: { generates: "Wood", description: "수(水)가 목(木)을 생하여 성장을 도와줍니다" }
};

// 일지 한글 매핑
const dayBranchKorean: Record<string, string> = {
  "子": "자(子)", "丑": "축(丑)", "寅": "인(寅)", "卯": "묘(卯)",
  "辰": "진(辰)", "巳": "사(巳)", "午": "오(午)", "未": "미(未)",
  "申": "신(申)", "酉": "유(酉)", "戌": "술(戌)", "亥": "해(亥)"
};

// 십성 한글 설명
const tenGodRelationDescriptions: Record<number, { name: string; romanceDesc: string; friendDesc: string; businessDesc: string }> = {
  0: { name: "비겁", romanceDesc: "친구 같은 편안한 연인 관계", friendDesc: "서로를 잘 이해하는 동료", businessDesc: "같은 목표를 향해 달리는 파트너" },
  1: { name: "식상", romanceDesc: "감정을 편하게 표현할 수 있는 관계", friendDesc: "창의적인 아이디어를 나누는 사이", businessDesc: "혁신적인 협업이 가능한 관계" },
  2: { name: "재성", romanceDesc: "남성에게 인연의 여성, 끌림이 강한 관계", friendDesc: "실질적인 도움을 주고받는 관계", businessDesc: "재물운을 함께 만들어가는 파트너" },
  3: { name: "관성", romanceDesc: "여성에게 인연의 남성, 이끌림을 느끼는 관계", friendDesc: "서로 성장을 자극하는 관계", businessDesc: "리더십과 책임감을 나누는 파트너" },
  4: { name: "인성", romanceDesc: "서로를 따뜻하게 보살피는 관계", friendDesc: "지혜와 조언을 나누는 관계", businessDesc: "멘토와 멘티 같은 협력 관계" },
};

export function getCompatibilityReasons(
  myName: string,
  partnerName: string,
  myAnalysis: SajuAnalysis,
  partnerAnalysis: SajuAnalysis,
  relationType: "Romance" | "Business" | "Friendship"
): string[] {
  const reasons: string[] = [];
  
  const generativeCycles: Record<ElementType, ElementType> = {
    Wood: "Fire",
    Fire: "Earth", 
    Earth: "Metal",
    Metal: "Water",
    Water: "Wood"
  };
  
  // 십성 관계 계산
  const elementOrder: ElementType[] = ["Wood", "Fire", "Earth", "Metal", "Water"];
  const myIdx = elementOrder.indexOf(myAnalysis.mainElement);
  const partnerIdx = elementOrder.indexOf(partnerAnalysis.mainElement);
  const tenGodDiff = (partnerIdx - myIdx + 5) % 5;
  const tenGodInfo = tenGodRelationDescriptions[tenGodDiff];

  // === 연애/결혼 궁합 ===
  if (relationType === "Romance") {
    // 일지 충합 분석 (가장 중요!)
    if (myAnalysis.dayBranch && partnerAnalysis.dayBranch) {
      const myDayBranch = myAnalysis.dayBranch.name;
      const partnerDayBranch = partnerAnalysis.dayBranch.name;
      
      // 일지 육합 - 최고의 결혼 인연
      if (dayBranchHarmonies[myDayBranch] === partnerDayBranch) {
        reasons.push(`💍 일지합(日支合)! ${myName}님의 ${dayBranchKorean[myDayBranch]}과 ${partnerName}님의 ${dayBranchKorean[partnerDayBranch]}이 합을 이룹니다. 전통 사주에서 최고의 결혼 인연으로 봅니다!`);
      }
      
      // 일지 충 - 강한 끌림이지만 갈등 가능성
      if (dayBranchClashes[myDayBranch] === partnerDayBranch) {
        reasons.push(`⚡ 일지충(日支沖)! ${dayBranchKorean[myDayBranch]}과 ${dayBranchKorean[partnerDayBranch]}이 충을 이룹니다. 강한 끌림이 있지만 갈등도 있을 수 있어요. 서로 이해하려는 노력이 필요합니다.`);
      }
    }
    
    // 십성 기반 연애 분석
    if (tenGodInfo) {
      reasons.push(`💕 십성 분석: ${tenGodInfo.name} 관계 - ${tenGodInfo.romanceDesc}`);
    }
  }
  
  // === 친구 궁합 ===
  if (relationType === "Friendship") {
    if (tenGodInfo) {
      reasons.push(`🤝 십성 분석: ${tenGodInfo.name} 관계 - ${tenGodInfo.friendDesc}`);
    }
    
    if (myAnalysis.mainElement === partnerAnalysis.mainElement) {
      reasons.push(`같은 ${elementKorean[myAnalysis.mainElement]} 기운을 가져 서로를 잘 이해하고 공감할 수 있어요!`);
    }
  }
  
  // === 비즈니스 궁합 ===
  if (relationType === "Business") {
    if (tenGodInfo) {
      reasons.push(`💼 십성 분석: ${tenGodInfo.name} 관계 - ${tenGodInfo.businessDesc}`);
    }
    
    const stableElements = ["Earth", "Metal", "Water"];
    if (stableElements.includes(myAnalysis.mainElement) && stableElements.includes(partnerAnalysis.mainElement)) {
      reasons.push(`토/금/수의 안정적인 오행 조합으로 비즈니스에서 신뢰할 수 있는 파트너입니다.`);
    }
  }

  // 오행 보완 관계
  if (myAnalysis.weakness === partnerAnalysis.mainElement) {
    reasons.push(`${partnerName}님의 ${elementKorean[partnerAnalysis.mainElement]} 기운이 ${myName}님에게 부족한 기운을 보완해줍니다.`);
  }
  
  if (partnerAnalysis.weakness === myAnalysis.mainElement) {
    reasons.push(`${myName}님의 ${elementKorean[myAnalysis.mainElement]} 기운이 ${partnerName}님에게 부족한 기운을 채워줍니다.`);
  }

  // 상생 관계
  if (generativeCycles[myAnalysis.mainElement] === partnerAnalysis.mainElement) {
    const desc = generativeCycleDescriptions[myAnalysis.mainElement];
    reasons.push(`${desc.description} - 상생의 좋은 에너지가 흐릅니다.`);
  }

  if (reasons.length === 0) {
    reasons.push(`두 분의 사주 조합이 자연스럽게 어우러져 좋은 궁합을 보여요!`);
  }

  return reasons;
}

function calculateElementSimilarity(e1: ElementDistribution, e2: ElementDistribution): number {
  const diff = Math.abs(e1.wood - e2.wood) +
               Math.abs(e1.fire - e2.fire) +
               Math.abs(e1.earth - e2.earth) +
               Math.abs(e1.metal - e2.metal) +
               Math.abs(e1.water - e2.water);
  
  // Lower difference = higher similarity (0-1 scale)
  // Max possible diff is 16 (all 8 elements in one vs other)
  return Math.max(0, 1 - (diff / 16));
}

function calculateElementDifference(e1: ElementDistribution, e2: ElementDistribution): number {
  const diff = Math.abs(e1.wood - e2.wood) +
               Math.abs(e1.fire - e2.fire) +
               Math.abs(e1.earth - e2.earth) +
               Math.abs(e1.metal - e2.metal) +
               Math.abs(e1.water - e2.water);
  
  // Higher difference = better for romance (0-1 scale)
  // Max possible diff is 16 (all 8 elements in one vs other)
  return Math.min(1, diff / 16);
}

// Element personality interpretations based on main element
const elementPersonalities: Record<ElementType, {
  title: string;
  personality: string;
  strengths: string;
  challenges: string;
  advice: string;
}> = {
  Wood: {
    title: "목(木) - 성장과 창조의 기운",
    personality: "나무의 기운을 타고난 당신은 창의적이고 진취적인 성격을 가지고 있습니다. 새로운 것을 시작하는 것을 좋아하며, 성장과 발전을 추구합니다. 봄처럼 희망차고 긍정적인 에너지를 지니고 있어 주변 사람들에게 활력을 줍니다.",
    strengths: "창의력, 리더십, 적응력, 인내심, 성장 마인드",
    challenges: "때로는 고집이 세고, 타협을 어려워할 수 있습니다. 너무 빠른 확장을 추구하다 지칠 수 있습니다.",
    advice: "물(水)의 기운을 보충하여 유연성을 기르고, 금(金)의 절제력을 배우면 더욱 균형잡힌 삶을 살 수 있습니다."
  },
  Fire: {
    title: "화(火) - 열정과 빛의 기운",
    personality: "불의 기운을 타고난 당신은 열정적이고 카리스마 넘치는 성격입니다. 사람들의 관심을 받는 것을 좋아하며, 뛰어난 표현력으로 주변을 밝게 만듭니다. 따뜻한 마음을 가져 사람들에게 사랑받습니다.",
    strengths: "열정, 카리스마, 표현력, 따뜻함, 용기",
    challenges: "감정 기복이 있을 수 있고, 성급한 결정을 내리기도 합니다. 인내심이 부족할 때가 있습니다.",
    advice: "수(水)의 기운으로 차분함을 기르고, 토(土)의 안정감을 배우면 지속적인 성공을 이룰 수 있습니다."
  },
  Earth: {
    title: "토(土) - 안정과 신뢰의 기운",
    personality: "흙의 기운을 타고난 당신은 안정적이고 신뢰할 수 있는 성격입니다. 중심을 잡아주는 역할을 하며, 사람들 사이에서 조화를 이끌어냅니다. 성실하고 책임감이 강해 많은 이들이 의지합니다.",
    strengths: "안정성, 신뢰성, 포용력, 성실함, 중재 능력",
    challenges: "변화를 두려워할 수 있고, 고집이 셀 때가 있습니다. 너무 신중해서 기회를 놓칠 수 있습니다.",
    advice: "목(木)의 성장 에너지를 받아들이고, 화(火)의 열정을 배우면 더 큰 발전을 이룰 수 있습니다."
  },
  Metal: {
    title: "금(金) - 결단과 정의의 기운",
    personality: "금의 기운을 타고난 당신은 명확하고 결단력 있는 성격입니다. 정의감이 강하고 원칙을 중시합니다. 날카로운 판단력으로 복잡한 상황에서도 올바른 결정을 내립니다.",
    strengths: "결단력, 정의감, 논리력, 원칙주의, 집중력",
    challenges: "완벽주의 성향으로 자신과 타인에게 엄격할 수 있습니다. 융통성이 부족할 때가 있습니다.",
    advice: "화(火)의 따뜻함을 받아들이고, 수(水)의 유연함을 배우면 인간관계가 더욱 풍요로워집니다."
  },
  Water: {
    title: "수(水) - 지혜와 유연의 기운",
    personality: "물의 기운을 타고난 당신은 지혜롭고 유연한 성격입니다. 깊은 통찰력으로 상황을 파악하며, 어떤 환경에도 적응합니다. 감수성이 풍부하고 직관력이 뛰어납니다.",
    strengths: "지혜, 유연성, 직관력, 적응력, 깊은 사고",
    challenges: "우유부단할 때가 있고, 감정에 휩쓸리기 쉽습니다. 너무 많은 생각으로 행동이 늦어질 수 있습니다.",
    advice: "토(土)의 안정감을 기르고, 목(木)의 추진력을 배우면 생각을 현실로 만들 수 있습니다."
  }
};

// Get personality interpretation based on main element
export function getPersonalityInterpretation(mainElement: ElementType): {
  title: string;
  personality: string;
  strengths: string;
  challenges: string;
  advice: string;
} {
  return elementPersonalities[mainElement];
}

// Daily fortune messages categorized by element and fortune type
const dailyFortuneMessages: Record<ElementType, {
  love: string[];
  career: string[];
  health: string[];
  wealth: string[];
}> = {
  Wood: {
    love: [
      "새로운 만남이 싹트는 시기입니다. 적극적으로 다가가보세요.",
      "관계에서 성장의 기회가 찾아옵니다. 솔직한 대화를 나눠보세요.",
      "봄바람처럼 설레는 감정이 찾아올 수 있습니다."
    ],
    career: [
      "새로운 프로젝트를 시작하기 좋은 날입니다.",
      "창의적인 아이디어가 빛을 발할 시기입니다.",
      "성장의 기회가 찾아옵니다. 적극적으로 도전하세요."
    ],
    health: [
      "야외 활동이 에너지 충전에 도움됩니다.",
      "스트레칭으로 몸의 유연성을 기르세요.",
      "녹색 채소를 섭취하면 기운이 살아납니다."
    ],
    wealth: [
      "투자보다는 저축에 집중하는 것이 좋습니다.",
      "새로운 수입원이 생길 기회를 주시하세요.",
      "장기적인 재무 계획을 세우기 좋은 시기입니다."
    ]
  },
  Fire: {
    love: [
      "뜨거운 감정이 솟아오르는 날입니다. 진심을 표현해보세요.",
      "연인과 특별한 추억을 만들기 좋은 시기입니다.",
      "열정적인 만남이 예상됩니다. 마음을 열어보세요."
    ],
    career: [
      "리더십을 발휘할 기회가 찾아옵니다.",
      "발표나 프레젠테이션에서 좋은 성과가 기대됩니다.",
      "열정을 쏟은 일에서 인정받을 수 있습니다."
    ],
    health: [
      "과도한 활동은 피하고 휴식을 취하세요.",
      "명상으로 마음의 열기를 식혀보세요.",
      "충분한 수분 섭취가 중요한 날입니다."
    ],
    wealth: [
      "즉흥적인 소비를 자제하세요.",
      "열정 프로젝트가 수익으로 이어질 수 있습니다.",
      "신중한 재정 결정이 필요한 시기입니다."
    ]
  },
  Earth: {
    love: [
      "안정적이고 편안한 관계가 유지됩니다.",
      "신뢰를 바탕으로 한 깊은 대화가 필요합니다.",
      "소소한 일상에서 행복을 발견하는 날입니다."
    ],
    career: [
      "꾸준한 노력이 결실을 맺는 시기입니다.",
      "팀원들과의 협력이 좋은 성과를 가져옵니다.",
      "책임감 있는 업무 처리가 인정받습니다."
    ],
    health: [
      "규칙적인 생활 리듬을 유지하세요.",
      "소화기 건강에 신경 쓰는 것이 좋습니다.",
      "안정적인 수면이 건강의 기반이 됩니다."
    ],
    wealth: [
      "안정적인 투자가 좋은 결과를 가져옵니다.",
      "저축을 늘리기 좋은 시기입니다.",
      "부동산 관련 소식이 있을 수 있습니다."
    ]
  },
  Metal: {
    love: [
      "명확한 의사소통이 관계를 더욱 단단하게 만듭니다.",
      "원칙을 지키되 유연함도 필요한 시기입니다.",
      "진실된 감정 표현이 상대방의 마음을 움직입니다."
    ],
    career: [
      "정확한 판단력으로 좋은 결정을 내릴 수 있습니다.",
      "세밀한 작업에서 뛰어난 성과가 기대됩니다.",
      "논리적인 접근이 문제 해결의 열쇠입니다."
    ],
    health: [
      "호흡기 건강에 주의를 기울이세요.",
      "맑은 공기 속 산책이 도움이 됩니다.",
      "규칙적인 운동으로 체력을 관리하세요."
    ],
    wealth: [
      "신중한 재정 계획이 빛을 발합니다.",
      "불필요한 지출을 정리하기 좋은 시기입니다.",
      "귀금속 관련 투자를 고려해볼 수 있습니다."
    ]
  },
  Water: {
    love: [
      "감정의 흐름에 따라 자연스럽게 다가가보세요.",
      "직관을 믿으면 좋은 만남이 있을 수 있습니다.",
      "깊은 대화로 서로를 더 이해하는 날입니다."
    ],
    career: [
      "유연한 대처로 어려움을 극복할 수 있습니다.",
      "창의적인 해결책이 떠오르는 시기입니다.",
      "네트워킹에 좋은 기운이 흐릅니다."
    ],
    health: [
      "충분한 수분 섭취로 몸의 균형을 맞추세요.",
      "수영이나 온천이 건강에 도움됩니다.",
      "명상으로 마음의 평화를 찾아보세요."
    ],
    wealth: [
      "흐름을 읽는 투자가 좋은 결과를 가져옵니다.",
      "여러 수입원을 다양화하는 것이 좋습니다.",
      "유동 자산 관리에 신경 쓰세요."
    ]
  }
};

// Generate daily fortune based on main element and date
export function getDailyFortune(mainElement: ElementType, birthDate: string): {
  overall: string;
  love: string;
  career: string;
  health: string;
  wealth: string;
  luckyNumber: number;
  luckyTime: string;
} {
  const today = new Date();
  const dateString = today.toISOString().split('T')[0];
  
  // Create a seed from birthDate and today's date for consistent but daily-changing fortune
  const seed = simpleHash(birthDate + dateString + mainElement);
  
  const fortunes = dailyFortuneMessages[mainElement];
  
  const love = fortunes.love[seed % fortunes.love.length];
  const career = fortunes.career[(seed >> 2) % fortunes.career.length];
  const health = fortunes.health[(seed >> 4) % fortunes.health.length];
  const wealth = fortunes.wealth[(seed >> 6) % fortunes.wealth.length];
  
  // Calculate lucky number (1-9)
  const luckyNumber = (seed % 9) + 1;
  
  // Calculate lucky time
  const luckyHour = (seed % 12) + 6; // 6AM to 5PM
  const luckyTime = `${luckyHour}:00 ~ ${luckyHour + 2}:00`;
  
  // Generate overall fortune summary
  const overallMessages = [
    "오늘은 전반적으로 긍정적인 기운이 흐르는 날입니다.",
    "새로운 기회가 찾아올 수 있으니 주의 깊게 살펴보세요.",
    "차분하게 하루를 보내면 좋은 결과가 있을 것입니다.",
    "주변 사람들과의 관계가 행운을 가져다 줄 수 있습니다.",
    "내면의 목소리에 귀 기울이면 좋은 선택을 할 수 있습니다."
  ];
  const overall = overallMessages[(seed >> 8) % overallMessages.length];
  
  return {
    overall,
    love,
    career,
    health,
    wealth,
    luckyNumber,
    luckyTime
  };
}

// Generate Lotto 645 recommendation based on saju and today's date
// Includes at least one number containing the lucky number digit (e.g., lucky 3 -> 3, 13, 23, 33, 43)
export function getLottoNumbers(mainElement: ElementType, birthDate: string, name: string, luckyNumber: number): number[] {
  const today = new Date();
  const dateString = today.toISOString().split('T')[0];
  
  // Create a seed from name, birthDate and today's date for consistent but daily-changing numbers per user
  const seed = simpleHash(name + birthDate + dateString + mainElement + "lotto645");
  
  const numbers: Set<number> = new Set();
  
  // Find all valid lotto numbers (1-45) that contain the lucky number digit
  const luckyDigit = luckyNumber.toString();
  const numbersWithLuckyDigit = [];
  for (let i = 1; i <= 45; i++) {
    if (i.toString().includes(luckyDigit)) {
      numbersWithLuckyDigit.push(i);
    }
  }
  
  // Pick one number containing the lucky digit based on the seed
  if (numbersWithLuckyDigit.length > 0) {
    const luckyIndex = seed % numbersWithLuckyDigit.length;
    numbers.add(numbersWithLuckyDigit[luckyIndex]);
  }
  
  // Generate remaining numbers using the seed
  let currentSeed = seed;
  while (numbers.size < 6) {
    currentSeed = (currentSeed * 1103515245 + 12345) & 0x7fffffff;
    const num = (currentSeed % 45) + 1;
    numbers.add(num);
  }
  
  // Convert to sorted array
  return Array.from(numbers).sort((a, b) => a - b);
}

// Life fortune interpretations based on main element and element distribution
const lifeFortuneMessages: Record<ElementType, {
  career: string;
  wealth: string;
  health: string;
  relationships: string;
  advice: string;
}> = {
  Wood: {
    career: "창의적인 분야나 새로운 사업을 시작하는 분야에서 두각을 나타낼 수 있습니다. 교육, 예술, 창업, 환경 관련 분야가 적합합니다. 초년에는 고생이 있을 수 있으나 중년 이후 크게 성장하는 운입니다.",
    wealth: "한 번에 큰 재물보다는 꾸준히 성장하는 재운을 가지고 있습니다. 부동산이나 장기 투자가 유리하며, 새로운 사업에서 성공할 가능성이 높습니다. 35세 이후 재물운이 상승합니다.",
    health: "간과 담낭 건강에 주의가 필요합니다. 스트레스 관리가 중요하며, 규칙적인 운동과 녹색 채소 섭취가 도움됩니다. 봄철에 기운이 가장 왕성해집니다.",
    relationships: "처음에는 조심스럽지만 한번 마음을 열면 깊은 관계를 형성합니다. 사람을 키우고 성장시키는 능력이 있어 좋은 멘토가 될 수 있습니다.",
    advice: "인내심을 가지고 꾸준히 성장하는 것이 인생의 열쇠입니다. 급하게 결과를 바라지 말고, 나무가 자라듯 천천히 뿌리를 내리세요."
  },
  Fire: {
    career: "사람들 앞에 서는 일, 영업, 마케팅, 연예, 강연 등 표현력을 살리는 분야에서 성공합니다. 열정을 쏟을 수 있는 일이라면 어떤 분야에서든 빛을 발합니다. 젊은 나이에 두각을 나타내는 경우가 많습니다.",
    wealth: "젊은 시절 재물운이 활발하며, 명예와 함께 재물이 따라옵니다. 주식이나 단기 투자보다는 사업 투자가 유리합니다. 돈을 벌기도 하지만 쓰기도 잘하니 관리가 필요합니다.",
    health: "심장과 혈액순환에 주의가 필요합니다. 과로하기 쉬우니 충분한 휴식이 필수입니다. 여름에 기운이 왕성하나 열을 식히는 음식이 도움됩니다.",
    relationships: "사교성이 뛰어나 많은 사람들과 교류하지만, 진정한 깊은 관계는 소수와 유지합니다. 따뜻한 마음으로 주변을 밝히는 역할을 합니다.",
    advice: "열정을 지속 가능하게 관리하는 것이 중요합니다. 불꽃처럼 타오르다 꺼지지 않도록, 차분함과 인내심을 기르세요."
  },
  Earth: {
    career: "안정적인 대기업, 공무원, 부동산, 건설, 농업 등 토대를 다지는 분야에서 성공합니다. 중년 이후 진가가 발휘되며, 조직에서 중요한 역할을 맡게 됩니다. 신뢰를 바탕으로 오래가는 커리어를 쌓습니다.",
    wealth: "안정적인 재물운을 가지고 있습니다. 큰 부자보다는 꾸준히 축적하는 타입입니다. 부동산 투자가 특히 유리하며, 40대 이후 재물이 크게 불어납니다.",
    health: "소화기관과 비장 건강에 주의가 필요합니다. 규칙적인 식사와 안정적인 생활 리듬이 중요합니다. 환절기에 건강 관리에 신경 쓰세요.",
    relationships: "믿음직하고 안정적인 관계를 형성합니다. 가정을 중시하며, 오래된 친구들과의 관계를 소중히 여깁니다. 중재자 역할을 잘 수행합니다.",
    advice: "변화를 두려워하지 마세요. 안정을 추구하되, 때로는 새로운 도전이 더 큰 안정을 가져옵니다."
  },
  Metal: {
    career: "금융, 법률, 의료, IT, 정밀공학 등 전문성이 요구되는 분야에서 성공합니다. 원칙과 정의를 중시하며, 조직에서 중요한 결정권자가 되는 경우가 많습니다. 전문 분야에서 권위자가 됩니다.",
    wealth: "계획적이고 체계적인 재테크로 재물을 모읍니다. 금융 투자에 재능이 있으며, 귀금속이나 고급 자산에 인연이 있습니다. 중년 이후 안정적인 재물을 축적합니다.",
    health: "폐와 호흡기 건강에 주의가 필요합니다. 맑은 공기와 규칙적인 호흡 운동이 도움됩니다. 가을에 기운이 왕성해집니다.",
    relationships: "원칙을 중시해 까다로워 보일 수 있으나, 진심으로 대하는 사람에게는 든든한 버팀목이 됩니다. 신뢰를 쌓는 데 시간이 걸리지만 한번 맺은 관계는 오래갑니다.",
    advice: "유연함을 배우세요. 원칙도 중요하지만, 때로는 상황에 맞게 적응하는 것이 더 큰 성공을 가져옵니다."
  },
  Water: {
    career: "연구, 학문, 예술, 상담, 무역 등 깊은 사고와 유연성이 필요한 분야에서 성공합니다. 여러 분야를 넘나들며 활동할 수 있으며, 해외와 인연이 깊습니다. 직관력을 살리는 일이 적합합니다.",
    wealth: "물처럼 흘러들어오는 재물운이 있습니다. 한 곳에 고이기보다 여러 곳에서 수입이 생깁니다. 무역이나 해외 관련 사업에서 재물을 얻을 가능성이 높습니다.",
    health: "신장과 방광 건강에 주의가 필요합니다. 충분한 수분 섭취와 하체 운동이 도움됩니다. 겨울에 기운이 왕성하나 몸을 따뜻하게 유지하세요.",
    relationships: "깊은 공감 능력으로 사람들의 마음을 잘 읽습니다. 감정적인 연결을 중시하며, 진정한 친구를 찾는 데 시간이 걸릴 수 있습니다.",
    advice: "생각만 하지 말고 행동으로 옮기세요. 물은 흘러야 깨끗해지듯, 당신도 움직여야 기회를 잡을 수 있습니다."
  }
};

// Marriage fortune based on main element and gender
const marriageFortuneMessages: Record<ElementType, {
  male: {
    timing: string;
    spouse: string;
    compatibility: string;
    advice: string;
  };
  female: {
    timing: string;
    spouse: string;
    compatibility: string;
    advice: string;
  };
}> = {
  Wood: {
    male: {
      timing: "일찍 결혼하기보다는 30대 초중반에 결혼하는 것이 좋습니다. 너무 이른 결혼은 서로 맞추기 어려울 수 있습니다.",
      spouse: "당신을 이해하고 성장을 지지해주는 배우자와 인연이 깊습니다. 토(土) 또는 수(水)의 기운을 가진 배우자가 좋습니다.",
      compatibility: "배우자와 함께 성장하는 관계를 형성합니다. 서로의 꿈을 응원하는 동반자적 관계가 이상적입니다.",
      advice: "결혼 후에도 개인의 성장을 소홀히 하지 마세요. 함께 발전하는 부부가 되면 행복한 결혼 생활을 유지할 수 있습니다."
    },
    female: {
      timing: "20대 후반에서 30대 초반 사이에 좋은 인연을 만날 가능성이 높습니다. 급하게 결정하기보다 충분히 알아가는 시간이 필요합니다.",
      spouse: "창의적이고 진취적인 배우자와 인연이 깊습니다. 화(火) 또는 수(水)의 기운을 가진 배우자가 좋습니다.",
      compatibility: "서로에게 영감을 주는 관계를 형성합니다. 함께 새로운 것을 시도하고 도전하는 부부가 됩니다.",
      advice: "상대방의 고집을 이해하고 포용하는 마음이 필요합니다. 유연함을 가지면 더욱 행복한 결혼 생활을 할 수 있습니다."
    }
  },
  Fire: {
    male: {
      timing: "열정적인 만남으로 빠르게 결혼까지 갈 수 있습니다. 하지만 충분한 연애 기간을 가지고 상대를 파악하는 것이 중요합니다.",
      spouse: "당신의 열정을 받아주고 안정시켜줄 수 있는 배우자가 좋습니다. 토(土) 또는 금(金)의 기운을 가진 배우자가 어울립니다.",
      compatibility: "함께 있으면 에너지가 넘치는 활기찬 부부가 됩니다. 다만 갈등도 불꽃처럼 일어날 수 있으니 서로 양보가 필요합니다.",
      advice: "결혼 생활에서 인내심을 기르세요. 작은 다툼에 감정적으로 대응하지 말고, 차분하게 대화하는 습관을 들이세요."
    },
    female: {
      timing: "20대 중후반에 좋은 인연을 만날 확률이 높습니다. 자신의 열정을 이해해주는 사람을 만나면 빠르게 결혼까지 이어집니다.",
      spouse: "차분하고 안정적인 배우자가 당신의 불꽃을 지켜줍니다. 수(水) 또는 토(土)의 기운을 가진 배우자가 좋습니다.",
      compatibility: "화려하고 활기찬 가정을 만듭니다. 사교성이 좋아 부부 함께 사회 활동을 즐기는 경우가 많습니다.",
      advice: "배우자에게 지나친 기대를 하지 마세요. 상대방의 조용한 사랑 표현도 인정하고 감사하는 마음을 가지세요."
    }
  },
  Earth: {
    male: {
      timing: "신중하게 배우자를 선택하여 30대에 안정적인 결혼을 합니다. 오래 사귄 사람과 결혼하는 경우가 많습니다.",
      spouse: "성실하고 가정적인 배우자와 좋은 인연을 맺습니다. 금(金) 또는 화(火)의 기운을 가진 배우자가 어울립니다.",
      compatibility: "안정적이고 신뢰할 수 있는 가정을 이룹니다. 물질적으로 풍요롭고 자녀 복이 있는 경우가 많습니다.",
      advice: "가끔은 변화와 새로움을 추구해보세요. 너무 틀에 박힌 생활은 권태를 부를 수 있습니다."
    },
    female: {
      timing: "20대 후반에서 30대 초반 사이에 결혼하면 좋습니다. 급하게 결정하지 않고 충분히 알아보고 결정하세요.",
      spouse: "경제적으로 안정되고 책임감 있는 배우자와 인연이 깊습니다. 목(木) 또는 금(金)의 기운을 가진 배우자가 좋습니다.",
      compatibility: "안정적인 가정의 중심이 됩니다. 자녀 교육에 관심이 많고, 화목한 가정을 만드는 데 재능이 있습니다.",
      advice: "배우자에게 지나치게 맞추려 하지 마세요. 자신의 의견도 중요하니 적절히 표현하세요."
    }
  },
  Metal: {
    male: {
      timing: "연애에 신중하여 결혼이 늦어질 수 있습니다. 30대 중반 이후 좋은 인연을 만나 안정적인 결혼을 할 가능성이 높습니다.",
      spouse: "지적이고 대화가 통하는 배우자와 인연이 깊습니다. 수(水) 또는 목(木)의 기운을 가진 배우자가 어울립니다.",
      compatibility: "원칙을 공유하는 조화로운 가정을 이룹니다. 서로에 대한 존중을 바탕으로 한 관계가 오래갑니다.",
      advice: "완벽한 배우자를 찾으려 하지 마세요. 부족함도 사랑하는 마음이 행복한 결혼의 비결입니다."
    },
    female: {
      timing: "이상이 높아 결혼이 늦어질 수 있습니다. 하지만 30대에 만나는 인연이 평생을 함께할 좋은 배우자일 가능성이 높습니다.",
      spouse: "자신의 원칙을 존중해주면서도 따뜻함을 가진 배우자와 좋습니다. 화(火) 또는 수(水)의 기운을 가진 배우자가 어울립니다.",
      compatibility: "서로를 존중하는 성숙한 부부 관계를 형성합니다. 갈등이 있어도 논리적으로 해결합니다.",
      advice: "유연함을 가지세요. 모든 것이 원칙대로 되지 않아도 괜찮다는 마음의 여유가 필요합니다."
    }
  },
  Water: {
    male: {
      timing: "감정에 따라 연애를 하므로 결혼 시기가 일정하지 않습니다. 좋은 인연을 만나면 빠르게 결정할 수 있습니다.",
      spouse: "감정적으로 교류할 수 있는 감성적인 배우자와 인연이 깊습니다. 목(木) 또는 토(土)의 기운을 가진 배우자가 좋습니다.",
      compatibility: "깊은 정서적 교감을 나누는 부부가 됩니다. 서로의 마음을 잘 이해하고 공감하는 관계입니다.",
      advice: "우유부단함을 극복하세요. 결혼 결정을 할 때는 신중하되, 결정 후에는 믿음을 가지고 나아가세요."
    },
    female: {
      timing: "직감으로 배우자를 선택하는 경향이 있습니다. 20대 후반에서 30대 초반에 좋은 인연을 만날 가능성이 높습니다.",
      spouse: "안정감을 주면서도 깊은 대화가 가능한 배우자가 좋습니다. 토(土) 또는 금(金)의 기운을 가진 배우자가 어울립니다.",
      compatibility: "감정적으로 풍요로운 가정을 이룹니다. 예술적인 감각이 있어 아름다운 가정 환경을 만듭니다.",
      advice: "감정에만 의존하지 마세요. 현실적인 부분도 고려하여 배우자를 선택하면 더욱 안정적인 결혼 생활이 됩니다."
    }
  }
};

// Get life fortune interpretation
export function getLifeFortune(mainElement: ElementType, elements: ElementDistribution): {
  title: string;
  career: string;
  wealth: string;
  health: string;
  relationships: string;
  advice: string;
  luckyYears: string;
} {
  const fortune = lifeFortuneMessages[mainElement];
  
  // Calculate lucky years based on element distribution
  const strongElements = Object.entries(elements)
    .filter(([_, count]) => count >= 2)
    .map(([element]) => element);
  
  let luckyYears = "";
  if (strongElements.includes("wood")) {
    luckyYears = "26-35세, 46-55세에 큰 발전이 예상됩니다.";
  } else if (strongElements.includes("fire")) {
    luckyYears = "20-35세에 기회가 많고, 50대 이후 안정됩니다.";
  } else if (strongElements.includes("earth")) {
    luckyYears = "35-50세에 전성기를 맞이하며, 중년 이후 안정적입니다.";
  } else if (strongElements.includes("metal")) {
    luckyYears = "30-45세에 성과가 두드러지며, 노년에 편안합니다.";
  } else if (strongElements.includes("water")) {
    luckyYears = "25-40세에 기회가 많고, 해외운이 좋습니다.";
  } else {
    luckyYears = "30대와 50대에 좋은 기운이 들어옵니다.";
  }
  
  return {
    title: "인생총운",
    ...fortune,
    luckyYears
  };
}

// Get marriage fortune interpretation
export function getMarriageFortune(mainElement: ElementType, gender: string, elements: ElementDistribution, birthDate: string): {
  title: string;
  timing: string;
  spouse: string;
  compatibility: string;
  advice: string;
  marriageScore: number;
  luckyMarriageYears: number[];
  luckyMarriageYearsText: string;
} {
  const genderKey = gender === "male" ? "male" : "female";
  const fortune = marriageFortuneMessages[mainElement][genderKey];
  
  // Calculate marriage score based on element balance
  const total = elements.wood + elements.fire + elements.earth + elements.metal + elements.water;
  const balance = Math.min(
    elements.wood, elements.fire, elements.earth, elements.metal, elements.water
  );
  
  // More balanced = better marriage fortune (base 60, max 95)
  let marriageScore = 60 + (balance * 7);
  
  // Water and Fire combination adds passion
  if (elements.water >= 1 && elements.fire >= 1) {
    marriageScore += 5;
  }
  
  // Earth adds stability
  if (elements.earth >= 2) {
    marriageScore += 5;
  }
  
  marriageScore = Math.min(95, Math.max(50, marriageScore));
  
  // Calculate lucky marriage years based on birth year and main element
  const birthYear = new Date(birthDate).getFullYear();
  const currentYear = new Date().getFullYear();
  const age = currentYear - birthYear;
  
  const luckyMarriageYears: number[] = [];
  
  // Element-based lucky year calculation using traditional cycles
  // Each element has affinity with certain earthly branch years
  const elementLuckyBranches: Record<ElementType, number[]> = {
    Wood: [2, 3, 11, 0],    // 寅, 卯, 亥, 子 (Tiger, Rabbit, Pig, Rat)
    Fire: [5, 6, 2, 3],     // 巳, 午, 寅, 卯 (Snake, Horse, Tiger, Rabbit)
    Earth: [1, 4, 7, 10],   // 丑, 辰, 未, 戌 (Ox, Dragon, Sheep, Dog)
    Metal: [8, 9, 1, 4],    // 申, 酉, 丑, 辰 (Monkey, Rooster, Ox, Dragon)
    Water: [0, 11, 8, 9],   // 子, 亥, 申, 酉 (Rat, Pig, Monkey, Rooster)
  };
  
  const luckyBranches = elementLuckyBranches[mainElement];
  
  // Find lucky years within a reasonable marriage age range
  for (let year = currentYear; year <= currentYear + 10; year++) {
    const yearBranch = (year - 4) % 12;
    if (luckyBranches.includes(yearBranch)) {
      luckyMarriageYears.push(year);
      if (luckyMarriageYears.length >= 3) break;
    }
  }
  
  // Generate text description
  let luckyMarriageYearsText = "";
  if (luckyMarriageYears.length > 0) {
    const yearsWithAge = luckyMarriageYears.map(y => {
      const ageAtYear = y - birthYear + 1; // Korean age
      return `${y}년(${ageAtYear}세)`;
    });
    luckyMarriageYearsText = `결혼 운이 좋은 해: ${yearsWithAge.join(", ")}`;
  } else {
    luckyMarriageYearsText = "가까운 시일 내에 좋은 인연이 올 수 있습니다.";
  }
  
  return {
    title: "결혼수",
    ...fortune,
    marriageScore,
    luckyMarriageYears,
    luckyMarriageYearsText
  };
}

// 2026년 토종비결 (병오년 - 말띠 해)
const tojongBigyeol2026: Record<ElementType, {
  yearOverview: string;
  spring: string;
  summer: string;
  autumn: string;
  winter: string;
  wealth: string;
  career: string;
  health: string;
  love: string;
  caution: string;
  luckyMonths: string;
  advice: string;
}> = {
  Wood: {
    yearOverview: "2026년 병오년(丙午年)은 목(木)의 기운을 가진 당신에게 성장과 발전의 해입니다. 불(火)의 에너지가 강한 해이므로 당신의 목 기운이 불을 키워주어 주변에서 인정받는 한 해가 될 것입니다. 다만 과도한 열정은 지치게 할 수 있으니 균형을 유지하세요.",
    spring: "봄(1~3월)에는 새로운 시작의 기운이 가득합니다. 씨앗을 뿌리듯 새로운 계획을 세우고 실행하기 좋은 시기입니다. 특히 음력 2월은 귀인을 만날 운이 있습니다.",
    summer: "여름(4~6월)은 당신의 에너지가 최고조에 달하는 시기입니다. 하지만 화(火)의 기운이 과해질 수 있으니 충분한 휴식이 필요합니다. 중요한 결정은 신중하게 내리세요.",
    autumn: "가을(7~9월)은 결실의 시기입니다. 상반기에 시작한 일들이 성과를 보이기 시작합니다. 금(金)의 기운이 강해지므로 건강 관리에 신경 쓰세요.",
    winter: "겨울(10~12월)은 내면을 돌아보는 시간입니다. 무리한 새 시작보다는 기존 일을 정리하고 다음 해를 준비하는 것이 좋습니다.",
    wealth: "재물운은 상반기에 좋습니다. 특히 3~5월 사이에 예상치 못한 수입이 있을 수 있습니다. 하반기에는 과도한 지출을 조심하고 저축에 신경 쓰세요. 투자는 안정적인 방향으로 하는 것이 좋습니다.",
    career: "사업이나 직장에서 승진, 이직의 기회가 옵니다. 당신의 창의적인 아이디어가 인정받는 해입니다. 단, 동료와의 경쟁이 있을 수 있으니 협력을 중시하세요.",
    health: "간과 눈 건강에 주의하세요. 스트레스가 쌓이면 두통이나 피로감이 올 수 있습니다. 녹색 채소를 많이 섭취하고, 숲이나 공원에서 산책하는 것이 도움됩니다.",
    love: "연애운은 활발합니다. 싱글이라면 여름철에 좋은 인연을 만날 수 있습니다. 커플은 함께 여행을 가면 관계가 더욱 깊어집니다.",
    caution: "음력 4월과 10월에 구설수나 오해가 생길 수 있으니 말과 행동을 조심하세요. 급한 결정은 피하고, 주변의 조언을 경청하세요.",
    luckyMonths: "음력 2월, 3월, 11월이 가장 운이 좋은 달입니다.",
    advice: "2026년은 당신이 빛을 발하는 해입니다. 자신감을 가지되 겸손함을 잃지 마세요. 봄에 시작한 일이 가을에 결실을 맺을 것입니다."
  },
  Fire: {
    yearOverview: "2026년 병오년은 화(火)의 기운을 가진 당신에게 에너지가 넘치는 해입니다. 같은 불의 해를 만나 열정이 극대화되지만, 과유불급을 조심해야 합니다. 타오르는 불처럼 강렬하되, 스스로를 태우지 않도록 주의하세요.",
    spring: "봄(1~3월)은 기세등등하게 시작할 수 있습니다. 새로운 도전에 대한 의욕이 넘칩니다. 다만 너무 빠르게 달려가면 지칠 수 있으니 페이스 조절이 필요합니다.",
    summer: "여름(4~6월)은 화기가 절정에 달합니다. 성과도 크지만 갈등도 생기기 쉬운 시기입니다. 주변 사람들과의 관계에서 인내심을 발휘하세요.",
    autumn: "가을(7~9월)은 안정을 되찾는 시기입니다. 상반기의 노력이 결실을 맺기 시작합니다. 이때 재정적인 계획을 세우면 좋습니다.",
    winter: "겨울(10~12월)은 에너지를 재충전하는 시간입니다. 무리하지 말고 내년을 위한 준비에 집중하세요.",
    wealth: "재물운은 변동이 있습니다. 상반기에 큰 수입이 있을 수 있지만, 충동적인 지출도 많을 수 있습니다. 하반기에는 절약 모드로 전환하세요. 도박이나 투기성 투자는 절대 금물입니다.",
    career: "사업에서 큰 도약의 기회가 있습니다. 리더십을 발휘할 일이 많아지고, 주목받는 위치에 서게 됩니다. 하지만 독단적으로 행동하면 반발을 살 수 있으니 팀워크를 중시하세요.",
    health: "심장과 혈압 관리가 중요합니다. 화를 다스리고 명상이나 요가로 마음의 평화를 유지하세요. 여름철 더위에 특히 주의하고, 쓴맛 음식(쑥, 녹차 등)이 도움됩니다.",
    love: "연애는 뜨겁지만 갈등도 있을 수 있습니다. 상대방의 입장을 이해하려는 노력이 필요합니다. 싱글은 봄철에 운명적인 만남이 있을 수 있습니다.",
    caution: "음력 5월과 6월에 다툼이나 사고에 주의하세요. 급한 성격을 다스리고, 한 템포 쉬어가는 여유가 필요합니다.",
    luckyMonths: "음력 1월, 2월, 10월이 가장 운이 좋은 달입니다.",
    advice: "2026년은 불꽃처럼 화려한 해가 될 수 있습니다. 하지만 불은 조절해야 오래 탈 수 있습니다. 열정을 현명하게 사용하세요."
  },
  Earth: {
    yearOverview: "2026년 병오년은 토(土)의 기운을 가진 당신에게 안정 속 성장의 해입니다. 화(火)가 토를 생(生)해주는 상생의 해이므로, 외부로부터 지원과 도움을 받기 좋습니다. 기반을 다지고 내실을 키우는 데 집중하세요.",
    spring: "봄(1~3월)은 준비의 시기입니다. 급하게 움직이기보다 계획을 세우고 기반을 다지세요. 좋은 기회가 오고 있으니 조급해하지 마세요.",
    summer: "여름(4~6월)은 활동이 활발해지는 시기입니다. 화기가 당신을 도와주어 일이 잘 풀립니다. 적극적으로 움직일 때입니다.",
    autumn: "가을(7~9월)은 수확의 시기입니다. 여름에 노력한 것들이 결과를 보이기 시작합니다. 재정적으로도 안정되는 시기입니다.",
    winter: "겨울(10~12월)은 정리와 계획의 시간입니다. 한 해를 마무리하고 내년을 위한 청사진을 그리세요.",
    wealth: "재물운이 전반적으로 좋습니다. 안정적인 수입이 유지되고, 부동산이나 장기 투자에서 좋은 결과가 있을 수 있습니다. 단, 남에게 보증을 서거나 빌려주는 것은 피하세요.",
    career: "직장에서 인정받고 승진의 기회가 있습니다. 묵묵히 해온 일이 빛을 발합니다. 새로운 사업을 시작한다면 가을 이후가 적기입니다.",
    health: "소화기 건강에 주의하세요. 과식을 피하고 규칙적인 식사를 하세요. 노란색 음식(호박, 고구마, 현미)이 건강에 도움됩니다.",
    love: "연애는 안정적입니다. 진지한 만남이 결혼으로 이어질 수 있는 해입니다. 가족의 소개로 좋은 인연을 만날 수도 있습니다.",
    caution: "음력 3월과 9월에 부동산 거래나 큰 계약은 신중하게 하세요. 서류를 꼼꼼히 확인하고 법률 전문가의 조언을 구하세요.",
    luckyMonths: "음력 4월, 5월, 6월이 가장 운이 좋은 달입니다.",
    advice: "2026년은 씨앗이 땅에서 뿌리내리듯 기반을 다지는 해입니다. 화려함보다 내실을 추구하면 큰 성과를 거둘 수 있습니다."
  },
  Metal: {
    yearOverview: "2026년 병오년은 금(金)의 기운을 가진 당신에게 도전과 성장의 해입니다. 화(火)가 금을 녹이는 상극의 해이므로 어려움이 있을 수 있지만, 이를 극복하면 더 강해질 수 있습니다. 연단(鍊鍛)의 해로 생각하세요.",
    spring: "봄(1~3월)은 조심스럽게 시작하세요. 무리한 도전보다는 안정을 추구하는 것이 좋습니다. 작은 일부터 차근차근 해나가세요.",
    summer: "여름(4~6월)은 가장 힘든 시기일 수 있습니다. 화기가 강해 스트레스를 받기 쉽습니다. 인내하고 견디면 후반기에 좋아집니다.",
    autumn: "가을(7~9월)은 금의 계절로 당신에게 유리합니다. 상반기의 어려움이 해소되고 기회가 찾아옵니다. 적극적으로 움직일 때입니다.",
    winter: "겨울(10~12월)은 안정과 회복의 시간입니다. 한 해 동안 수고한 자신을 격려하고 내년을 준비하세요.",
    wealth: "재물운은 하반기에 좋아집니다. 상반기에는 예상치 못한 지출이 있을 수 있으니 비상금을 마련해두세요. 가을 이후에 투자하면 좋은 결과가 있습니다.",
    career: "직장에서 압박감이 있을 수 있습니다. 하지만 이를 통해 성장할 수 있으니 포기하지 마세요. 이직을 원한다면 하반기에 움직이세요.",
    health: "폐와 호흡기 건강에 주의하세요. 명상과 심호흡이 도움됩니다. 흰색 음식(배, 무, 도라지)이 건강에 좋습니다. 금연이 필수입니다.",
    love: "연애는 시련이 있을 수 있지만, 진정한 사랑은 더 깊어집니다. 갈등이 생기면 대화로 해결하세요. 하반기에 새로운 만남의 기회가 있습니다.",
    caution: "음력 4월, 5월, 6월에 사고나 다툼에 주의하세요. 날카로운 것(칼, 가위)을 다룰 때 조심하고, 급한 결정은 피하세요.",
    luckyMonths: "음력 7월, 8월, 12월이 가장 운이 좋은 달입니다.",
    advice: "2026년은 시련을 통해 더 강해지는 해입니다. 불이 금을 단련하듯, 어려움이 당신을 더 가치 있게 만들 것입니다. 인내하세요."
  },
  Water: {
    yearOverview: "2026년 병오년은 수(水)의 기운을 가진 당신에게 변화와 균형의 해입니다. 화(火)와 수(水)가 만나 조화를 이룰 수 있지만, 갈등도 있을 수 있습니다. 물과 불이 조화롭게 공존하는 중용의 지혜가 필요합니다.",
    spring: "봄(1~3월)은 새로운 흐름이 시작되는 시기입니다. 물이 흐르듯 자연스럽게 변화를 받아들이세요. 새로운 공부나 자기계발에 좋은 시기입니다.",
    summer: "여름(4~6월)은 화기와 충돌이 있을 수 있습니다. 감정 조절이 중요하고, 분쟁에 휘말리지 않도록 주의하세요. 시원한 곳에서 휴식을 취하세요.",
    autumn: "가을(7~9월)은 안정을 되찾는 시기입니다. 지혜와 통찰력이 빛을 발하고, 주변에서 조언을 구하러 옵니다.",
    winter: "겨울(10~12월)은 당신의 계절입니다. 에너지가 충만해지고 모든 일이 순조롭게 흘러갑니다. 중요한 일은 이때 결정하세요.",
    wealth: "재물운은 흐름이 있습니다. 들어오는 것만큼 나가는 것도 있으니 관리가 필요합니다. 하반기, 특히 겨울에 재물운이 상승합니다. 물 관련 사업이나 유통업에 기회가 있습니다.",
    career: "창의적인 아이디어가 인정받습니다. 기획, 연구, 컨설팅 분야에서 좋은 성과가 있습니다. 여름철 직장 내 갈등에 주의하고, 중재자 역할을 하면 인정받습니다.",
    health: "신장과 방광 건강에 주의하세요. 충분한 수분 섭취와 휴식이 필요합니다. 검은색 음식(검은콩, 검은깨, 해조류)이 건강에 도움됩니다.",
    love: "연애는 감정의 깊이가 더해집니다. 상대방과 깊은 대화를 나누면 관계가 발전합니다. 겨울에 좋은 인연을 만날 수 있습니다.",
    caution: "음력 5월과 6월에 구설수나 오해가 생길 수 있습니다. 말을 아끼고, 비밀은 철저히 지키세요. 물과 관련된 사고에도 주의하세요.",
    luckyMonths: "음력 10월, 11월, 12월이 가장 운이 좋은 달입니다.",
    advice: "2026년은 물이 불을 만나 조화를 이루는 해입니다. 급류를 피해 돌아가는 물처럼, 유연하게 대처하면 모든 일이 순조롭습니다."
  }
};

// Get 2026 Tojong Bigyeol fortune
export function get2026TojongBigyeol(mainElement: ElementType, birthDate: string): {
  title: string;
  yearOverview: string;
  seasons: {
    spring: string;
    summer: string;
    autumn: string;
    winter: string;
  };
  categories: {
    wealth: string;
    career: string;
    health: string;
    love: string;
  };
  caution: string;
  luckyMonths: string;
  advice: string;
  koreanAge2026: number;
} {
  const fortune = tojongBigyeol2026[mainElement];
  const birthYear = new Date(birthDate).getFullYear();
  const koreanAge2026 = 2026 - birthYear + 1;
  
  return {
    title: "2026년 병오년(丙午年) 토종비결",
    yearOverview: fortune.yearOverview,
    seasons: {
      spring: fortune.spring,
      summer: fortune.summer,
      autumn: fortune.autumn,
      winter: fortune.winter
    },
    categories: {
      wealth: fortune.wealth,
      career: fortune.career,
      health: fortune.health,
      love: fortune.love
    },
    caution: fortune.caution,
    luckyMonths: fortune.luckyMonths,
    advice: fortune.advice,
    koreanAge2026
  };
}

// Past Life Archetype System based on 오행, 십성, and 충합
export interface PastLifeArchetype {
  title: string;
  era: string;
  narrative: string;
  occupation: string;
  occupationDetail: string;
  relationships: string;
  karmaLesson: string;
  currentLifeConnection: string;
}

// Past life archetypes based on main element and dominant ten god
const pastLifeArchetypes: Record<ElementType, Record<string, PastLifeArchetype>> = {
  Wood: {
    "비견": {
      title: "숲을 지키던 산림 수호자",
      era: "고려시대",
      narrative: "당신은 전생에 깊은 산속에서 숲과 나무를 지키던 산림 관리인이었습니다. 자연과 하나가 되어 살았으며, 마을 사람들이 함부로 나무를 베지 못하도록 숲의 균형을 지켰습니다. 홀로 산에서 지내는 시간이 많았지만, 그 속에서 깊은 평화와 지혜를 얻었습니다.",
      occupation: "산림 수호자 / 숲지기",
      occupationDetail: "산림을 관리하고 약초를 캐며 마을에 목재를 공급하는 역할을 했습니다. 자연의 순환을 이해하고 계절에 맞게 숲을 돌보았습니다.",
      relationships: "형제자매와 같은 동료 산지기들과 깊은 우정을 나누었습니다. 가족보다 동료와 더 많은 시간을 보냈으며, 서로 경쟁하면서도 돕는 관계였습니다.",
      karmaLesson: "혼자서도 강해야 하지만, 진정한 힘은 함께할 때 나온다는 것을 배워야 합니다.",
      currentLifeConnection: "지금도 자연 속에서 평화를 느끼며, 독립적이면서도 신뢰할 수 있는 동료를 중시합니다."
    },
    "식신": {
      title: "풍류를 즐기던 시인 묵객",
      era: "조선시대 중기",
      narrative: "당신은 전생에 자연을 벗삼아 시를 짓고 그림을 그리던 풍류객이었습니다. 관직에는 뜻이 없었고, 산수 사이를 떠돌며 예술적 영감을 얻었습니다. 당신의 시는 자연의 아름다움과 인생의 덧없음을 노래했습니다.",
      occupation: "시인 / 화가",
      occupationDetail: "양반 출신이었으나 벼슬길을 마다하고 전국을 유람하며 시화를 남겼습니다. 후원자들의 도움으로 생계를 유지했습니다.",
      relationships: "많은 예술가 친구들과 교류했으며, 특히 한 여인에게 깊은 사랑을 느꼈으나 신분 차이로 이루지 못한 사랑이 있었습니다.",
      karmaLesson: "예술적 재능을 세상과 나누고, 사랑할 때 두려워하지 않는 것을 배워야 합니다.",
      currentLifeConnection: "창의적인 활동에서 행복을 느끼며, 자유로운 영혼을 가지고 있습니다."
    },
    "편재": {
      title: "새로운 땅을 개척한 농업 혁신가",
      era: "조선시대 후기",
      narrative: "당신은 전생에 황무지를 개간하여 풍요로운 농지로 만든 농업 개척자였습니다. 새로운 농법을 도입하고, 가난한 소작농들에게 땅을 나누어 주었습니다. 재물을 모으기보다 나누는 삶을 살았습니다.",
      occupation: "대농 / 농업 혁신가",
      occupationDetail: "새로운 작물 재배법을 연구하고, 수리 시설을 만들어 가뭄에도 농사를 지을 수 있게 했습니다.",
      relationships: "많은 소작인들의 존경을 받았으며, 자녀들에게 나눔의 정신을 물려주었습니다. 재물보다 명예를 중시했습니다.",
      karmaLesson: "재물은 흐르는 물과 같아 나눌수록 더 많이 돌아온다는 진리를 깨달아야 합니다.",
      currentLifeConnection: "사업이나 투자에 재능이 있으며, 공동체를 위해 헌신하는 마음이 있습니다."
    },
    "정관": {
      title: "백성을 사랑한 청백리 관리",
      era: "조선시대 초기",
      narrative: "당신은 전생에 청렴한 관리로서 백성들의 억울함을 풀어주었습니다. 뇌물을 거부하고 공정한 재판을 펼쳐 '청천백일'이라는 별명을 얻었습니다. 권력자들의 미움을 샀지만, 백성들의 사랑을 받았습니다.",
      occupation: "관리 / 암행어사",
      occupationDetail: "지방 수령으로 부임하여 부패한 관리들을 처벌하고, 백성들의 세금 부담을 줄여주었습니다.",
      relationships: "가족에게는 엄격했지만 사랑이 깊었습니다. 부하들에게는 엄하면서도 공정하여 신뢰를 받았습니다.",
      karmaLesson: "정의를 실현하되, 유연함도 함께 갖추어야 합니다. 때로는 용서가 더 큰 정의임을 배워야 합니다.",
      currentLifeConnection: "리더십과 책임감이 강하며, 불의를 보면 참지 못하는 성격입니다."
    },
    "정인": {
      title: "제자를 키우던 서당 훈장",
      era: "조선시대",
      narrative: "당신은 전생에 마을 서당에서 아이들을 가르치던 훈장이었습니다. 과거 시험에 실패했지만, 가르침의 길에서 보람을 찾았습니다. 당신이 가르친 제자 중 많은 이들이 과거에 급제하여 큰 인물이 되었습니다.",
      occupation: "서당 훈장 / 교육자",
      occupationDetail: "천자문부터 사서삼경까지 가르치며, 학문뿐 아니라 인성 교육에도 힘썼습니다.",
      relationships: "제자들과 부모 자식 같은 정을 나누었습니다. 자신의 자녀보다 제자들에게 더 많은 시간을 쏟았습니다.",
      karmaLesson: "지식을 나누는 것은 가장 큰 공덕이며, 가르침 속에서 배움을 얻어야 합니다.",
      currentLifeConnection: "배움을 좋아하고 가르치는 것에 재능이 있습니다. 어머니 같은 따뜻함을 가지고 있습니다."
    },
    "겁재": {
      title: "동료를 배신한 산적 두목",
      era: "조선시대 후기",
      narrative: "당신은 전생에 산적떼를 이끌던 무자비한 두목이었습니다. 처음에는 동료들과 함께했지만, 점점 탐욕에 눈이 멀어 동료마저 배신했습니다. 관군에게 체포되어 처형당하는 비참한 최후를 맞이했습니다.",
      occupation: "산적 두목",
      occupationDetail: "지나가는 상인들을 약탈하고, 마을을 습격하여 재물을 빼앗았습니다.",
      relationships: "동료들과 함께했지만 결국 탐욕 앞에서 모두를 배신했습니다. 외로운 죽음을 맞이했습니다.",
      karmaLesson: "탐욕은 결국 모든 것을 잃게 만든다는 것을 배워야 합니다. 신뢰는 한번 잃으면 돌이킬 수 없습니다.",
      currentLifeConnection: "경쟁심이 강하지만, 이번 생에서는 신뢰를 지키는 법을 배우고 있습니다."
    },
    "상관": {
      title: "풍자화를 그리던 화가",
      era: "조선시대 후기",
      narrative: "당신은 전생에 권력자들을 풍자하는 그림을 그리던 화가였습니다. 당신의 날카로운 시선과 유머 감각은 많은 이들에게 웃음과 카타르시스를 선사했습니다. 권력자들의 미움을 받았지만 예술을 포기하지 않았습니다.",
      occupation: "풍자 화가",
      occupationDetail: "민화와 풍속화를 그리며, 그 속에 사회 비판을 담았습니다.",
      relationships: "예술가 동료들과 교류하며, 자유로운 삶을 살았습니다. 결혼을 하지 않고 예술에만 헌신했습니다.",
      karmaLesson: "비판 정신을 잃지 않되, 상처 주지 않는 표현 방법도 있음을 알아야 합니다.",
      currentLifeConnection: "표현력이 뛰어나고 창의적이며, 기존 질서에 의문을 품습니다."
    },
    "편관": {
      title: "적에게 투항한 변절 장수",
      era: "고려시대",
      narrative: "당신은 전생에 변방을 지키던 장수였으나, 적의 회유에 넘어가 조국을 배신했습니다. 적군에게 아군의 정보를 넘겼고, 그 대가로 부귀영화를 누렸습니다. 하지만 결국 새 주인에게도 버림받아 비참한 최후를 맞았습니다.",
      occupation: "변절 장수 / 역적",
      occupationDetail: "조국을 배신하고 적국의 침략을 도왔습니다. 그 대가로 잠시 높은 자리를 얻었습니다.",
      relationships: "가족은 역적의 가족으로 몰려 고통받았습니다. 신뢰했던 모든 이에게 배신자로 기억되었습니다.",
      karmaLesson: "눈앞의 이익보다 신의와 충절이 더 소중함을 배워야 합니다.",
      currentLifeConnection: "권위와 힘을 가질 기회가 있을 때, 올바른 선택을 하는 법을 배우고 있습니다."
    },
    "편인": {
      title: "산속에 은거한 도사",
      era: "고려시대",
      narrative: "당신은 전생에 깊은 산속에서 수련하던 도사였습니다. 세상을 등지고 자연 속에서 도를 닦았으며, 신비한 능력으로 사람들의 병을 고치기도 했습니다. 가끔 마을에 내려와 예언을 남기곤 했습니다.",
      occupation: "도사 / 은자",
      occupationDetail: "단약을 제조하고 명상과 수련으로 도를 닦았습니다.",
      relationships: "속세와 단절된 삶을 살았지만, 제자 한두 명에게 비법을 전수했습니다.",
      karmaLesson: "깨달음은 혼자만의 것이 아니라 나누어야 함을 알아야 합니다.",
      currentLifeConnection: "독창적인 사고와 직관력이 뛰어나며, 혼자만의 시간을 중요시합니다."
    },
    "정재": {
      title: "정직한 거상",
      era: "조선시대",
      narrative: "당신은 전생에 정직함으로 이름난 거상이었습니다. 속이지 않고 정당한 이익만 취했으며, 그 신뢰로 전국에 상권을 넓혔습니다. 번 돈으로 학교를 세우고 가난한 이들을 도왔습니다.",
      occupation: "거상 / 무역상",
      occupationDetail: "전국의 물산을 유통하며 정직한 상술로 부를 쌓았습니다.",
      relationships: "가족을 사랑하고 자녀 교육에 힘썼습니다. 거래처와도 신뢰 관계를 유지했습니다.",
      karmaLesson: "재물은 신뢰를 바탕으로 쌓이며, 나누면 더 커진다는 것을 알아야 합니다.",
      currentLifeConnection: "성실하고 신뢰할 수 있으며, 꾸준한 노력으로 재물을 모읍니다."
    },
    "default": {
      title: "자연과 함께한 농부",
      era: "조선시대",
      narrative: "당신은 전생에 산기슭에서 밭을 일구던 농부였습니다. 자연의 순환을 이해하고, 계절에 맞춰 씨를 뿌리고 거두었습니다. 소박하지만 풍요로운 삶을 살았습니다.",
      occupation: "농부",
      occupationDetail: "가족과 함께 밭을 일구며, 자급자족하는 삶을 살았습니다.",
      relationships: "가족과 이웃 간의 정이 깊었으며, 품앗이로 서로 도우며 살았습니다.",
      karmaLesson: "작은 것에서 행복을 찾고, 꾸준함의 가치를 알아야 합니다.",
      currentLifeConnection: "끈기가 있으며, 성장을 중시하는 가치관을 가지고 있습니다."
    }
  },
  Fire: {
    "비견": {
      title: "무예를 겨루던 무림 고수",
      era: "조선시대 중기",
      narrative: "당신은 전생에 무림에서 이름을 날리던 무사였습니다. 검술과 권법에 통달했으며, 전국을 돌아다니며 고수들과 비무를 겨루었습니다. 승부욕이 강했지만, 패배에서도 배움을 얻을 줄 알았습니다.",
      occupation: "무사 / 무술 고수",
      occupationDetail: "무관으로 활동하다 자유를 찾아 떠돌이 무사가 되었습니다. 무술 도장을 열어 제자를 가르치기도 했습니다.",
      relationships: "라이벌과의 경쟁 속에서 우정을 나누었습니다. 표현은 서툴렀지만 깊은 의리를 가졌습니다.",
      karmaLesson: "진정한 강함은 자신을 이기는 것임을 배워야 합니다.",
      currentLifeConnection: "경쟁심이 강하고 승부를 즐기며, 열정적으로 도전합니다."
    },
    "상관": {
      title: "무고한 이를 모함한 간신",
      era: "조선시대 중기",
      narrative: "당신은 전생에 날카로운 혀로 출세한 간신이었습니다. 충신들을 모함하여 죽음으로 몰아넣었고, 왕의 총애를 받아 권력을 휘둘렀습니다. 하지만 결국 새 왕이 즉위하자 역적으로 몰려 비참한 최후를 맞았습니다.",
      occupation: "간신 / 모략가",
      occupationDetail: "거짓 상소와 모함으로 정적들을 제거하고 권력을 장악했습니다.",
      relationships: "이용할 가치가 있는 사람만 곁에 두었습니다. 진심으로 신뢰하는 사람은 없었습니다.",
      karmaLesson: "말의 힘을 악용하면 결국 자신에게 돌아온다는 것을 배워야 합니다.",
      currentLifeConnection: "표현력이 뛰어나지만, 이번 생에서는 그 재능을 선하게 쓰는 법을 배우고 있습니다."
    },
    "편관": {
      title: "전장을 누비던 장군",
      era: "임진왜란 시기",
      narrative: "당신은 전생에 전장에서 수많은 전투를 지휘한 장군이었습니다. 카리스마와 전략으로 병사들을 이끌었으며, 나라를 지키기 위해 목숨을 바쳤습니다. 전쟁의 참혹함을 누구보다 잘 알았기에 평화를 갈망했습니다.",
      occupation: "장군 / 무관",
      occupationDetail: "수만 명의 병사를 지휘하며 왜적을 물리쳤습니다. 전술에 능하고 병사들을 가족처럼 아꼈습니다.",
      relationships: "부하들의 절대적인 충성을 받았으며, 가족과는 오랜 이별로 인해 멀어졌습니다.",
      karmaLesson: "힘은 보호하기 위해 사용해야 하며, 권위는 책임과 함께 온다는 것을 배워야 합니다.",
      currentLifeConnection: "리더십이 있고 위기 상황에서 빛을 발합니다. 책임감이 강합니다."
    },
    "정재": {
      title: "명품을 만들던 도공 장인",
      era: "고려시대",
      narrative: "당신은 전생에 고려청자를 빚던 도공이었습니다. 뛰어난 솜씨로 왕실에 납품하는 명품을 만들었으며, 당신의 작품은 천 년이 지난 지금도 박물관에 전시되어 있습니다. 완벽을 추구하는 장인 정신이 대단했습니다.",
      occupation: "도공 / 도자기 장인",
      occupationDetail: "비색 청자를 만드는 비법을 전수받아 왕실 도자기를 제작했습니다.",
      relationships: "아내와 자녀들을 사랑했지만, 일에 몰두하느라 함께하는 시간이 부족했습니다.",
      karmaLesson: "완벽함을 추구하되, 과정 속의 행복도 놓치지 말아야 합니다.",
      currentLifeConnection: "손재주가 있고 완벽주의 성향이 있습니다. 꾸준한 노력으로 성과를 이룹니다."
    },
    "겁재": {
      title: "방화로 마을을 불태운 광인",
      era: "조선시대",
      narrative: "당신은 전생에 억울한 일을 당하고 이성을 잃은 광인이었습니다. 복수심에 불타 양반가에 불을 질렀고, 그 불은 마을 전체로 번져 수많은 사람이 목숨을 잃었습니다. 결국 능지처참을 당하는 비참한 최후를 맞았습니다.",
      occupation: "방화범 / 광인",
      occupationDetail: "분노를 제어하지 못하고 돌이킬 수 없는 범죄를 저질렀습니다.",
      relationships: "모든 인연을 스스로 불태웠습니다. 아무도 남지 않았습니다.",
      karmaLesson: "분노는 자신을 가장 먼저 태운다는 것을 배워야 합니다. 감정을 다스리는 법을 익혀야 합니다.",
      currentLifeConnection: "열정이 강하지만, 이번 생에서는 그 에너지를 건설적으로 쓰는 법을 배우고 있습니다."
    },
    "식신": {
      title: "맛있는 음식을 만들던 주방장",
      era: "조선시대",
      narrative: "당신은 전생에 왕실 주방에서 음식을 만들던 숙수였습니다. 정성과 열정으로 만든 음식은 임금님의 입맛을 사로잡았습니다. 음식으로 사람들을 행복하게 만드는 것이 삶의 보람이었습니다.",
      occupation: "궁중 숙수 / 요리사",
      occupationDetail: "궁중 연회와 일상 수라를 담당하며 최고의 음식을 만들었습니다.",
      relationships: "동료 숙수들과 함께 일하며, 비법을 제자에게 전수했습니다.",
      karmaLesson: "창조의 기쁨을 나누고, 다른 사람을 행복하게 하는 것이 진정한 성취임을 알아야 합니다.",
      currentLifeConnection: "창의적이고 낙천적이며, 사람들에게 즐거움을 주는 것을 좋아합니다."
    },
    "정관": {
      title: "왕을 보필한 충신",
      era: "조선시대 초기",
      narrative: "당신은 전생에 왕을 가까이에서 보필하던 충신이었습니다. 올바른 길로 인도하기 위해 목숨을 걸고 간언했으며, 임금의 신임을 받아 나라를 바로잡는 데 힘썼습니다. 명예로운 죽음을 맞이했습니다.",
      occupation: "승지 / 왕의 측근",
      occupationDetail: "왕의 명령을 전달하고, 정책을 조언하는 중요한 역할을 했습니다.",
      relationships: "가족보다 국가를 우선시했지만, 깊은 곳에서 가족을 그리워했습니다.",
      karmaLesson: "충성도 중요하지만, 가까운 사람들에게도 마음을 표현해야 합니다.",
      currentLifeConnection: "명예와 정의를 중시하며, 공적인 일에 헌신하는 성향이 있습니다."
    },
    "편인": {
      title: "불 앞에서 기도하던 승려",
      era: "통일신라시대",
      narrative: "당신은 전생에 사찰에서 촛불 앞에 앉아 명상하던 승려였습니다. 불의 기운을 다스리며 깨달음을 얻었고, 많은 신도들에게 법문을 전했습니다. 열정과 고요함이 공존하는 특별한 존재였습니다.",
      occupation: "승려 / 법사",
      occupationDetail: "사찰에서 수행하며 신도들에게 불법을 전파했습니다.",
      relationships: "스승과 제자 간의 깊은 인연을 맺었으며, 신도들의 존경을 받았습니다.",
      karmaLesson: "열정을 다스리고 내면의 평화를 찾는 것이 진정한 수행임을 알아야 합니다.",
      currentLifeConnection: "직관적이고 독창적이며, 영적인 것에 관심이 많습니다."
    },
    "정인": {
      title: "후학을 양성한 유학자",
      era: "조선시대 중기",
      narrative: "당신은 전생에 성리학을 깊이 연구하던 유학자였습니다. 열정적으로 학문에 몰두했으며, 많은 제자들이 당신의 가르침을 받아 대학자가 되었습니다. 학문과 인품으로 존경받았습니다.",
      occupation: "유학자 / 서원 교수",
      occupationDetail: "서원에서 경전을 강의하며 후학을 양성했습니다.",
      relationships: "제자들을 자식처럼 아꼈으며, 학문적 토론을 즐겼습니다.",
      karmaLesson: "학문은 실천으로 이어져야 하며, 지식만으로는 완전하지 않음을 알아야 합니다.",
      currentLifeConnection: "배움을 사랑하고, 열정적으로 가르치는 것을 좋아합니다."
    },
    "편재": {
      title: "도박에 모든 것을 잃은 한량",
      era: "조선시대 후기",
      narrative: "당신은 전생에 부유한 양반 집안에서 태어났으나, 도박에 빠져 가산을 탕진한 한량이었습니다. 가족의 재산을 모두 날리고, 결국 빚쟁이들에게 쫓기다 객사에서 외롭게 죽음을 맞았습니다.",
      occupation: "노름꾼 / 탕자",
      occupationDetail: "투전과 골패에 빠져 밤낮없이 도박에 빠졌습니다. 가족의 전답까지 팔아 노름 빚을 갚았습니다.",
      relationships: "가족에게 버림받았고, 도박판 친구들은 돈이 떨어지자 모두 떠났습니다.",
      karmaLesson: "순간의 쾌락보다 장기적인 가치가 중요함을 배워야 합니다.",
      currentLifeConnection: "유혹에 흔들리기 쉬우나, 이번 생에서는 절제의 미덕을 배우고 있습니다."
    },
    "default": {
      title: "열정을 불태운 대장장이",
      era: "조선시대",
      narrative: "당신은 전생에 대장간에서 쇠를 다루던 대장장이였습니다. 불과 함께 살며 농기구와 무기를 만들었습니다. 뜨거운 열정으로 일했고, 마을에서 없어서는 안 될 존재였습니다.",
      occupation: "대장장이",
      occupationDetail: "농기구, 솥, 칼 등을 만들어 마을 사람들에게 공급했습니다.",
      relationships: "과묵했지만 이웃들의 신뢰를 받았습니다.",
      karmaLesson: "열정을 올바른 방향으로 쓰고, 자신을 태우지 않도록 조절해야 합니다.",
      currentLifeConnection: "열정적이고 에너지가 넘치며, 창조적인 일에 재능이 있습니다."
    }
  },
  Earth: {
    "비견": {
      title: "소작인을 착취한 악덕 지주",
      era: "조선시대 후기",
      narrative: "당신은 전생에 땅을 많이 가진 지주였으나, 소작인들을 가혹하게 착취했습니다. 흉년에도 소작료를 깎아주지 않았고, 빚을 갚지 못하는 자의 땅을 빼앗았습니다. 결국 농민 봉기로 인해 비참한 최후를 맞았습니다.",
      occupation: "악덕 지주",
      occupationDetail: "소작인들에게 높은 소작료를 물렸고, 고리대금으로 더 많은 땅을 모았습니다.",
      relationships: "가족조차 재산으로만 보았습니다. 자녀들은 유산 다툼으로 뿔뿔이 흩어졌습니다.",
      karmaLesson: "재물보다 인심이 더 큰 재산임을 배워야 합니다. 나눔 없이는 지킬 수 없습니다.",
      currentLifeConnection: "안정을 중시하지만, 이번 생에서는 나누는 삶의 가치를 배우고 있습니다."
    },
    "식신": {
      title: "약초를 캐던 의녀",
      era: "조선시대",
      narrative: "당신은 전생에 산에서 약초를 캐고 병자를 돌보던 의녀였습니다. 따뜻한 마음으로 아픈 이들을 보살폈으며, 특히 가난한 사람들을 무료로 치료해주었습니다. 당신의 손길이 닿으면 병이 낫는다는 소문이 퍼졌습니다.",
      occupation: "의녀 / 약초 수집가",
      occupationDetail: "궁중에서 의녀로 일하다 마을로 내려와 사람들을 치료했습니다.",
      relationships: "환자들과 깊은 정을 나누었으며, 자신보다 남을 먼저 생각했습니다.",
      karmaLesson: "자신을 돌보는 것도 사랑이라는 것을 배워야 합니다.",
      currentLifeConnection: "따뜻한 마음을 가지고 있으며, 돌봄에 재능이 있습니다."
    },
    "정관": {
      title: "법도를 세운 예조 관리",
      era: "조선시대 초기",
      narrative: "당신은 전생에 예조에서 일하며 나라의 예법과 의례를 정비한 관리였습니다. 질서와 규범을 중시했으며, 당신이 만든 예법은 수백 년간 지켜졌습니다. 원칙에 충실했지만 때로는 융통성이 부족하다는 평을 받기도 했습니다.",
      occupation: "예조 관리",
      occupationDetail: "국가 의례와 외교 문서를 담당하며 법도를 세웠습니다.",
      relationships: "가족에게 엄격했지만 속마음은 따뜻했습니다. 아내에게 의지하는 모습도 있었습니다.",
      karmaLesson: "규칙은 사람을 위해 존재함을 기억하고, 상황에 맞는 유연함을 배워야 합니다.",
      currentLifeConnection: "체계적이고 신뢰할 수 있으며, 책임감이 강합니다."
    },
    "편인": {
      title: "점술로 미래를 보던 무당",
      era: "고려시대",
      narrative: "당신은 전생에 신비한 능력으로 사람들의 미래를 점치던 무당이었습니다. 신과 인간 사이를 연결하는 영매 역할을 했으며, 왕실에서도 당신의 점괘를 구했습니다. 세상 사람들과 다른 시각으로 세상을 보았습니다.",
      occupation: "무당 / 점술가",
      occupationDetail: "굿을 하고 점을 봐주며 사람들의 고민을 들어주었습니다.",
      relationships: "세상과 동떨어진 삶을 살았지만, 많은 이들이 당신을 찾아왔습니다.",
      karmaLesson: "직관을 믿되, 현실에도 발을 딛고 살아야 합니다.",
      currentLifeConnection: "직관력이 뛰어나고 영적인 관심이 있습니다."
    },
    "겁재": {
      title: "땅을 개간하던 개척자",
      era: "조선시대 초기",
      narrative: "당신은 전생에 황무지를 개간하여 농지를 만들던 개척자였습니다. 형제들과 함께 땀 흘려 일했으며, 새로운 마을을 세우는 데 기여했습니다. 고집이 세지만 끈질긴 인내로 성과를 이뤘습니다.",
      occupation: "개척 농부",
      occupationDetail: "새로운 땅을 개간하고 마을의 기초를 닦았습니다.",
      relationships: "형제들과 협력하면서도 누가 더 나은지 경쟁했습니다.",
      karmaLesson: "협력할 때 더 큰 성과를 이루며, 경쟁심을 다스려야 합니다.",
      currentLifeConnection: "끈기가 강하고 동료를 소중히 여기며, 새로운 도전을 좋아합니다."
    },
    "상관": {
      title: "사기를 쳐서 재산을 빼앗은 사기꾼",
      era: "조선시대 후기",
      narrative: "당신은 전생에 가짜 풍수로 사람들을 속이던 사기꾼이었습니다. 명당이라며 쓸모없는 땅을 비싸게 팔았고, 묘지 이장을 시키며 큰돈을 챙겼습니다. 결국 사기가 발각되어 관가에 끌려가 곤장을 맞고 귀양을 갔습니다.",
      occupation: "사기꾼 / 가짜 지관",
      occupationDetail: "거짓 풍수 이론으로 사람들의 불안을 이용해 재산을 빼앗았습니다.",
      relationships: "모든 관계가 거짓 위에 세워졌습니다. 진정한 인연은 없었습니다.",
      karmaLesson: "거짓은 결국 드러나며, 신뢰 없이는 아무것도 얻을 수 없음을 배워야 합니다.",
      currentLifeConnection: "관찰력이 뛰어나지만, 이번 생에서는 정직함의 가치를 배우고 있습니다."
    },
    "편재": {
      title: "장터를 누비던 보부상",
      era: "조선시대",
      narrative: "당신은 전생에 전국 장터를 돌며 물건을 파던 보부상이었습니다. 땅의 사람들을 연결하는 역할을 했으며, 어디서든 환영받았습니다. 재물을 모으는 재주가 있었고, 이웃들에게 나누기도 했습니다.",
      occupation: "보부상 / 행상",
      occupationDetail: "지역 특산품을 사고팔며 정보를 전달하는 역할도 했습니다.",
      relationships: "전국에 친구가 있었고, 가는 곳마다 반기는 이들이 있었습니다.",
      karmaLesson: "재물보다 인연이 더 큰 재산임을 잊지 말아야 합니다.",
      currentLifeConnection: "사교적이고 재물 모으기에 재능이 있으며, 인맥이 넓습니다."
    },
    "정재": {
      title: "가문을 일으킨 농업 경영자",
      era: "조선시대 후기",
      narrative: "당신은 전생에 성실함과 근면함으로 가문을 일으킨 농업 경영자였습니다. 대대로 물려받은 땅을 확장하고, 가족들에게 안정된 삶을 제공했습니다. 꾸준한 노력으로 부를 축적했습니다.",
      occupation: "지주 / 농업 경영자",
      occupationDetail: "넓은 농지를 관리하고 소작인들과 협력하여 농사를 지었습니다.",
      relationships: "가족을 사랑하고 자녀 교육에 힘썼으며, 마을에서 존경받았습니다.",
      karmaLesson: "재물은 지키는 것보다 나누는 것이 더 큰 복을 부름을 알아야 합니다.",
      currentLifeConnection: "성실하고 안정을 추구하며, 가족을 최우선으로 생각합니다."
    },
    "편관": {
      title: "백성을 착취한 탐관오리",
      era: "조선시대",
      narrative: "당신은 전생에 지방 수령으로 부임하여 백성들을 수탈한 탐관오리였습니다. 뇌물을 받고 억울한 재판을 했으며, 백성들의 피땀으로 호화로운 삶을 살았습니다. 결국 암행어사에게 적발되어 파직당하고 귀양길에서 객사했습니다.",
      occupation: "탐관오리 / 부패 관리",
      occupationDetail: "세금을 과다 징수하고 뇌물을 받아 치부했습니다.",
      relationships: "권력이 있을 때는 아첨하는 자가 많았지만, 몰락 후에는 아무도 남지 않았습니다.",
      karmaLesson: "권력은 백성을 위해 존재하며, 탐욕은 결국 파멸을 부름을 배워야 합니다.",
      currentLifeConnection: "책임 있는 위치에 오를 기회가 있으며, 이번 생에서는 청렴함을 배우고 있습니다."
    },
    "정인": {
      title: "고서를 수집하던 선비",
      era: "조선시대",
      narrative: "당신은 전생에 오래된 책과 문서를 수집하고 보존하던 선비였습니다. 역사의 기록을 지키는 것이 사명이라 여겼으며, 후세에 전할 귀중한 자료를 남겼습니다. 조용하지만 깊은 학식을 가졌습니다.",
      occupation: "고서 수집가 / 학자",
      occupationDetail: "고서를 수집하고 필사하여 지식을 보존했습니다.",
      relationships: "학문을 공유하는 벗들과 깊은 우정을 나누었습니다.",
      karmaLesson: "과거에만 머물지 말고, 지식을 현재에 적용해야 합니다.",
      currentLifeConnection: "배움을 좋아하고 역사에 관심이 있으며, 신뢰할 수 있습니다."
    },
    "default": {
      title: "마을을 보살피던 촌장",
      era: "조선시대",
      narrative: "당신은 전생에 마을의 어른으로서 사람들을 보살피던 촌장이었습니다. 분쟁을 조정하고, 가뭄에는 기우제를 지내고, 풍년에는 축제를 열었습니다. 모든 이의 이야기를 들어주는 넓은 품을 가졌습니다.",
      occupation: "촌장",
      occupationDetail: "마을의 대소사를 관장하며 공동체를 이끌었습니다.",
      relationships: "모든 마을 사람들을 가족처럼 여겼습니다.",
      karmaLesson: "중심을 잡되, 변화를 두려워하지 말아야 합니다.",
      currentLifeConnection: "안정적이고 신뢰할 수 있으며, 사람들을 포용합니다."
    }
  },
  Metal: {
    "비견": {
      title: "의뢰받은 자를 죽이던 암살자",
      era: "조선시대 중기",
      narrative: "당신은 전생에 돈을 받고 사람을 죽이던 무정한 암살자였습니다. 뛰어난 무예와 냉정함으로 수많은 의뢰를 성공시켰습니다. 하지만 결국 표적으로 삼았던 자의 복수로 비참한 최후를 맞았습니다.",
      occupation: "암살자 / 자객",
      occupationDetail: "정치인, 상인 등 권력자들의 의뢰를 받아 비밀리에 일을 처리했습니다.",
      relationships: "신뢰할 수 있는 사람이 없었습니다. 모든 것이 거래였습니다.",
      karmaLesson: "생명의 소중함과 업보의 무서움을 배워야 합니다.",
      currentLifeConnection: "결단력이 있고 냉철하지만, 이번 생에서는 생명을 소중히 여기는 법을 배우고 있습니다."
    },
    "상관": {
      title: "통쾌한 언변의 판소리꾼",
      era: "조선시대 후기",
      narrative: "당신은 전생에 전국을 돌며 판소리를 부르던 광대였습니다. 날카로운 풍자와 통쾌한 언변으로 양반들도 웃고 울게 만들었습니다. 권력을 비판하는 내용으로 곤욕을 치르기도 했지만, 민중의 사랑을 받았습니다.",
      occupation: "판소리꾼 / 광대",
      occupationDetail: "춘향가, 흥보가 등을 불렀으며 즉흥 풍자극도 펼쳤습니다.",
      relationships: "동료 광대들과 함께 다니며 우정을 나누었습니다. 연인과의 이별이 많았습니다.",
      karmaLesson: "날카로운 비판도 건설적이어야 하며, 상처 주는 말은 삼가야 합니다.",
      currentLifeConnection: "언변이 뛰어나고 예술적 재능이 있으며, 불의에 민감합니다."
    },
    "정관": {
      title: "원칙을 지킨 사헌부 관리",
      era: "조선시대",
      narrative: "당신은 전생에 사헌부에서 관리들의 비리를 감찰하던 관리였습니다. 권력자들도 당신 앞에서는 몸을 사렸습니다. 원칙에는 타협이 없었고, 그로 인해 좌천되기도 했지만 끝까지 소신을 지켰습니다.",
      occupation: "사헌부 관리 / 감찰관",
      occupationDetail: "관리들의 비리를 조사하고 탄핵하는 역할을 했습니다.",
      relationships: "가족에게는 다정했지만 공적인 자리에서는 엄격했습니다.",
      karmaLesson: "정의도 자비와 함께해야 하며, 때로는 용서가 더 큰 힘임을 배워야 합니다.",
      currentLifeConnection: "정의감이 강하고 원칙적이며, 불의를 참지 못합니다."
    },
    "정인": {
      title: "경전을 연구한 승려",
      era: "고려시대",
      narrative: "당신은 전생에 깊은 산속 사찰에서 경전을 연구하던 승려였습니다. 세속을 떠나 진리를 탐구했으며, 당신이 쓴 주석서는 후대 승려들에게 큰 가르침이 되었습니다. 깨달음을 위해 평생을 수행에 바쳤습니다.",
      occupation: "승려 / 학승",
      occupationDetail: "경전을 번역하고 주석을 달며 불교 교리를 연구했습니다.",
      relationships: "속세의 인연을 끊었지만, 제자들에게는 스승이자 아버지 같은 존재였습니다.",
      karmaLesson: "깨달음은 경전 속에만 있지 않고, 일상 속에도 있음을 알아야 합니다.",
      currentLifeConnection: "학구적이고 깊이 있는 사고를 하며, 정신적 성장을 추구합니다."
    },
    "겁재": {
      title: "질투심에 동료를 해친 무사",
      era: "조선시대",
      narrative: "당신은 전생에 뛰어난 검술을 가진 무사였으나, 질투심에 눈이 멀었습니다. 자신보다 뛰어난 동료를 시기하여 비겁한 방법으로 해쳤습니다. 그 죄책감으로 평생을 고통받다 자결로 생을 마감했습니다.",
      occupation: "무사 / 살인자",
      occupationDetail: "무관으로 일했으나, 질투로 인해 동료를 해치는 죄를 저질렀습니다.",
      relationships: "경쟁자를 동료가 아닌 적으로 보았습니다. 진정한 우정을 알지 못했습니다.",
      karmaLesson: "질투는 자신을 먼저 해친다는 것을 배워야 합니다.",
      currentLifeConnection: "경쟁심이 강하지만, 이번 생에서는 건강한 경쟁의 의미를 배우고 있습니다."
    },
    "식신": {
      title: "악기를 만들던 장인",
      era: "조선시대",
      narrative: "당신은 전생에 가야금, 거문고 등 전통 악기를 만들던 장인이었습니다. 정교한 손놀림으로 아름다운 소리를 내는 악기를 제작했으며, 당신의 악기는 왕실에서도 쓰였습니다. 예술과 기술의 완벽한 조화를 추구했습니다.",
      occupation: "악기 장인",
      occupationDetail: "전통 악기를 제작하여 악사들과 왕실에 공급했습니다.",
      relationships: "음악가들과 교류하며 영감을 주고받았습니다.",
      karmaLesson: "완벽함을 추구하되, 과정을 즐기는 여유도 가져야 합니다.",
      currentLifeConnection: "손재주가 뛰어나고 예술적 감각이 있으며, 디테일에 강합니다."
    },
    "편재": {
      title: "광부들을 착취한 광산 주인",
      era: "조선시대 후기",
      narrative: "당신은 전생에 광산을 운영하며 광부들을 착취한 악덕 사업가였습니다. 위험한 갱도에서 일하게 하면서도 품삯을 제대로 주지 않았습니다. 광산 붕괴로 많은 광부가 목숨을 잃었지만, 보상은 커녕 책임을 회피했습니다.",
      occupation: "악덕 광산주",
      occupationDetail: "광부들의 안전을 무시하고 이익만을 추구했습니다.",
      relationships: "사람을 도구로만 보았습니다. 결국 모두에게 원망을 샀습니다.",
      karmaLesson: "탐욕이 불러온 업보의 무거움을 알아야 합니다. 사람이 재산보다 소중합니다.",
      currentLifeConnection: "사업 감각이 있지만, 이번 생에서는 정당한 방법으로 부를 쌓는 법을 배우고 있습니다."
    },
    "정재": {
      title: "금은방을 운영하던 세공사",
      era: "조선시대",
      narrative: "당신은 전생에 금과 은으로 아름다운 장신구를 만들던 세공사였습니다. 섬세한 손재주로 귀족들의 사랑을 받았으며, 정직한 거래로 신뢰를 얻었습니다. 꾸준한 노력으로 가업을 번창시켰습니다.",
      occupation: "금은 세공사",
      occupationDetail: "금과 은으로 비녀, 노리개, 반지 등을 제작했습니다.",
      relationships: "가족과 함께 가업을 이어갔으며, 제자들에게 기술을 전수했습니다.",
      karmaLesson: "성실함과 정직함이 가장 큰 재산임을 잊지 말아야 합니다.",
      currentLifeConnection: "꼼꼼하고 성실하며, 꾸준한 노력으로 성과를 이룹니다."
    },
    "편관": {
      title: "법을 집행하던 포도대장",
      era: "조선시대",
      narrative: "당신은 전생에 도적을 잡고 치안을 유지하던 포도대장이었습니다. 엄격하고 공정한 법 집행으로 백성들의 존경을 받았습니다. 강한 자에게 강하고 약한 자에게 약하여 진정한 정의를 실현했습니다.",
      occupation: "포도대장 / 형리",
      occupationDetail: "도적을 추적하고 잡아들이며 치안을 담당했습니다.",
      relationships: "부하들의 충성을 받았으며, 가족에게는 엄하지만 사랑이 깊었습니다.",
      karmaLesson: "정의도 인정과 함께해야 하며, 단호함과 자비의 균형이 필요합니다.",
      currentLifeConnection: "정의감이 강하고 리더십이 있으며, 원칙을 중시합니다."
    },
    "편인": {
      title: "미래를 점치던 역술가",
      era: "조선시대",
      narrative: "당신은 전생에 사주와 관상으로 사람들의 운명을 점치던 역술가였습니다. 보이지 않는 세계를 읽는 특별한 능력이 있었으며, 많은 이들이 당신의 조언을 구했습니다. 세상을 다른 시각으로 바라보았습니다.",
      occupation: "역술가 / 관상가",
      occupationDetail: "사주팔자와 관상을 보고 인생의 길흉을 점쳤습니다.",
      relationships: "많은 이들이 찾아왔지만, 마음을 터놓는 친구는 적었습니다.",
      karmaLesson: "미래를 아는 것보다 현재를 잘 사는 것이 중요함을 알아야 합니다.",
      currentLifeConnection: "직관력이 뛰어나고 분석적이며, 사람을 꿰뚫어 봅니다."
    },
    "default": {
      title: "철을 다루던 광산 감독",
      era: "조선시대",
      narrative: "당신은 전생에 광산에서 철을 캐고 제련하던 감독이었습니다. 조직을 체계적으로 관리했으며, 안전을 최우선으로 생각했습니다. 당신이 관리한 광산은 사고가 적기로 유명했습니다.",
      occupation: "광산 감독",
      occupationDetail: "광부들을 지휘하고 철광석 생산을 관리했습니다.",
      relationships: "광부들에게 엄하지만 공정한 상관이었습니다.",
      karmaLesson: "효율도 중요하지만 사람을 먼저 생각해야 합니다.",
      currentLifeConnection: "체계적이고 조직적이며, 전문성을 중시합니다."
    }
  },
  Water: {
    "비견": {
      title: "배를 침몰시킨 해적 두목",
      era: "고려시대",
      narrative: "당신은 전생에 바다를 지배하던 해적 두목이었습니다. 상선을 약탈하고 선원들을 바다에 빠뜨렸습니다. 자유를 외쳤지만, 실상은 무고한 생명을 앗아간 악인이었습니다. 결국 관군의 토벌로 바다에서 최후를 맞았습니다.",
      occupation: "해적 두목",
      occupationDetail: "무장 선박을 이끌고 상선을 습격하여 재물을 약탈했습니다.",
      relationships: "배신과 폭력으로 부하들을 다스렸습니다. 충성이 아닌 공포로 지배했습니다.",
      karmaLesson: "자유에도 책임이 따르며, 타인의 생명을 빼앗은 업보는 무거움을 배워야 합니다.",
      currentLifeConnection: "자유를 추구하지만, 이번 생에서는 올바른 방법으로 살아가는 법을 배우고 있습니다."
    },
    "식신": {
      title: "이야기를 전하던 전기수",
      era: "조선시대 후기",
      narrative: "당신은 전생에 마을을 돌며 이야기를 들려주던 전기수였습니다. 삼국지, 수호지 등 중국 소설을 구연했으며, 당신의 이야기에 사람들이 밤새 귀를 기울였습니다. 이야기 속에서 사람들에게 꿈과 희망을 주었습니다.",
      occupation: "전기수 / 이야기꾼",
      occupationDetail: "시장이나 마을에서 소설을 구연하며 돈을 받았습니다.",
      relationships: "정해진 곳 없이 떠돌았지만, 가는 곳마다 친구가 생겼습니다.",
      karmaLesson: "이야기는 힘이 있으니, 그 힘을 좋은 방향으로 써야 합니다.",
      currentLifeConnection: "소통 능력이 뛰어나고, 사람들을 즐겁게 해주는 재능이 있습니다."
    },
    "편재": {
      title: "포구를 장악한 객주",
      era: "조선시대",
      narrative: "당신은 전생에 포구에서 물건의 거래를 중개하던 객주였습니다. 정보력과 협상력으로 상인들 사이에서 막대한 영향력을 가졌습니다. 재물을 모으는 데 탁월했지만, 나누는 것도 아끼지 않았습니다.",
      occupation: "객주 / 중개상",
      occupationDetail: "물건의 보관, 운송, 판매를 중개하며 수수료를 받았습니다.",
      relationships: "많은 상인들과 교류했으며, 신용을 무엇보다 중시했습니다.",
      karmaLesson: "재물보다 사람 사이의 신뢰가 더 큰 재산임을 알아야 합니다.",
      currentLifeConnection: "재테크에 관심이 많고, 기회를 포착하는 눈이 있습니다."
    },
    "편인": {
      title: "별을 읽던 천문학자",
      era: "조선시대",
      narrative: "당신은 전생에 관상감에서 별을 관측하던 천문학자였습니다. 밤하늘의 별자리를 읽어 길흉을 점치고, 달력을 만드는 일을 했습니다. 보통 사람들이 보지 못하는 것을 보는 신비한 능력이 있었습니다.",
      occupation: "관상감 천문학자",
      occupationDetail: "천체를 관측하고 일식, 월식을 예측하며 달력을 제작했습니다.",
      relationships: "은둔하는 성격으로 교류가 적었지만, 깊이 있는 관계를 형성했습니다.",
      karmaLesson: "하늘의 이치도 중요하지만, 땅 위의 삶도 소중함을 알아야 합니다.",
      currentLifeConnection: "통찰력이 뛰어나고, 보이지 않는 것을 감지하는 능력이 있습니다."
    },
    "겁재": {
      title: "동료를 물에 빠뜨린 배신자",
      era: "조선시대",
      narrative: "당신은 전생에 어부였으나, 탐욕에 눈이 멀어 동료를 바다에 빠뜨리고 그의 몫을 차지한 배신자였습니다. 죄책감에 시달리다 악몽에 시달리며 미쳐갔고, 결국 스스로 바다에 뛰어들어 생을 마감했습니다.",
      occupation: "배신자 / 살인자",
      occupationDetail: "작은 탐욕을 위해 친구를 죽이는 죄를 저질렀습니다.",
      relationships: "친구마저 배신했습니다. 그 후로 아무도 믿지 못하고 믿지 않게 되었습니다.",
      karmaLesson: "배신의 업보는 무거우며, 양심의 가책에서 벗어날 수 없다는 것을 배워야 합니다.",
      currentLifeConnection: "경쟁심이 있지만, 이번 생에서는 신뢰와 우정의 가치를 배우고 있습니다."
    },
    "상관": {
      title: "거짓 소문으로 마을을 파괴한 입놀이꾼",
      era: "조선시대",
      narrative: "당신은 전생에 거짓 소문을 퍼뜨리며 마을을 혼란에 빠뜨린 입방아꾼이었습니다. 시기와 질투로 무고한 여인을 마녀로 몰아 죽게 했고, 이웃 간의 신뢰를 무너뜨렸습니다. 결국 진실이 밝혀져 마을에서 쫓겨나 외롭게 죽었습니다.",
      occupation: "거짓말쟁이 / 모함꾼",
      occupationDetail: "악의적인 소문으로 사람들 사이에 갈등을 일으키고 이익을 취했습니다.",
      relationships: "모든 관계를 파괴했습니다. 말년에는 아무도 곁에 없었습니다.",
      karmaLesson: "말은 칼보다 날카롭고, 거짓은 결국 자신에게 돌아온다는 것을 배워야 합니다.",
      currentLifeConnection: "소통 능력이 있지만, 이번 생에서는 말의 무게를 알고 진실되게 살아가는 법을 배우고 있습니다."
    },
    "정재": {
      title: "염전을 일군 실업가",
      era: "조선시대",
      narrative: "당신은 전생에 바닷가에서 염전을 일군 실업가였습니다. 소금은 백금이라 불릴 만큼 귀했고, 당신은 성실한 노력으로 큰 부를 이뤘습니다. 꾸준함과 인내로 성공을 거뒀습니다.",
      occupation: "염전 경영자",
      occupationDetail: "바닷물을 증발시켜 소금을 만들고 전국에 유통했습니다.",
      relationships: "가족을 사랑하고 일꾼들을 공정하게 대했습니다.",
      karmaLesson: "재물은 성실함에서 나오며, 꾸준한 노력이 가장 큰 자산입니다.",
      currentLifeConnection: "성실하고 꾸준하며, 장기적인 안목으로 재물을 모읍니다."
    },
    "정관": {
      title: "세금을 관리하던 호조 관리",
      era: "조선시대",
      narrative: "당신은 전생에 호조에서 나라의 재정과 세금을 관리하던 관리였습니다. 백성들의 부담을 줄이면서도 국고를 충실히 하는 균형을 찾았습니다. 공정하고 청렴하여 신뢰를 받았습니다.",
      occupation: "호조 관리",
      occupationDetail: "세금 징수와 국가 재정 운영을 담당했습니다.",
      relationships: "동료들의 존경을 받았으며, 가족에게 헌신적이었습니다.",
      karmaLesson: "공과 사를 구분하되, 인정도 잃지 말아야 합니다.",
      currentLifeConnection: "책임감이 강하고 공정하며, 신뢰할 수 있는 사람입니다."
    },
    "정인": {
      title: "의서를 편찬하던 의관",
      era: "조선시대",
      narrative: "당신은 전생에 의술을 연구하고 의서를 편찬하던 의관이었습니다. 많은 환자들을 치료하며 경험을 쌓았고, 그 지식을 책으로 남겨 후대에 전했습니다. 학문과 실천을 겸비한 인물이었습니다.",
      occupation: "의관 / 의학자",
      occupationDetail: "환자를 치료하고 약재를 연구하며 의서를 편찬했습니다.",
      relationships: "제자들에게 의술을 전수하며 스승이자 아버지 같은 존재였습니다.",
      karmaLesson: "배움은 나누기 위한 것이며, 지식은 실천으로 완성됩니다.",
      currentLifeConnection: "배움을 좋아하고 지식을 나누는 것에 보람을 느낍니다."
    },
    "편관": {
      title: "포로들을 학대한 잔혹한 장수",
      era: "조선시대",
      narrative: "당신은 전생에 수군 장수였으나, 잡은 포로들을 잔인하게 학대하고 처형한 잔혹한 인물이었습니다. 공포로 다스렸고, 부하들조차 두려워했습니다. 결국 부하의 반란으로 배 위에서 비참한 최후를 맞았습니다.",
      occupation: "잔혹한 장수",
      occupationDetail: "적을 잔인하게 다루어 악명이 높았습니다. 공포의 대상이었습니다.",
      relationships: "공포로 다스렸기에 진심으로 따르는 자가 없었습니다.",
      karmaLesson: "힘은 약자를 보호하기 위해 있으며, 권위는 책임과 함께합니다.",
      currentLifeConnection: "리더십이 있고 책임감이 강하며, 위기에서 빛을 발합니다."
    },
    "default": {
      title: "물길을 다스리던 수리 기술자",
      era: "조선시대",
      narrative: "당신은 전생에 하천을 정비하고 둑을 쌓던 수리 기술자였습니다. 홍수를 막고 농사에 필요한 물을 대는 중요한 일을 했습니다. 물의 흐름을 읽는 능력이 탁월했습니다.",
      occupation: "수리 기술자",
      occupationDetail: "보와 수로를 만들어 물을 다스렸습니다.",
      relationships: "마을 사람들의 존경을 받았으며, 기술을 제자들에게 전수했습니다.",
      karmaLesson: "흐르는 물처럼 유연하게, 막힘 없이 살아야 합니다.",
      currentLifeConnection: "유연하고 적응력이 뛰어나며, 지혜롭습니다."
    }
  }
};

// ============================================================
// 띠별운세 (Zodiac Animal Daily Fortune)
// ============================================================

const zodiacAnimalDailyFortunes: Record<ZodiacAnimal, {
  overall: string[];
  love: string[];
  career: string[];
  health: string[];
  wealth: string[];
}> = {
  rat: {
    overall: ["오늘은 새로운 아이디어가 넘치는 날입니다. 적극적으로 행동하세요.", "주변의 도움이 기대되는 날입니다. 인연을 소중히 하세요.", "영리한 판단력이 빛을 발하는 하루입니다."],
    love: ["솔직한 감정 표현이 관계를 더욱 깊게 만듭니다.", "예상치 못한 좋은 만남이 있을 수 있습니다.", "상대방의 마음을 세심하게 살펴보세요."],
    career: ["빠른 판단력으로 좋은 성과를 낼 수 있습니다.", "팀워크를 통해 큰 결과를 만들어내는 날입니다.", "새로운 프로젝트 착수에 좋은 기운이 흐릅니다."],
    health: ["충분한 수분 섭취로 컨디션을 유지하세요.", "무리한 야간 활동은 삼가는 것이 좋습니다.", "소화기 건강에 신경 쓰는 하루입니다."],
    wealth: ["소액 투자에서 좋은 결과가 기대됩니다.", "충동구매를 자제하면 재물이 쌓입니다.", "예상치 못한 수입이 생길 수 있습니다."]
  },
  ox: {
    overall: ["꾸준함이 보상받는 날입니다. 묵묵히 나아가세요.", "안정적인 기운이 흐르는 하루입니다.", "성실한 노력이 결실을 맺는 시기입니다."],
    love: ["진심 어린 행동이 상대의 마음을 움직입니다.", "오래된 인연에서 새로운 감정이 피어납니다.", "안정적인 관계를 더욱 단단하게 만드는 날입니다."],
    career: ["꼼꼼한 업무 처리로 신뢰를 얻는 날입니다.", "장기 프로젝트에 집중하면 좋은 결과가 옵니다.", "상사나 선배의 인정을 받을 수 있습니다."],
    health: ["규칙적인 식사가 건강의 열쇠입니다.", "과로를 피하고 충분한 휴식을 취하세요.", "관절 건강에 주의를 기울이세요."],
    wealth: ["안정적인 저축이 최선의 선택입니다.", "부동산 관련 정보에 귀 기울여볼 만합니다.", "지출을 줄이면 재물이 자연스럽게 쌓입니다."]
  },
  tiger: {
    overall: ["용감하게 도전하는 날입니다. 두려움을 내려놓으세요.", "강한 에너지가 넘치는 하루입니다. 이것을 선하게 사용하세요.", "리더십이 빛나는 날입니다."],
    love: ["당당한 매력이 상대를 끌어당깁니다.", "진지한 대화로 관계의 깊이를 더하세요.", "새로운 설렘이 찾아올 수 있는 날입니다."],
    career: ["대담한 제안이 긍정적인 반응을 얻습니다.", "도전적인 업무에서 탁월한 능력을 발휘합니다.", "리더 역할을 맡으면 빛을 발합니다."],
    health: ["과도한 활동은 부상으로 이어질 수 있습니다.", "에너지를 적절히 분배하여 사용하세요.", "스트레칭으로 근육을 풀어주세요."],
    wealth: ["과감한 투자가 좋은 결과를 가져올 수 있습니다.", "충동적인 지출은 나중에 후회할 수 있습니다.", "새로운 수입원을 모색하기 좋은 날입니다."]
  },
  rabbit: {
    overall: ["온화한 기운이 감도는 평화로운 하루입니다.", "예술적 감수성이 빛나는 날입니다.", "섬세한 배려가 좋은 결과를 만듭니다."],
    love: ["부드러운 말 한마디가 상대의 마음을 녹입니다.", "로맨틱한 분위기를 만들어보세요.", "오래된 관계에 따뜻한 온기를 불어넣으세요."],
    career: ["창의적인 아이디어가 주목받는 날입니다.", "섬세한 작업에서 뛰어난 성과를 냅니다.", "인간관계에서 좋은 평판을 얻는 하루입니다."],
    health: ["신경이 예민해질 수 있으니 마음을 편안히 하세요.", "아름다운 자연 속 산책이 도움됩니다.", "과식보다 소식이 건강에 좋습니다."],
    wealth: ["소소한 즐거움에 투자하는 것이 행복입니다.", "꼼꼼한 가계부 관리가 빛을 발합니다.", "미술품이나 문화 관련 투자를 고려해볼 만합니다."]
  },
  dragon: {
    overall: ["활기차고 역동적인 하루가 펼쳐집니다.", "카리스마가 넘치는 날입니다. 자신감을 가지세요.", "큰 꿈을 향해 나아가기 좋은 시기입니다."],
    love: ["넘치는 매력으로 상대를 사로잡는 날입니다.", "열정적인 사랑이 꽃피우는 시기입니다.", "자신감 넘치는 행동이 좋은 결과를 가져옵니다."],
    career: ["야망이 현실이 되는 날입니다. 적극적으로 나서세요.", "큰 프로젝트나 계획을 발표하기 좋은 날입니다.", "주변의 신뢰와 지지를 받는 하루입니다."],
    health: ["과욕이 건강을 해칠 수 있습니다. 적당히 쉬세요.", "활동적인 운동이 잘 맞는 날입니다.", "심신의 균형을 유지하는 것이 중요합니다."],
    wealth: ["대담한 투자 결정을 내리기 좋은 시기입니다.", "귀인의 도움으로 예상치 못한 재물이 생길 수 있습니다.", "새로운 사업 기회를 놓치지 마세요."]
  },
  snake: {
    overall: ["지혜롭고 신중한 하루를 보내세요.", "직관이 뛰어난 날입니다. 내면의 소리를 따르세요.", "깊은 통찰력으로 문제를 해결하는 날입니다."],
    love: ["신비로운 매력으로 상대를 끌어당깁니다.", "깊이 있는 대화가 관계를 발전시킵니다.", "감정을 조심스럽게 표현하는 날입니다."],
    career: ["전략적인 접근이 좋은 결과를 가져옵니다.", "정보 수집과 분석에 뛰어난 날입니다.", "숨겨진 기회를 발견할 수 있는 시기입니다."],
    health: ["소화기 건강에 주의를 기울이세요.", "규칙적인 요가나 명상이 도움됩니다.", "신경계 건강을 위해 충분히 쉬세요."],
    wealth: ["정보를 기반으로 한 투자가 유리합니다.", "섣불리 움직이지 말고 기회를 기다리세요.", "숨겨진 재원을 찾아내는 날입니다."]
  },
  horse: {
    overall: ["자유롭고 활기찬 하루입니다. 마음껏 달리세요.", "적극적인 활동이 좋은 결과를 낳는 날입니다.", "열정이 넘치는 날입니다. 이 에너지를 활용하세요."],
    love: ["솔직하고 열정적인 감정 표현이 좋습니다.", "새로운 만남에서 운명적인 인연을 만날 수 있습니다.", "활동적인 데이트가 관계를 더욱 돈독하게 합니다."],
    career: ["빠른 행동력으로 경쟁에서 앞서나갑니다.", "새로운 환경에서의 적응력이 돋보이는 날입니다.", "직감을 믿고 결단력 있게 행동하세요."],
    health: ["과도한 활동 후 충분한 휴식이 필요합니다.", "다리와 발 건강에 주의를 기울이세요.", "규칙적인 운동으로 에너지를 발산하세요."],
    wealth: ["빠른 결정이 재물을 가져다줄 수 있습니다.", "지나친 속도감은 손실로 이어질 수 있습니다.", "단기 투자에서 좋은 성과가 기대됩니다."]
  },
  sheep: {
    overall: ["온화하고 평화로운 기운이 감도는 날입니다.", "예술과 감성이 빛나는 하루입니다.", "배려와 공감이 좋은 인연을 만들어냅니다."],
    love: ["섬세한 감수성으로 상대의 마음을 이해합니다.", "함께하는 시간이 관계를 더욱 깊게 만듭니다.", "낭만적인 표현이 사랑을 키웁니다."],
    career: ["협력과 팀워크가 빛나는 날입니다.", "창의적인 작업에서 두각을 나타냅니다.", "대인 관계에서 좋은 평판을 쌓는 날입니다."],
    health: ["정서적 안정이 건강의 열쇠입니다.", "위장 건강에 주의를 기울이세요.", "아름다운 것을 감상하는 것이 심신에 도움됩니다."],
    wealth: ["감성적인 소비보다는 합리적인 지출을 하세요.", "예술이나 문화 관련 투자가 좋을 수 있습니다.", "가족과 함께하는 데 투자하는 날입니다."]
  },
  monkey: {
    overall: ["재치와 유머가 넘치는 활기찬 하루입니다.", "다재다능한 능력이 빛나는 날입니다.", "새로운 시도와 변화를 두려워하지 마세요."],
    love: ["유머 감각이 상대의 마음을 사로잡습니다.", "장난스러운 표현이 사랑스럽게 보입니다.", "다양한 방식으로 애정을 표현해보세요."],
    career: ["기발한 아이디어로 주목받는 날입니다.", "멀티태스킹 능력이 돋보이는 하루입니다.", "변화와 새로운 도전에서 기회를 잡으세요."],
    health: ["과도한 스트레스를 주의하세요.", "규칙적인 스트레칭이 도움됩니다.", "적당한 휴식과 활동을 균형 있게 유지하세요."],
    wealth: ["영리한 투자 판단이 빛을 발합니다.", "다양한 수입원을 개발하기 좋은 날입니다.", "정보를 잘 활용하면 이익을 얻을 수 있습니다."]
  },
  rooster: {
    overall: ["성실하고 완벽한 하루를 추구하는 날입니다.", "세심한 주의력이 빛나는 시기입니다.", "원칙을 지키며 나아가면 좋은 결과가 옵니다."],
    love: ["직접적인 감정 표현이 효과적입니다.", "완벽주의를 내려놓고 상대를 있는 그대로 받아들이세요.", "신뢰를 쌓는 것이 사랑의 기반입니다."],
    career: ["세부 사항에 집중하면 탁월한 성과를 냅니다.", "비판적인 시각이 오히려 장점이 되는 날입니다.", "완벽한 업무 처리로 인정받는 하루입니다."],
    health: ["스트레스 관리가 무엇보다 중요합니다.", "피부와 폐 건강에 주의를 기울이세요.", "규칙적인 생활 패턴이 건강을 지킵니다."],
    wealth: ["계획적인 재정 관리가 빛을 발합니다.", "불필요한 지출을 줄이는 날입니다.", "안정적인 투자 상품이 적합합니다."]
  },
  dog: {
    overall: ["의리와 정직이 빛나는 하루입니다.", "신뢰할 수 있는 사람들과 함께하는 날입니다.", "봉사와 배려로 주변을 밝히는 시기입니다."],
    love: ["진심 어린 사랑이 통하는 날입니다.", "오래된 인연을 소중히 여기세요.", "헌신적인 모습이 상대의 마음을 움직입니다."],
    career: ["팀을 위해 헌신하는 모습이 인정받습니다.", "정직한 의사소통이 좋은 결과를 낳습니다.", "신뢰를 바탕으로 한 협력이 빛나는 날입니다."],
    health: ["불안함을 내려놓고 마음을 편안히 하세요.", "규칙적인 운동으로 체력을 유지하세요.", "소화기 건강에 주의를 기울이세요."],
    wealth: ["신뢰할 수 있는 파트너와의 재테크가 유리합니다.", "지나친 걱정보다는 행동으로 옮기세요.", "안정적인 수익을 추구하는 것이 좋습니다."]
  },
  pig: {
    overall: ["풍요롭고 관대한 기운이 넘치는 날입니다.", "행운이 따르는 하루입니다. 긍정적으로 생각하세요.", "진실하고 선한 마음이 복을 불러옵니다."],
    love: ["넉넉한 마음으로 상대를 품어주세요.", "진실한 사랑이 결실을 맺는 날입니다.", "사랑에 대한 기대감이 높아지는 시기입니다."],
    career: ["낙천적인 태도가 주변에 활력을 줍니다.", "협력적인 자세로 좋은 관계를 만들어가세요.", "오랫동안 준비해온 일이 빛을 발할 수 있습니다."],
    health: ["과식을 주의하고 적당히 먹는 날입니다.", "유산소 운동으로 순환계를 강화하세요.", "긍정적인 마음이 최고의 건강 비결입니다."],
    wealth: ["관대한 소비는 때로 복으로 돌아옵니다.", "큰 재물보다는 소소한 행복에 투자하세요.", "예상치 못한 선물이나 이익이 생길 수 있습니다."]
  }
};

export function getZodiacAnimalFortune(zodiac: ZodiacAnimal, birthDate: string): {
  zodiac: ZodiacAnimal;
  korean: string;
  overall: string;
  love: string;
  career: string;
  health: string;
  wealth: string;
  luckyNumber: number;
  luckyColor: string;
} {
  const today = new Date();
  const dateString = today.toISOString().split('T')[0];
  const seed = simpleHash(zodiac + dateString + birthDate);
  
  const zodiacKorean: Record<ZodiacAnimal, string> = {
    rat: "쥐띠", ox: "소띠", tiger: "호랑이띠", rabbit: "토끼띠",
    dragon: "용띠", snake: "뱀띠", horse: "말띠", sheep: "양띠",
    monkey: "원숭이띠", rooster: "닭띠", dog: "개띠", pig: "돼지띠"
  };
  
  const zodiacLuckyColors: Record<ZodiacAnimal, string[]> = {
    rat: ["남색", "검정", "파랑"], ox: ["노랑", "갈색", "베이지"],
    tiger: ["주황", "흰색", "회색"], rabbit: ["분홍", "보라", "파랑"],
    dragon: ["금색", "황금", "빨강"], snake: ["빨강", "검정", "노랑"],
    horse: ["주황", "흰색", "초록"], sheep: ["초록", "빨강", "자주"],
    monkey: ["흰색", "금색", "파랑"], rooster: ["금색", "갈색", "노랑"],
    dog: ["갈색", "빨강", "초록"], pig: ["노랑", "회색", "갈색"]
  };
  
  const fortunes = zodiacAnimalDailyFortunes[zodiac];
  const colors = zodiacLuckyColors[zodiac];
  
  return {
    zodiac,
    korean: zodiacKorean[zodiac],
    overall: fortunes.overall[seed % fortunes.overall.length],
    love: fortunes.love[(seed >> 2) % fortunes.love.length],
    career: fortunes.career[(seed >> 4) % fortunes.career.length],
    health: fortunes.health[(seed >> 6) % fortunes.health.length],
    wealth: fortunes.wealth[(seed >> 8) % fortunes.wealth.length],
    luckyNumber: (seed % 9) + 1,
    luckyColor: colors[seed % colors.length]
  };
}

// ============================================================
// 별자리운세 (Western Zodiac / Star Sign Daily Fortune)
// ============================================================

type StarSign = "Aries" | "Taurus" | "Gemini" | "Cancer" | "Leo" | "Virgo" | "Libra" | "Scorpio" | "Sagittarius" | "Capricorn" | "Aquarius" | "Pisces";

export function getWesternZodiacSign(birthDate: string): { sign: StarSign; korean: string; dateRange: string; symbol: string } {
  const date = new Date(birthDate);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return { sign: "Aries", korean: "양자리", dateRange: "3/21~4/19", symbol: "♈" };
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return { sign: "Taurus", korean: "황소자리", dateRange: "4/20~5/20", symbol: "♉" };
  if ((month === 5 && day >= 21) || (month === 6 && day <= 21)) return { sign: "Gemini", korean: "쌍둥이자리", dateRange: "5/21~6/21", symbol: "♊" };
  if ((month === 6 && day >= 22) || (month === 7 && day <= 22)) return { sign: "Cancer", korean: "게자리", dateRange: "6/22~7/22", symbol: "♋" };
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return { sign: "Leo", korean: "사자자리", dateRange: "7/23~8/22", symbol: "♌" };
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return { sign: "Virgo", korean: "처녀자리", dateRange: "8/23~9/22", symbol: "♍" };
  if ((month === 9 && day >= 23) || (month === 10 && day <= 23)) return { sign: "Libra", korean: "천칭자리", dateRange: "9/23~10/23", symbol: "♎" };
  if ((month === 10 && day >= 24) || (month === 11 && day <= 22)) return { sign: "Scorpio", korean: "전갈자리", dateRange: "10/24~11/22", symbol: "♏" };
  if ((month === 11 && day >= 23) || (month === 12 && day <= 21)) return { sign: "Sagittarius", korean: "사수자리", dateRange: "11/23~12/21", symbol: "♐" };
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return { sign: "Capricorn", korean: "염소자리", dateRange: "12/22~1/19", symbol: "♑" };
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return { sign: "Aquarius", korean: "물병자리", dateRange: "1/20~2/18", symbol: "♒" };
  return { sign: "Pisces", korean: "물고기자리", dateRange: "2/19~3/20", symbol: "♓" };
}

const starSignDailyFortunes: Record<StarSign, {
  overall: string[];
  love: string[];
  career: string[];
  health: string[];
  wealth: string[];
  luckyColors: string[];
}> = {
  Aries: {
    overall: ["강렬한 에너지가 넘치는 하루입니다. 열정을 불사르세요.", "새로운 도전을 시작하기에 최적의 날입니다.", "결단력이 빛나는 날, 망설이지 말고 행동하세요."],
    love: ["열정적인 고백이 통하는 날입니다.", "당당한 자신감이 매력으로 보입니다.", "새로운 만남에서 강한 끌림을 느낄 수 있습니다."],
    career: ["선도적인 역할에서 두각을 나타냅니다.", "경쟁에서 앞서나가는 날입니다. 자신감을 가지세요.", "새 아이디어 제안이 좋은 반응을 얻습니다."],
    health: ["근육과 머리 건강에 주의하세요.", "과도한 활동으로 무리하지 않도록 조심하세요.", "에너지 넘치는 운동이 잘 어울리는 날입니다."],
    wealth: ["과감한 결정이 이익을 가져올 수 있습니다.", "충동구매는 나중에 후회할 수 있습니다.", "투자 타이밍을 잘 보는 날입니다."],
    luckyColors: ["빨강", "주황", "금색"]
  },
  Taurus: {
    overall: ["편안하고 안정적인 하루입니다. 여유를 즐기세요.", "감각적인 즐거움을 찾는 날입니다.", "꾸준함이 빛나는 안정적인 하루입니다."],
    love: ["감성적인 표현이 사랑을 키웁니다.", "편안하고 따뜻한 분위기가 좋습니다.", "오랜 인연이 더욱 깊어지는 날입니다."],
    career: ["성실하고 꾸준한 작업이 인정받습니다.", "실용적인 아이디어가 빛나는 날입니다.", "안정적인 성과를 만들어내는 하루입니다."],
    health: ["목과 목소리 건강에 주의하세요.", "맛있는 음식을 즐기되 과식은 삼가세요.", "산책 등 가벼운 활동이 적합합니다."],
    wealth: ["안정적인 저축과 투자가 최선입니다.", "사치품 소비보다는 실용적인 지출을 하세요.", "장기 투자에 좋은 기운이 흐릅니다."],
    luckyColors: ["초록", "분홍", "흰색"]
  },
  Gemini: {
    overall: ["활발한 소통과 교류가 빛나는 날입니다.", "다양한 정보와 아이디어가 솟아나는 하루입니다.", "유연한 사고가 좋은 결과를 가져옵니다."],
    love: ["재치 있는 대화가 상대를 사로잡습니다.", "새로운 만남에서 좋은 인연을 만날 수 있습니다.", "솔직한 감정 표현이 관계를 발전시킵니다."],
    career: ["소통과 협력에서 뛰어난 성과를 냅니다.", "멀티태스킹 능력이 빛나는 하루입니다.", "새로운 정보와 지식 습득이 유리합니다."],
    health: ["폐와 신경계 건강에 주의하세요.", "머리를 식히는 휴식이 필요합니다.", "규칙적인 호흡 운동이 도움됩니다."],
    wealth: ["정보를 잘 활용하면 이익을 얻을 수 있습니다.", "다양한 소득원 개발에 좋은 날입니다.", "충동구매보다 신중한 소비를 하세요."],
    luckyColors: ["노랑", "하늘색", "연두"]
  },
  Cancer: {
    overall: ["감성과 직관이 빛나는 날입니다.", "가족과 소중한 사람들에게 집중하세요.", "내면의 감정에 솔직해지는 하루입니다."],
    love: ["따뜻한 배려가 사랑을 키웁니다.", "가정적인 분위기에서 사랑이 꽃핍니다.", "상대방의 감정을 세심하게 살피세요."],
    career: ["직관력을 발휘하면 좋은 결과가 옵니다.", "팀을 보살피는 모습이 인정받습니다.", "세심한 업무 처리로 신뢰를 얻습니다."],
    health: ["위장과 소화기 건강에 주의하세요.", "감정적인 스트레스가 건강에 영향을 줄 수 있습니다.", "따뜻한 음식과 음료가 도움됩니다."],
    wealth: ["가정에 투자하는 지출이 보람 있습니다.", "안전한 저축을 선호하는 날입니다.", "부동산 관련 정보에 귀 기울여볼 만합니다."],
    luckyColors: ["흰색", "은색", "연보라"]
  },
  Leo: {
    overall: ["화려하고 당당한 기운이 넘치는 날입니다.", "주목받고 빛나는 하루입니다.", "자신감과 열정이 최고조에 달하는 시기입니다."],
    love: ["넘치는 매력으로 상대의 시선을 사로잡습니다.", "화려한 데이트가 인상을 남깁니다.", "사랑에 대한 열정이 불타오르는 날입니다."],
    career: ["리더십이 돋보이는 날입니다.", "발표나 프레젠테이션에서 빛을 발합니다.", "창의적인 프로젝트에서 탁월한 능력을 보입니다."],
    health: ["심장과 등 건강에 주의하세요.", "과한 자신감이 무리로 이어지지 않도록 조심하세요.", "활동적인 운동이 잘 어울리는 날입니다."],
    wealth: ["화려한 소비 욕구를 자제하세요.", "투자에서 대담한 결정이 필요할 수 있습니다.", "명예와 함께 재물이 들어오는 날입니다."],
    luckyColors: ["금색", "주황", "빨강"]
  },
  Virgo: {
    overall: ["세심하고 완벽한 하루를 추구하는 날입니다.", "분석력이 빛나는 날입니다.", "작은 것에서 큰 것을 발견하는 통찰력이 있습니다."],
    love: ["완벽주의를 내려놓고 상대를 받아들이세요.", "세심한 배려가 감동을 줍니다.", "작은 선물이나 행동이 큰 의미를 가집니다."],
    career: ["꼼꼼한 업무 처리로 인정받는 날입니다.", "분석적인 접근이 문제를 해결합니다.", "세부 사항에 집중하면 최고의 성과를 냅니다."],
    health: ["소화기와 위장 건강에 주의하세요.", "깨끗한 환경이 심신 건강에 도움됩니다.", "과도한 걱정을 내려놓고 마음을 편히 하세요."],
    wealth: ["꼼꼼한 재정 계획이 빛을 발합니다.", "불필요한 지출을 줄이기 좋은 날입니다.", "안정적인 저축이 최선의 선택입니다."],
    luckyColors: ["흰색", "베이지", "연초록"]
  },
  Libra: {
    overall: ["조화와 균형이 이루어지는 아름다운 하루입니다.", "사교적인 기운이 넘치는 날입니다.", "아름다움과 예술에 대한 감수성이 높아집니다."],
    love: ["우아한 매력이 상대를 끌어당깁니다.", "균형 잡힌 관계가 행복을 만듭니다.", "새로운 만남에서 좋은 인연을 발견할 수 있습니다."],
    career: ["협상과 조율에서 탁월한 능력을 발휘합니다.", "공정하고 균형 잡힌 판단이 인정받습니다.", "팀 내 조화를 이끄는 역할이 빛납니다."],
    health: ["신장과 허리 건강에 주의하세요.", "균형 잡힌 식단이 건강을 지킵니다.", "요가나 필라테스가 잘 맞는 날입니다."],
    wealth: ["균형 잡힌 포트폴리오 투자가 좋습니다.", "파트너와 함께하는 재테크가 유리합니다.", "예술이나 미용 관련 지출이 보람 있습니다."],
    luckyColors: ["분홍", "연파랑", "연보라"]
  },
  Scorpio: {
    overall: ["깊이 있고 강렬한 기운이 흐르는 날입니다.", "직관과 통찰력이 빛나는 하루입니다.", "변화와 변혁을 이끄는 강한 에너지가 있습니다."],
    love: ["강렬한 감정이 사랑을 더욱 진하게 만듭니다.", "신비로운 매력으로 상대를 사로잡습니다.", "깊은 신뢰를 바탕으로 한 사랑이 꽃핍니다."],
    career: ["날카로운 분석력이 문제를 해결합니다.", "숨겨진 진실을 파악하는 능력이 빛납니다.", "강한 집중력으로 어려운 과제를 해냅니다."],
    health: ["생식기와 배설 기관 건강에 주의하세요.", "깊은 감정을 표현하면 스트레스가 해소됩니다.", "물을 충분히 마시는 것이 중요합니다."],
    wealth: ["숨겨진 투자 기회를 발견하는 날입니다.", "다른 사람의 재원을 활용하는 방법을 모색하세요.", "장기적인 전략적 투자가 유리합니다."],
    luckyColors: ["검정", "진빨강", "와인"]
  },
  Sagittarius: {
    overall: ["자유롭고 낙천적인 기운이 넘치는 날입니다.", "모험과 탐험을 즐기기 좋은 하루입니다.", "철학적인 사고와 큰 그림을 보는 날입니다."],
    love: ["자유롭고 개방적인 사랑 표현이 어울립니다.", "여행이나 새로운 경험을 함께하면 관계가 깊어집니다.", "솔직하고 유머 있는 소통이 사랑을 키웁니다."],
    career: ["큰 목표를 향해 달려가는 날입니다.", "국제적인 업무나 활동에서 기회를 잡으세요.", "낙천적인 태도로 팀에 활력을 불어넣습니다."],
    health: ["허벅지와 간 건강에 주의하세요.", "야외 활동이 몸과 마음을 상쾌하게 합니다.", "과식을 조심하고 적당한 운동을 하세요."],
    wealth: ["큰 꿈을 향한 투자가 빛을 발합니다.", "해외 관련 투자에서 기회를 잡을 수 있습니다.", "도박적인 성격의 투자는 주의하세요."],
    luckyColors: ["보라", "파랑", "남색"]
  },
  Capricorn: {
    overall: ["성실하고 야망 있는 하루입니다.", "목표를 향해 꾸준히 나아가는 날입니다.", "책임감과 인내심이 결실을 맺는 시기입니다."],
    love: ["진지하고 안정적인 사랑이 어울립니다.", "신뢰를 쌓는 것이 사랑의 기반입니다.", "오랜 관계에서 더욱 깊어지는 날입니다."],
    career: ["뛰어난 업무 능력으로 상사에게 인정받습니다.", "장기 프로젝트에서 빛을 발하는 날입니다.", "목표를 향한 집중력이 돋보이는 하루입니다."],
    health: ["무릎과 뼈 건강에 주의하세요.", "지나친 업무로 몸을 혹사하지 마세요.", "규칙적인 운동과 충분한 수면이 중요합니다."],
    wealth: ["계획적인 재정 관리가 최선입니다.", "장기 투자와 부동산에 좋은 기운이 흐릅니다.", "검소한 생활이 재물을 모아줍니다."],
    luckyColors: ["갈색", "검정", "진초록"]
  },
  Aquarius: {
    overall: ["혁신적이고 독창적인 아이디어가 넘치는 날입니다.", "자유로운 사고와 인도주의적 기운이 강합니다.", "집단과 사회에 기여하는 데서 보람을 찾는 날입니다."],
    love: ["독특한 매력이 상대를 끌어당깁니다.", "친구 같은 편안한 사랑이 어울립니다.", "지적인 대화에서 사랑이 싹틉니다."],
    career: ["혁신적인 접근법이 주목받는 날입니다.", "그룹 활동이나 커뮤니티 관련 일에서 두각을 나타냅니다.", "새로운 기술이나 트렌드를 선도하는 날입니다."],
    health: ["발목과 순환계 건강에 주의하세요.", "사회적 활동이 심신 건강에 도움됩니다.", "명상이나 마음챙김 연습이 좋은 날입니다."],
    wealth: ["기술이나 혁신 관련 투자가 유리합니다.", "공동체 투자나 크라우드펀딩에 관심을 가져보세요.", "독특한 아이디어로 수익을 창출할 수 있습니다."],
    luckyColors: ["하늘색", "전기파랑", "보라"]
  },
  Pisces: {
    overall: ["감성과 직관이 풍요로운 날입니다.", "예술적 영감이 넘치는 창의적인 하루입니다.", "깊은 공감과 이해로 주변을 따뜻하게 합니다."],
    love: ["로맨틱하고 꿈같은 사랑이 어울립니다.", "감성적인 표현이 상대의 마음을 녹입니다.", "영적인 연결을 통해 사랑이 깊어지는 날입니다."],
    career: ["직관을 믿고 창의적으로 접근하세요.", "예술이나 상담 분야에서 빛을 발합니다.", "공감 능력이 대인 관계를 향상시킵니다."],
    health: ["발과 면역계 건강에 주의하세요.", "충분한 수면이 건강의 핵심입니다.", "수영이나 명상이 심신에 도움됩니다."],
    wealth: ["감성적인 소비를 조심하세요.", "예술이나 음악 관련 투자가 보람 있습니다.", "직관에 따른 투자가 좋은 결과를 가져올 수 있습니다."],
    luckyColors: ["바다색", "라벤더", "청록"]
  }
};

export function getStarSignFortune(birthDate: string): {
  sign: StarSign;
  korean: string;
  dateRange: string;
  symbol: string;
  overall: string;
  love: string;
  career: string;
  health: string;
  wealth: string;
  luckyNumber: number;
  luckyColor: string;
} {
  const starSign = getWesternZodiacSign(birthDate);
  const today = new Date();
  const dateString = today.toISOString().split('T')[0];
  const seed = simpleHash(starSign.sign + dateString + birthDate);
  
  const fortunes = starSignDailyFortunes[starSign.sign];
  
  return {
    sign: starSign.sign,
    korean: starSign.korean,
    dateRange: starSign.dateRange,
    symbol: starSign.symbol,
    overall: fortunes.overall[seed % fortunes.overall.length],
    love: fortunes.love[(seed >> 2) % fortunes.love.length],
    career: fortunes.career[(seed >> 4) % fortunes.career.length],
    health: fortunes.health[(seed >> 6) % fortunes.health.length],
    wealth: fortunes.wealth[(seed >> 8) % fortunes.wealth.length],
    luckyNumber: (seed % 9) + 1,
    luckyColor: fortunes.luckyColors[seed % fortunes.luckyColors.length]
  };
}

// ─── 2026 Annual Fortune Report ─────────────────────────────────────────────

export interface AnnualReportSection {
  title: string;
  content: string;
}

export interface AnnualReport2026 {
  overview: string;
  keywords: string[];
  firstHalf: string;
  secondHalf: string;
  career: string;
  wealth: string;
  love: string;
  relationships: string;
  health: string;
  travel: string;
  monthly: { month: string; fortune: string }[];
  cautiousPeriod: string;
  luckyPeriod: string;
  actionAdvice: string;
  summary: string;
}

export function generate2026AnnualReport(
  mainElement: ElementType,
  elements: ElementDistribution,
  gender: string,
  birthDate: string,
  name: string,
  fourPillars?: { year: FourPillar; month: FourPillar; day: FourPillar; hour?: FourPillar },
  zodiacAnimal?: string
): AnnualReport2026 {
  const seed = simpleHash(birthDate + name + mainElement);
  const isWoman = gender === "female";
  const yearOfBirth = new Date(birthDate).getFullYear();
  const age2026 = 2026 - yearOfBirth + 1;

  // 일간의 한글 이름
  const dayGan = fourPillars?.day?.stem?.name || "";

  // 2026년: 병오년(丙午年) - 丙 = Fire Stem, 午 = Fire Branch (말띠)
  // 병화(丙火)가 주도하는 해 — 강렬한 빛, 열기, 공개적인 드라마

  // ──────────────────────────────────────────────────────────────────────
  // 원소별 2026년 운세 데이터
  // ──────────────────────────────────────────────────────────────────────

  const overviewMap: Record<ElementType, string> = {
    Wood: `2026년 병오년(丙午年)은 당신에게 전환의 해가 될 것입니다. 목(木)의 기운을 타고난 당신은 나무가 불을 키우듯, 이 해에 자신의 에너지를 환경과 타인을 향해 아낌없이 쏟아붓는 흐름을 경험하게 됩니다. 목생화(木生火)의 원리로 당신의 본래 기운이 병오(丙午)의 강렬한 火 에너지를 만나 매우 활발하게 소통하고 확장되는 구조입니다. 이 해는 조용히 앉아 있기보다 무언가를 시작하고, 나누고, 움직여야 하는 해입니다.

${name}님의 2026년은 관계와 확장의 해입니다. 새로운 사람들이 삶으로 들어오고, 오랫동안 품어왔던 아이디어가 세상에 드러날 기회가 찾아옵니다. 병오년의 火 기운은 화려함과 공개성을 상징합니다. 숨어서 준비만 하던 것들이 빛 아래로 나오는 타이밍입니다. 단, 목(木)이 화(火)에게 지나치게 에너지를 내어주면 정작 자신이 고갈될 수 있습니다. 주는 만큼 받을 수 있는 관계를 선별하는 지혜가 필요합니다.

이 해의 핵심은 '확장하되 소진하지 않는 것'입니다. 활발한 외부 활동이 길을 만들어 주지만, 내면의 균형을 잃지 않아야 그 길을 끝까지 걸을 수 있습니다. 에너지의 흐름을 주도적으로 관리하면서, 올해 찾아오는 기회들에 적극적으로 응답하는 것이 2026년을 잘 보내는 핵심 전략입니다.`,

    Fire: `2026년 병오년(丙午年)은 火 기운의 해입니다. 당신은 이미 화(火)의 기질을 타고났고, 올해는 그 火가 하늘에서도 땅에서도 동시에 강하게 작동하는 해입니다. 같은 기운이 겹치는 비겁(比劫)의 해는 에너지가 충만하고 활발하지만, 반대로 자신의 것이 분산되거나 경쟁이 치열해지는 흐름이 따르기도 합니다.

${name}님의 2026년은 강렬함과 긴장감이 공존하는 해입니다. 하고 싶은 것, 말하고 싶은 것, 표현하고 싶은 것들이 폭발적으로 분출되는 흐름이 있습니다. 이 에너지를 잘 방향 잡으면 어떤 해보다 빛나는 성과를 낼 수 있지만, 제어되지 않으면 충돌과 소진으로 이어질 수 있습니다. 올해는 '무엇을 하느냐'보다 '어떻게 하느냐'가 결과를 가릅니다.

병오년은 용기와 도전의 해입니다. 그동안 두려워서 미루던 일, 사람에게 하지 못했던 말, 시도하지 못했던 행동들을 앞으로 나아가게 해주는 기운이 흐릅니다. 다만 과열에 주의하세요. 스스로를 태울 만큼 강하게 몰아붙이면 후반부에 급격히 체력이 떨어질 수 있습니다. 전반적으로는 매우 활동적이고 성취감 있는 한 해가 될 것입니다.`,

    Earth: `2026년 병오년(丙午年)은 당신에게 성숙과 수확의 해입니다. 토(土)의 기운을 가진 당신은 화생토(火生土)의 원리에 따라 병오년의 강렬한 火 에너지로부터 생(生)을 받습니다. 즉, 올해는 외부에서 에너지가 밀려들어오는 해입니다. 많은 것이 당신 주변으로 모이고, 기회와 사람과 자원이 동시에 가까워지는 흐름입니다.

${name}님의 2026년은 뒷받침받고 성장하는 해입니다. 그동안 차곡차곡 쌓아온 노력이 빛을 발하고, 누군가 혹은 무언가로부터 든든한 지지를 받게 되는 구조입니다. 특히 상반기부터 재물운이 움직이기 시작하며, 일터에서는 자신의 존재감을 확실히 드러낼 수 있는 타이밍이 찾아옵니다.

토(土)는 중심을 잡는 기운입니다. 강한 火의 에너지가 올해 사방에서 작용하더라도, 당신은 그것을 받아서 안정적으로 소화하는 능력이 있습니다. 다만 너무 많은 것을 안으로 품으려 하면 과부하가 생길 수 있습니다. 올해는 받되 나누고, 쌓되 활용하는 균형이 성공의 키입니다. 2026년은 전반적으로 당신에게 유리하게 흘러가는 해입니다.`,

    Metal: `2026년 병오년(丙午年)은 금(金)을 가진 당신에게 시험과 변화의 해입니다. 화극금(火克金)의 원리에 따라, 병오년의 강렬한 火 기운이 당신의 金 기질을 강하게 단련하는 해입니다. 금속이 불 속에서 더 단단해지듯, 이 해의 압박과 자극은 당신을 더 강한 존재로 만들어주는 과정일 수 있습니다.

${name}님의 2026년은 변화와 긴장 속에서 진가를 드러내는 해입니다. 관(官)의 기운이 강해지는 구조로, 직장에서는 책임이 늘고 사회적 요구가 많아질 수 있습니다. 압박이 크게 느껴지는 시기도 있겠지만, 이 과정을 통해 더 높은 자리나 인정으로 이어지는 흐름이 있습니다. 금(金)은 부서지지 않고 제련되어야 가치가 높아집니다.

관성(官星)이 강해지는 해는 도전적으로 느껴지지만, 동시에 승진, 이직, 새로운 역할 등 커리어의 전환점이 찾아오는 해이기도 합니다. 감정을 내세우기보다 냉철하게 판단하고, 준비된 자세로 변화를 맞이하면 이 해가 훗날 인생의 중요한 전환점으로 기억될 것입니다. 2026년을 잘 버텨내면 2027~2028년에 큰 결실이 옵니다.`,

    Water: `2026년 병오년(丙午年)은 수(水)를 가진 당신에게 역동적이고 균형을 시험받는 해입니다. 수극화(水克火)의 원리로, 당신의 기질이 올해 강한 火 에너지와 맞부딪히는 구조입니다. 물과 불이 만나는 형국, 즉 표면적으로는 긴장과 갈등이 있을 수 있지만, 이 충돌을 잘 다스리는 사람에게는 놀라운 창의력과 통찰이 생겨납니다.

${name}님의 2026년은 지혜와 절제가 빛나는 해입니다. 수(水)의 기운은 깊이 보고, 조용히 스며들며, 유연하게 흐릅니다. 병오년의 떠들썩함 속에서 오히려 수(水)를 가진 사람은 냉정한 판단력으로 두각을 드러낼 수 있습니다. 무리하게 경쟁하기보다 흐름을 읽고 적절한 타이밍에 치고 나오는 전략이 효과적입니다.

재물 측면에서는 조용한 기회가 있습니다. 크게 떠들지 않아도 실속 있는 결과를 얻을 수 있는 구조입니다. 다만 火의 기운이 강한 시기에는 지나친 소극성이 오히려 독이 될 수 있습니다. 나서야 할 때는 과감히 나서고, 물러야 할 때는 한 발 빠르게 물러나는 유연한 전술로 2026년을 공략하세요. 하반기로 갈수록 운의 흐름이 당신에게 유리해집니다.`
  };

  const keywordsMap: Record<ElementType, string[]> = {
    Wood: ["확장", "연결", "표현", "소진 주의", "귀인"],
    Fire: ["열정", "도전", "경쟁", "집중력", "과열 주의"],
    Earth: ["성숙", "수확", "안정", "중심", "지지"],
    Metal: ["단련", "변화", "책임", "제련", "기회"],
    Water: ["통찰", "유연", "절제", "타이밍", "실속"],
  };

  const firstHalfMap: Record<ElementType, string> = {
    Wood: `1월부터 6월까지의 상반기는 움직임이 본격적으로 시작되는 시기입니다. 특히 2~3월(인묘월)은 목(木)의 기운이 강해지는 시기로, ${name}님에게는 에너지가 가장 풍부한 달이 됩니다. 새로운 만남, 새로운 프로젝트, 새로운 아이디어가 쏟아지듯 찾아옵니다. 단, 4~5월은 火 기운이 올라오면서 소진의 리스크가 동시에 높아집니다. 시작한 것들을 끝까지 마무리하는 추진력이 요구됩니다. 상반기는 '시작과 관계'의 시기입니다. 사람을 만나고, 아이디어를 실행하고, 관계의 씨앗을 뿌리세요.`,
    Fire: `상반기는 에너지가 최고조에 달하는 시기입니다. 1~3월은 준비의 달, 4~6월은 본격적인 전진의 달입니다. 특히 4월(병오년 사월)부터는 火 기운이 집중적으로 고조되면서 하고 싶은 모든 것을 해내고 싶은 충동이 강해집니다. 이 에너지를 한 방향으로 집중시키는 것이 핵심입니다. 분산되면 아무것도 완성하지 못할 수 있습니다. 상반기에는 가장 중요한 목표 하나를 정하고, 그것에 자원을 집중하세요. 인간관계에서는 새로운 인연보다 기존 관계를 더 깊이 하는 것이 유리합니다.`,
    Earth: `상반기는 봄의 기운처럼 서서히 기지개를 켜는 시기입니다. 1~2월은 준비와 재정비의 달로, 지난해의 마무리와 올해의 방향 설정이 이루어집니다. 3~4월부터 본격적인 움직임이 시작되며, 특히 화(火) 기운이 올라오는 4~5월에는 외부에서 도움과 기회가 흘러들어오는 느낌이 강해집니다. 재물과 인간관계 모두 상반기에 좋은 씨앗을 뿌리면, 하반기에 자연스럽게 결실로 이어집니다. 상반기 키워드는 '모으기'입니다.`,
    Metal: `상반기는 긴장과 적응의 시기입니다. 1~2월은 새로운 환경이나 요구에 적응하느라 다소 피로감이 있을 수 있습니다. 하지만 3~4월부터 자신의 페이스를 찾게 되면서 점점 안정감이 생깁니다. 5~6월은 직장과 사회적 관계에서 중요한 전환점이 찾아올 수 있는 시기입니다. 관(官)의 기운이 강한 상반기에는 감정보다 이성, 충동보다 계획, 서두름보다 정확함을 우선시하세요. 상반기를 잘 버티면 하반기에 보상이 따릅니다.`,
    Water: `상반기는 관찰과 준비의 시기입니다. 1~3월은 외부 변화가 빠르게 일어나는 것처럼 보이지만, 성급히 따라가기보다 흐름을 냉정하게 읽어야 합니다. 4~5월은 수(水)와 화(火)의 기운이 가장 강하게 충돌하는 달로, 감정 기복이 생길 수 있습니다. 이 시기에는 중요한 결정을 서두르지 않는 것이 좋습니다. 6월부터 점차 안정 구간으로 진입하며, 상반기 내내 침착함을 유지한 사람에게 하반기의 기회가 열립니다.`
  };

  const secondHalfMap: Record<ElementType, string> = {
    Wood: `하반기(7월~12월)는 상반기의 활발한 씨앗이 결실을 맺는 시기입니다. 특히 8~9월(신유월, 酉月)은 금(金) 기운이 강해지면서 목(木)에게는 다소 조여드는 느낌이 들 수 있습니다. 과도한 확장보다 내실을 다지는 전략이 유효합니다. 10~11월은 다시 흐름이 안정되면서, 상반기에 시작한 일들이 가시적인 성과로 이어지는 달입니다. 12월은 마무리와 정리의 달로, 한 해를 돌아보고 내년을 준비하는 시간을 가지세요. 하반기 키워드는 '내실'과 '마무리'입니다.`,
    Fire: `하반기에는 상반기의 과열이 식으면서 다소 에너지가 빠지는 느낌이 올 수 있습니다. 7~8월은 아직 활발하지만, 9~10월부터는 체력 관리가 필요합니다. 이 시기에는 무리하게 새 일을 시작하기보다 진행 중인 것들을 마무리하고 점검하는 것이 현명합니다. 하반기는 반성과 성찰의 시간입니다. 상반기에 너무 빠르게 나아갔다면, 하반기에 방향을 교정하고 관계를 정비하세요. 11~12월은 다시 에너지가 회복되면서 내년을 향한 준비가 이루어집니다.`,
    Earth: `하반기는 수확의 시기입니다. 상반기에 뿌린 씨앗들이 7~9월 사이에 구체적인 형태로 나타나기 시작합니다. 특히 재물과 직업 면에서 긍정적인 변화가 하반기에 집중될 가능성이 높습니다. 10~11월은 올해 중에서 가장 안정적이고 결실이 많은 달로, 중요한 계약이나 결정을 이 시기에 하는 것이 유리합니다. 12월은 감사와 나눔의 달로, 가까운 사람들과의 관계를 회복하고 강화하는 시간이 됩니다.`,
    Metal: `하반기는 긴장이 서서히 풀리고 자신의 역량이 인정받기 시작하는 시기입니다. 7~8월은 아직 변화의 흐름 속에 있지만, 9월부터는 안정감이 찾아옵니다. 특히 10~11월에는 상반기의 노력이 인정받거나 보상으로 이어지는 흐름이 있습니다. 직업적인 성취, 수입의 증가, 관계의 개선 등 긍정적인 신호들이 하반기에 집중됩니다. 12월은 한 해를 마무리하면서 내년을 위한 재정 계획을 세우는 것이 좋습니다.`,
    Water: `하반기로 갈수록 흐름이 당신에게 유리해집니다. 7~8월은 조금씩 주도권이 생기고, 9~10월에는 상반기에 참고 기다린 것들이 실질적인 기회로 전환됩니다. 특히 10~11월은 수(水)의 기운이 다시 강해지면서, 당신이 가장 편안하게 능력을 발휘할 수 있는 시기입니다. 재물과 인간관계 모두 하반기가 더 풍요롭습니다. 12월은 한 해의 성과를 정리하고, 조용하지만 알차게 마무리하는 달이 됩니다.`
  };

  const careerMap: Record<ElementType, string> = {
    Wood: `일과 직업 면에서 2026년은 새로운 시도와 확장이 키워드입니다. 목(木)의 기질을 가진 당신은 창의성, 성장 지향, 교육·상담·기획 등의 분야에서 두각을 나타내는 해입니다. 병오년의 火 기운이 당신의 아이디어와 기획력을 세상 밖으로 끌어내는 역할을 합니다. 오랫동안 숨겨두었던 프로젝트나 아이디어를 세상에 꺼낼 적기입니다.

직장인이라면 이 해에 새로운 업무를 맡거나 팀 내 역할이 확장될 가능성이 있습니다. 사업가라면 새로운 파트너십이나 사업 영역 확장을 검토해볼 만합니다. 다만 너무 많은 일에 동시에 손을 대면 하나도 제대로 마무리 못할 수 있습니다. 우선순위를 명확히 하고 가장 중요한 것에 집중하는 전략이 필요합니다. 3월과 9월에 커리어 관련 좋은 소식이 있을 가능성이 있습니다.`,
    Fire: `직업운은 강한 에너지로 출발합니다. 상반기에는 주도적인 역할, 리더십, 새로운 도전이 기다리고 있습니다. 火 기운이 강한 해답게 당신의 존재감이 어느 때보다 강하게 부각되는 시기입니다. 발표, 프레젠테이션, 대외 활동 등에서 빛나는 결과를 얻을 수 있습니다.

비겁(같은 원소가 겹치는 구조)의 해는 경쟁도 치열해집니다. 직장 내 경쟁자가 생기거나 업무 영역이 겹치는 상황이 발생할 수 있습니다. 이런 상황에서 충돌로 맞서기보다 자신만의 강점을 더 명확하게 드러내는 전략이 효과적입니다. 협력과 경쟁 사이에서 균형을 잡는 것이 올해 커리어 성공의 핵심입니다. 이직이나 창업을 고려하고 있다면 4~5월 또는 9~10월이 적절한 타이밍입니다.`,
    Earth: `직업 면에서 2026년은 안정과 성장이 함께 오는 해입니다. 화생토(火生土)의 구조로 외부에서 지원과 기회가 흘러오기 때문에, 스스로가 애쓰지 않아도 일이 찾아오는 형국입니다. 특히 상반기에 관계를 잘 유지해온 사람에게 기회가 연결됩니다.

토(土)의 특성상 꾸준함과 신뢰감이 강점인 당신은, 올해 이 강점이 인정받는 구조입니다. 직장에서는 실력보다 신뢰가 먼저 인정받는 흐름이 있습니다. 승진, 역할 확대, 새로운 프로젝트 참여 등의 기회가 하반기에 집중될 가능성이 높습니다. 새로운 도전에 대한 욕심이 생기더라도, 안정적인 기반을 지키면서 점진적으로 확장하는 방식이 올해는 더 효과적입니다.`,
    Metal: `2026년 직업운은 긴장과 보상이 공존하는 해입니다. 화극금(火克金)의 구조는 관성(官星)이 강해지는 흐름으로 해석됩니다. 직장인이라면 상사나 조직으로부터 더 많은 요구와 책임이 부여될 수 있고, 이것이 때로는 부담으로 느껴질 것입니다. 하지만 이 과정을 잘 소화해낸 사람에게는 승진이나 중요한 역할이 따라옵니다.

사업가라면 규제, 경쟁, 외부적 제약이 강해지는 시기이지만, 이를 오히려 사업 구조를 탄탄히 재정비하는 기회로 활용할 수 있습니다. 이 해의 도전은 단기적으로는 힘들어 보여도 장기적으로는 역량을 높이는 과정입니다. 4~6월, 그리고 9~10월에 커리어 관련 중요한 변화나 전환점이 찾아올 가능성이 있습니다.`,
    Water: `직업 면에서 2026년은 전략적으로 움직여야 하는 해입니다. 강한 火 기운의 해에 수(水)를 가진 사람은 정면 돌파보다 우회 전략이 효과적입니다. 큰 무대에서 주인공이 되기보다, 핵심 조력자나 전략가로서의 역할이 더 빛나는 해입니다.

수(水)의 기질인 정보력, 분석력, 통찰력이 올해는 특히 큰 자산이 됩니다. 아무도 보지 못한 기회를 먼저 발견하고, 조용하지만 확실하게 준비해두세요. 직장에서는 눈에 띄는 성과보다 내실 있는 결과물을 만드는 것이 중요합니다. 하반기 10~11월에 전반기의 조용한 노력이 가시적인 성과로 드러나는 흐름이 있습니다.`
  };

  const wealthMap: Record<ElementType, string> = {
    Wood: `재물운은 흘러나가는 구조입니다. 목생화(木生火)는 에너지를 주는 구조이므로, 재물 역시 나누어지고 소비되는 형태가 자연스럽습니다. 수입이 없는 것이 아니라, 들어오는 만큼 나가는 구조입니다. 이 해에 큰돈을 모으려는 계획보다는 꼭 필요한 곳에 전략적으로 투자하거나, 인맥이나 경험에 투자하는 것이 더 현명한 선택입니다.

지출 항목을 꼼꼼히 점검하고, 충동 구매를 줄이는 노력이 필요합니다. 부업이나 추가 수입원을 만드는 것도 고려해볼 만합니다. 재물이 쌓이기 어려운 해이지만, 올해 쓴 돈이 관계나 경험으로 돌아오는 구조이므로 낙심할 필요는 없습니다. 특히 타인에게 보증이나 투자를 권유받을 때는 신중하게 판단하세요.`,
    Fire: `재물운은 기복이 있는 해입니다. 비겁(比劫)의 구조에서는 재성(財星, 돈)이 분산될 수 있습니다. 수입이 생겨도 지출이 함께 늘거나, 예상치 못한 경비가 발생할 수 있습니다. 상반기보다 하반기에 재물의 흐름이 더 안정됩니다.

고위험·고수익을 추구하는 투자보다 안정적인 저축과 소액 분산 투자가 올해는 더 효과적입니다. 재테크보다 재무 관리에 집중하는 것이 현명합니다. 가족이나 주변의 금전적 부탁은 신중하게 대처하세요. 감정에 이끌려 무리하게 도와주다 오히려 관계도 재물도 함께 잃는 상황이 생길 수 있습니다. 안정적인 현금 흐름을 유지하는 것이 올해 재물운의 핵심 전략입니다.`,
    Earth: `재물운은 올해 비교적 긍정적인 흐름을 보입니다. 화생토(火生土)의 구조는 재물이 쌓이는 데 유리한 조건입니다. 특히 하반기(9~11월)에 재물과 관련한 좋은 흐름이 찾아올 가능성이 높습니다. 계획적인 저축, 안정적인 투자, 불필요한 지출 줄이기를 실천하면 올해 재정 상태가 눈에 띄게 개선될 수 있습니다.

다만 토(土)는 쌓이는 기운이 강한 반면, 지나치게 집착하면 기회를 놓칠 수 있습니다. 적절한 타이밍에 자신을 위한 투자(교육, 건강, 네트워킹 등)를 병행하는 것이 장기적인 재물운에도 도움이 됩니다. 주변의 재테크 정보에 귀를 기울이되, 검증되지 않은 정보에는 신중하게 접근하세요.`,
    Metal: `재물운은 긴장과 기회가 교차하는 구조입니다. 화극금(火克金)에서 금은 관성의 위치, 즉 일과 사회적 관계를 통해 재물이 연결되는 구조입니다. 따라서 올해 재물은 '안정적인 직업과 성실함'에서 비롯됩니다. 갑작스러운 횡재보다 꾸준한 급여나 사업 수입에 의존하는 것이 현실적입니다.

투자나 부업에 관심이 있다면, 검증된 방식을 선택하고 분산투자를 원칙으로 하세요. 상반기보다 하반기에 재물 흐름이 개선됩니다. 특히 10~11월에는 추가 수입의 기회나 재정 상황의 호전이 있을 수 있습니다. 불필요한 지출을 줄이고, 비상금을 미리 확보해두는 것이 이 해를 안전하게 넘기는 방법입니다.`,
    Water: `재물운은 조용하지만 실속 있는 흐름입니다. 수극화(水克火)의 구조에서 수(水)는 재물을 지배하는 기운을 가집니다. 즉, 당신은 올해 눈에 띄지 않지만 탄탄하게 재물을 관리하는 흐름 속에 있습니다. 큰 횡재는 없어도, 꾸준하고 안정적인 수입이 이어집니다.

분석적인 수(水)의 특성을 살려 재무 계획을 체계적으로 세우면, 올해 재정 상태가 크게 개선될 수 있습니다. 특히 부동산, 보험, 금융 상품 등 장기적 관점의 자산 관리에 관심을 가져볼 만합니다. 하반기 9~11월에는 예상치 못한 추가 수입이나 재물의 기회가 생길 수 있습니다. 지나친 절약보다 전략적 소비와 저축의 균형이 올해 재물운을 더 풍요롭게 만듭니다.`
  };

  const loveMap: Record<ElementType, string> = {
    Wood: `연애와 결혼운에서 2026년은 새로운 인연의 기운이 강합니다. 목(木)에게 병오년은 활발한 사교와 만남의 기회가 열리는 해이며, 이 과정에서 의미 있는 인연이 찾아올 수 있습니다. 싱글이라면 봄(3~5월)과 가을(9~10월)이 새로운 만남에 유리한 시기입니다.

연인이 있는 경우, 관계가 더 깊어지거나 새로운 단계로 나아가는 계기가 생깁니다. 하지만 병오년의 활발한 외부 에너지는 서로에 대한 집중을 흩뜨리는 요인이 될 수 있으므로, 의도적으로 연인과의 시간을 만들어야 합니다. 결혼을 고려 중이라면 하반기(10~11월)가 결정을 내리기에 좋은 시기입니다. ${isWoman ? "여성으로서 감정을 솔직하게 표현하는 것이" : "상대방의 감정에 귀 기울이는 것이"} 올해 연애운을 여는 열쇠입니다.`,
    Fire: `연애운에서 병오년은 열정적이고 강렬한 감정이 넘치는 해입니다. 싱글에게는 새로운 만남의 기회가 풍부하지만, 감정적 충돌도 자주 생길 수 있습니다. 처음부터 너무 강렬하게 관계를 불태우기보다 서서히 신뢰를 쌓아가는 접근이 오히려 오래가는 관계를 만듭니다.

기존 연인이 있다면, 사소한 다툼이 잦아질 수 있는 해입니다. 불필요한 자존심 싸움이나 감정적 반응을 조심하세요. 하지만 동시에, 갈등을 솔직하게 풀어내면서 관계가 한 단계 더 성숙해지는 기회가 되기도 합니다. 상반기보다 하반기에 연애운이 더 안정됩니다. 결혼을 앞두고 있다면 계획대로 진행하되, 서두르지 않는 것이 중요합니다.`,
    Earth: `연애·결혼운에서 토(土)의 해는 안정 지향의 흐름입니다. 싱글이라면 이 해에 자신과 잘 맞는 차분하고 신뢰할 수 있는 인연이 나타날 수 있습니다. 화려하거나 자극적인 만남보다 조용하고 따뜻한 인연이 더 깊은 의미를 가집니다. 주변 사람의 소개나 오래 알아온 사람을 통해 인연이 연결되는 경우가 많습니다.

기존 연인이 있다면, 결혼이나 동거 등 관계를 구체적으로 발전시킬 수 있는 기회가 찾아올 수 있습니다. 특히 하반기에 두 사람 사이의 미래에 대한 중요한 대화가 이루어질 가능성이 있습니다. 안정적이고 현실적인 기반을 함께 만들어가는 방향으로 관계를 이끌어가세요.`,
    Metal: `2026년 연애운은 도전과 변화 속에서 진정성이 시험받는 해입니다. 싱글이라면 만남의 기회 자체는 있지만, 깊은 관계로 발전시키기까지 시간이 걸릴 수 있습니다. 표면적인 조건보다 내면의 가치관이 맞는 사람을 찾는 것이 중요합니다. 상반기보다 하반기에 의미 있는 인연이 연결될 가능성이 높습니다.

기존 연인이 있다면, 관계에서 솔직한 대화가 필요한 시기입니다. 금(金)의 직선적인 특성이 때로는 상대방에게 상처를 줄 수 있으니, 표현 방식에 주의가 필요합니다. 감정보다 이성이 앞서는 성격이라면, 올해는 의도적으로 따뜻한 감정 표현을 연습해보세요. 그것이 관계를 더 강하게 만드는 열쇠입니다.`,
    Water: `연애운은 깊고 조용한 흐름입니다. 수(水)의 기질을 가진 당신은 감정을 내보이기보다 속으로 간직하는 성향이 강합니다. 올해 병오년의 활발한 火 기운이 당신을 조금씩 밖으로 끌어내는 역할을 합니다. 평소보다 자신을 더 표현하고 드러내는 것이 연애운을 여는 출발점입니다.

싱글이라면 조용한 모임이나 취미 활동을 통해 자연스럽게 인연이 연결되는 구조입니다. 화려한 자리보다 소수의 깊은 만남에서 진짜 인연이 탄생합니다. 기존 연인이 있다면, 감정을 솔직하게 나누는 연습이 필요한 해입니다. 하반기에 연애 관련 중요한 전환점이 찾아올 수 있으며, 이 시기를 잘 통과하면 관계가 한층 깊어집니다.`
  };

  const relationshipsMap: Record<ElementType, string> = {
    Wood: `인간관계에서 2026년은 확장의 해입니다. 새로운 사람들이 자연스럽게 삶으로 들어오고, 다양한 네트워크가 형성됩니다. 단, 모든 인연에 동일한 에너지를 쏟다 보면 정작 중요한 관계가 소홀해질 수 있습니다. 진심으로 연결되는 소수의 관계를 깊게 유지하는 것이 더 가치 있습니다. 직장이나 사회에서 좋은 조력자(귀인)를 만날 가능성이 높은 해이므로, 처음 만나는 사람에게 열린 마음을 유지하세요.`,
    Fire: `인간관계에서 병오년은 경쟁과 협력이 동시에 작용합니다. 같은 목표를 향해 함께 달려가는 동료를 얻을 수도 있고, 기대하지 않던 경쟁자가 나타날 수도 있습니다. 관계에서의 충돌을 피할 수 없다면, 감정적으로 대응하기보다 냉정하게 상황을 분석하세요. 진심 어린 소통이 갈등을 예방하는 가장 효과적인 방법입니다. 오래된 인연을 소중히 하고, 가벼운 새 인연보다 깊은 기존 관계에 더 투자하는 것이 현명합니다.`,
    Earth: `인간관계에서 2026년은 신뢰가 쌓이고 넓어지는 해입니다. 당신의 묵묵한 성실함과 안정감이 주변 사람들에게 인정받으면서, 더 많은 사람들이 당신 주변으로 모여듭니다. 특히 상반기에 새로운 귀인이 연결될 가능성이 있습니다. 다만, 지나치게 모든 관계에 맞춰가다 보면 정작 자신의 의견을 잃어버릴 수 있습니다. 필요할 때는 명확하게 자신의 입장을 표현하는 것도 건강한 관계를 위한 필수 요소입니다.`,
    Metal: `인간관계에서 2026년은 선별과 정제의 해입니다. 관계의 수를 늘리기보다 진정으로 신뢰할 수 있는 사람들과의 유대를 강화하는 것이 더 중요합니다. 직선적이고 솔직한 금(金)의 성격이 올해는 오해를 불러일으킬 수 있으므로, 표현 방식에 유연성을 더하세요. 상반기에는 갈등이 생길 수 있지만, 하반기에는 관계가 정리되면서 더 명확하고 깔끔한 인간관계로 재편됩니다. 어려울 때 곁에 있어주는 진짜 사람이 드러나는 해이기도 합니다.`,
    Water: `인간관계에서 수(水)의 해 전략은 깊이입니다. 많은 사람을 만나기보다 소수의 신뢰 있는 관계를 더 깊이 가꾸는 것이 올해는 더 의미 있습니다. 수(水)의 섬세한 감수성이 주변 사람들에게 깊은 위로와 공감을 줄 수 있는 해이기도 합니다. 하반기에는 오랫동안 멀어졌던 사람과 재연결되거나, 예상치 못한 귀인이 찾아오는 흐름이 있습니다. 관계에서 솔직함을 조금 더 키우면, 더욱 풍요로운 인간관계로 이어집니다.`
  };

  const healthMap: Record<ElementType, string> = {
    Wood: `건강 면에서 목(木)은 간(肝)과 담낭, 근육과 관절을 관장합니다. 2026년 화(火)가 강한 해에 목(木)이 에너지를 지나치게 소진하면 간 기능 저하, 근육 피로, 눈 건강 이상이 나타날 수 있습니다. 충분한 수면과 규칙적인 식사가 올해 건강 관리의 기본입니다. 특히 4~6월의 피로감에 주의하고, 이 시기에는 무리한 야근이나 과음을 자제하세요. 스트레칭이나 가벼운 유산소 운동이 도움이 됩니다. 봄(3~5월)에 건강 검진을 받아두는 것도 권장합니다.`,
    Fire: `건강 면에서 화(火)는 심장, 혈액 순환, 소장을 관장합니다. 병오년처럼 火 기운이 과잉된 해에는 과열과 흥분 상태가 지속될 수 있습니다. 혈압 관리, 수면 부족, 화병(火病)에 주의가 필요합니다. 여름(6~8월)에 특히 몸을 혹사시키지 않도록 주의하고, 더위와 열기를 적절히 식혀주세요. 명상, 깊은 호흡, 규칙적인 수면 패턴이 올해 건강을 지키는 핵심 습관입니다. 자극적인 음식과 술을 줄이고 물을 충분히 마시는 것도 중요합니다.`,
    Earth: `건강 면에서 토(土)는 소화기, 비장, 위장을 관장합니다. 2026년은 외부 에너지가 강하게 들어오는 해이므로, 소화계 관련 이상(위염, 식욕 변화, 소화 불량)이 나타날 수 있습니다. 식사를 규칙적으로 하고, 과식과 야식을 피하는 습관이 건강 관리의 핵심입니다. 스트레스가 위장에 직접적인 영향을 미치는 체질이므로, 정서적 안정을 유지하는 것도 중요합니다. 가을(9~11월) 환절기에 면역 관리에 특별히 신경 쓰세요. 가벼운 산책과 규칙적인 수면이 도움이 됩니다.`,
    Metal: `건강 면에서 금(金)은 폐, 대장, 피부, 호흡기를 관장합니다. 병오년의 강한 火 기운이 금(金)을 극(克)하는 해이므로, 호흡기 건강과 피부 관리에 특별한 주의가 필요합니다. 환절기 감기, 기관지 관련 이상, 피부 트러블이 나타날 수 있습니다. 실내 환경 관리(환기, 가습기)와 규칙적인 운동이 도움이 됩니다. 스트레스가 심한 시기(4~6월)에는 건강 검진을 통해 이상을 미리 점검하는 것을 권장합니다. 충분한 수분 섭취와 균형 잡힌 식단이 이 해의 건강 핵심입니다.`,
    Water: `건강 면에서 수(水)는 신장, 방광, 골격, 호르몬계를 관장합니다. 2026년 화(火)가 강한 해에 수(水)가 과도하게 소비되면 피로감, 허리·무릎 통증, 호르몬 불균형이 나타날 수 있습니다. 충분한 수면과 수분 섭취, 규칙적인 운동이 건강 관리의 기본입니다. 특히 여름과 겨울 환절기에 체력 관리를 집중적으로 하세요. 수(水)의 기운을 보강하는 짙은 색 음식(검은콩, 검은깨, 블루베리 등)을 식단에 포함시키는 것도 좋습니다. 심리적 안정이 신체 건강과 직결되므로 마음의 여유를 유지하는 것이 중요합니다.`
  };

  const travelMap: Record<ElementType, string> = {
    Wood: `이동과 변화운에서 2026년은 활발한 움직임의 해입니다. 새로운 장소, 새로운 환경, 새로운 사람과의 만남이 많아지는 해입니다. 이사, 이직, 여행, 해외 활동 등의 변화를 꾀한다면 이 해가 그 적기가 될 수 있습니다. 특히 상반기(3~5월)에 큰 이동이나 변화가 시작될 수 있습니다. 변화를 두려워하지 않고 적극적으로 새로운 환경을 받아들이는 자세가 올해 운을 여는 핵심입니다.`,
    Fire: `이동운은 매우 활발합니다. 올해는 가만히 앉아 있기보다 끊임없이 움직이고 새로운 것을 경험하는 해입니다. 출장, 여행, 이사, 이직 등 다양한 형태의 이동이 있을 수 있습니다. 단, 너무 잦은 이동과 변화는 피로감을 가중시킬 수 있으므로, 중요한 이동은 충분히 준비한 후 실행하세요. 상반기(4~6월)에 주요 이동이나 변화가 집중될 가능성이 있습니다.`,
    Earth: `이동과 변화 측면에서 토(土)는 안정을 선호합니다. 큰 이동보다는 점진적인 변화가 올해 당신에게 더 잘 맞습니다. 이사, 이직, 새로운 환경 등의 변화를 고려하고 있다면 하반기(9~11월)가 더 안전한 타이밍입니다. 불필요한 이동이나 급격한 변화보다, 현재 위치에서 내실을 다지는 것이 올해 토(土)의 사람에게 더 유리한 전략입니다. 단, 오랫동안 원하던 변화가 있다면 주저하지 말고 행동으로 옮기세요.`,
    Metal: `이동운에서 2026년은 변화가 많은 해입니다. 이직, 이사, 새로운 분야로의 전환 등 삶의 구조가 바뀌는 변화가 찾아올 수 있습니다. 이를 두려움이 아닌 성장의 기회로 받아들이는 관점이 중요합니다. 변화의 타이밍은 상반기보다 하반기(10~11월)가 더 안정적입니다. 변화를 결정하기 전, 충분히 정보를 수집하고 분석하는 금(金)의 특성을 발휘하세요. 준비된 변화는 반드시 더 나은 결과로 이어집니다.`,
    Water: `이동운은 조용하지만 실질적인 변화가 있는 해입니다. 수(水)는 물처럼 자연스럽게 흐르는 이동을 선호합니다. 강제적이거나 급격한 변화보다, 흐름에 따라 자연스럽게 이루어지는 이동과 변화가 올해 당신에게 더 맞습니다. 하반기에 주거 환경 변화나 새로운 활동 영역이 열릴 수 있습니다. 해외 정보나 외부의 흐름에 민감하게 대응하면 더 넓은 기회를 포착할 수 있습니다.`
  };

  // Monthly fortunes - personalized based on element interactions with each month
  const monthlyFortunes: { month: string; fortune: string }[] = [
    { month: "1월 (壬子月)", fortune: `수(水) 기운이 강한 달. ${mainElement === "Water" ? "당신의 기운과 잘 맞아 시작이 안정적입니다. 계획을 세우고 방향을 잡는 데 최적의 달입니다." : mainElement === "Fire" ? "화(火)가 다소 약해지는 달로, 무리한 추진보다 준비와 계획에 집중하세요." : "조용하고 차분한 달입니다. 한 해의 목표를 구체화하고 내실을 다지는 시간입니다."}` },
    { month: "2월 (癸丑月)", fortune: `축(丑)월은 겨울과 봄의 교차점. ${mainElement === "Wood" ? "봄의 기운이 서서히 올라오며 에너지가 준비됩니다. 기지개를 켜는 달입니다." : mainElement === "Earth" ? "토(土)의 달로, 당신의 기운과 어느 정도 공명합니다. 안정적인 흐름이 지속됩니다." : "조심스럽게 새 출발을 준비하는 달. 인내심을 발휘하세요."}` },
    { month: "3월 (甲寅月)", fortune: `봄이 시작되고 木 기운이 강해지는 달. ${mainElement === "Wood" ? "당신의 기운이 절정에 달하는 달. 새로운 시작, 새로운 만남, 새로운 도전에 최적입니다." : mainElement === "Fire" ? "목생화(木生火)로 에너지가 올라오는 달. 활발하게 움직이기 좋습니다." : mainElement === "Metal" ? "목극토(木克土... 木克金)로 다소 긴장감이 있는 달. 갈등이 생길 수 있으니 여유를 유지하세요." : "활발한 기운이 시작되는 달. 외부 활동과 만남이 늘어납니다."}` },
    { month: "4월 (乙卯月)", fortune: `卯月은 木의 기운이 가장 강한 달. ${mainElement === "Wood" ? "에너지가 넘치지만 그만큼 소진의 리스크도 높습니다. 체력 관리에 신경 쓰세요." : mainElement === "Fire" ? "목생화로 강한 에너지가 공급됩니다. 가장 활발하게 활동할 수 있는 달입니다." : "외부 자극이 많아지는 달. 휩쓸리지 않고 자신의 중심을 잡는 것이 중요합니다."}` },
    { month: "5월 (丙午月)", fortune: `병오월로 이 달이 2026년 중 火 기운이 가장 강한 달. ${mainElement === "Fire" ? "당신의 기운과 완벽히 일치하는 달. 무언가를 이루기에 최적이지만 과열 주의." : mainElement === "Wood" ? "목의 에너지가 화로 넘어가는 흐름이 강해집니다. 재물이 나가는 구조, 지출 관리 필요." : mainElement === "Metal" ? "화극금이 가장 강한 달. 스트레스와 압박이 절정에 달할 수 있습니다. 건강에 주의하세요." : "가장 활발하고 뜨거운 달. 에너지 과잉에 주의하면서 중요한 일에 집중하세요."}` },
    { month: "6월 (丁未月)", fortune: `미(未)월은 토(土)가 강해지는 달. ${mainElement === "Earth" ? "당신에게 편안한 에너지의 달. 안정감 속에서 하반기를 준비하세요." : mainElement === "Fire" ? "화생토로 에너지가 다소 흘러나가는 달. 속도를 줄이고 내실을 다질 시간입니다." : "상반기를 마무리하며 정리하는 달. 하반기 전략을 점검하기 좋은 시기입니다."}` },
    { month: "7월 (戊申月)", fortune: `신(申)월은 금(金)이 시작되는 달. ${mainElement === "Metal" ? "당신의 기운이 회복되기 시작하는 달. 하반기의 시작을 힘차게 끊을 수 있습니다." : mainElement === "Wood" ? "금극목(金克木)으로 다소 억제되는 달. 무리하게 밀어붙이기보다 방향을 재점검하세요." : "차분하고 이성적인 판단이 필요한 달. 하반기 목표를 구체화하세요."}` },
    { month: "8월 (己酉月)", fortune: `유(酉)월로 금(金)의 기운이 강한 달. ${mainElement === "Metal" ? "당신의 기운이 강해지는 달. 재물과 직업에서 긍정적인 흐름이 시작됩니다." : mainElement === "Fire" ? "금극화... 화극금이 반전되는 달. 잠시 숨을 고르며 재충전의 시간이 필요합니다." : "안정적이고 차분한 흐름의 달. 불필요한 갈등을 피하고 실속을 챙기세요."}` },
    { month: "9월 (庚戌月)", fortune: `술(戌)월은 토(土)와 금(金)이 교차하는 달. ${mainElement === "Earth" ? "토(土)의 기운이 다시 강해지면서 하반기 중 가장 안정적이고 풍요로운 달입니다." : mainElement === "Metal" ? "금의 기운이 여전히 지속되며, 재물과 관계에서 좋은 흐름이 이어집니다." : "하반기의 안정 구간. 중요한 결정과 계약을 이 시기에 검토해보세요."}` },
    { month: "10월 (辛亥月)", fortune: `해(亥)월은 수(水)가 시작되는 달. ${mainElement === "Water" ? "당신의 기운과 공명하는 달. 하반기 중 가장 편안하고 자신감 있게 움직이는 달입니다." : mainElement === "Metal" ? "금생수(金生水)로 에너지가 흘러나가지만, 좋은 인연이나 기회가 연결되는 달입니다." : "조용하지만 실속 있는 변화가 이루어지는 달. 재물운과 인간관계운이 개선됩니다."}` },
    { month: "11월 (壬子月)", fortune: `자(子)월로 수(水) 기운이 절정에 달하는 달. ${mainElement === "Water" ? "한 해 중 가장 능력이 빛나는 달. 중요한 업무 성과와 인정이 이 달에 집중됩니다." : mainElement === "Fire" ? "수극화가 강해지는 달. 지나친 무리보다 마무리에 집중하는 것이 좋습니다." : "한 해를 정리하고 마무리하는 흐름. 주변 사람들과 감사를 나누는 달입니다."}` },
    { month: "12월 (癸丑月)", fortune: `한 해를 마무리하는 달. 모든 원소가 서서히 에너지를 수습하는 시기입니다. ${mainElement === "Wood" ? "한 해의 성과를 정리하고 내년의 봄을 준비하세요. 주변 사람들과 따뜻한 시간을 보내세요." : mainElement === "Metal" ? "한 해의 도전을 성공적으로 마무리한 것에 대해 스스로를 인정해주세요. 재정 계획을 세우기 좋은 달." : "한 해의 마무리를 차분하게 맞이하세요. 가족과 가까운 이들에게 감사를 표현하는 달입니다."}` }
  ];

  const cautiousMap: Record<ElementType, string> = {
    Wood: `4~6월은 에너지 소진이 가장 빠른 시기입니다. 이 기간에는 과도한 약속, 무리한 지출, 건강을 해치는 생활 습관을 피하세요. 또한 7~8월은 금(金)의 기운이 강해지면서 목(木)을 억제하는 달로, 갑작스러운 결정이나 충동적 행동을 자제하는 것이 좋습니다.`,
    Fire: `5~6월(병오월·정미월)은 과열이 극에 달하는 시기입니다. 이 기간에는 감정적인 결정, 무리한 계획 추진, 지나친 경쟁 등을 조심하세요. 또한 9~10월 환절기에 체력이 급격히 떨어질 수 있으므로 건강 관리에 특별히 신경 쓰세요.`,
    Earth: `1~2월과 7~8월은 에너지가 소강되는 시기입니다. 이 달에는 무리한 투자나 급격한 변화보다 안정적인 흐름을 유지하는 것이 좋습니다. 5월(병오월)에는 지출이 늘어날 수 있으므로 재정 관리에 주의하세요.`,
    Metal: `4~6월은 화극금이 가장 강한 기간으로 스트레스와 압박이 절정에 달하는 시기입니다. 이 기간에는 건강, 감정 관리, 무리한 의사결정을 조심하세요. 1~2월에도 새로운 환경에 적응하느라 에너지가 많이 소모됩니다. 충분한 휴식이 필요합니다.`,
    Water: `4~5월은 화수의 충돌이 강한 기간으로 감정 기복이 심해질 수 있습니다. 이 시기에는 중요한 결정이나 계약을 피하고, 감정적 발언이나 행동에 주의하세요. 6~7월도 상대적으로 소극적인 흐름이 지속될 수 있으므로, 이 기간을 내실을 다지는 시간으로 활용하세요.`
  };

  const luckyPeriodMap: Record<ElementType, string> = {
    Wood: `3월(인묘월)과 9~10월이 가장 에너지가 좋은 시기입니다. 새로운 시작, 중요한 만남, 핵심 결정은 이 시기에 하는 것이 유리합니다. 또한 봄과 초가을에는 인간관계에서 귀인을 만날 가능성도 높습니다.`,
    Fire: `4~5월과 여름(6~8월)이 에너지가 가장 강한 시기입니다. 이 기간에 중요한 프레젠테이션, 도전, 새로운 시작을 계획하세요. 또한 11~12월에도 에너지가 회복되면서 좋은 흐름이 돌아옵니다.`,
    Earth: `하반기(9~11월)가 가장 풍요로운 시기입니다. 이 기간에 중요한 계약, 결정, 관계 발전 등을 추진하는 것이 유리합니다. 특히 9~10월은 재물운과 직업운 모두 좋은 흐름이 겹치는 최적의 달입니다.`,
    Metal: `9~11월이 가장 안정적이고 유리한 시기입니다. 상반기의 도전을 잘 넘기면, 이 기간에 보상과 인정이 따라옵니다. 10~11월에는 커리어 관련 중요한 기회가 찾아올 수 있으므로 미리 준비해두세요.`,
    Water: `10~11월이 가장 운이 강한 시기입니다. 이 기간에 중요한 도전이나 결정을 실행에 옮기는 것이 가장 효과적입니다. 또한 3월과 6~7월에도 비교적 안정적인 흐름이 있어 계획을 실행하기 좋은 달입니다.`
  };

  const actionAdviceMap: Record<ElementType, string> = {
    Wood: `첫째, 에너지의 총량을 관리하세요. 모든 것에 예스(Yes)라고 대답하기보다, 정말 중요한 것에만 집중적으로 시간과 에너지를 투자하세요. 둘째, 귀인을 알아보세요. 올해 주변에 등장하는 새로운 사람들 중에 당신의 미래에 중요한 역할을 할 사람이 있습니다. 열린 마음으로 관계를 만들되, 진심으로 대하세요. 셋째, 수익과 지출을 균형 있게 관리하세요. 들어오는 만큼 나가는 구조이므로, 가계부 또는 재정 계획을 더 꼼꼼하게 관리하는 것이 필요합니다. 넷째, 간과 근육 건강을 챙기세요. 정기 검진과 충분한 수면이 올해 컨디션 유지의 핵심입니다.`,
    Fire: `첫째, 집중력을 유지하세요. 관심사와 목표가 분산되기 쉬운 해이므로, 핵심 목표 하나를 정하고 흔들리지 마세요. 둘째, 감정 조절 습관을 만드세요. 화가 날 때는 즉시 반응하기보다 3분 멈추는 연습이 올해 관계와 커리어를 지킵니다. 셋째, 재정 계획을 세우세요. 수입보다 지출이 늘어날 수 있는 구조이므로, 매월 예산을 설정하고 충동 구매를 줄이는 노력이 필요합니다. 넷째, 체력 관리에 투자하세요. 과열 상태를 방지하는 데 규칙적인 운동, 충분한 수면, 명상이 큰 도움이 됩니다.`,
    Earth: `첫째, 찾아오는 기회를 놓치지 마세요. 올해는 외부에서 도움과 기회가 오는 구조입니다. 적극적으로 받아들이고, 감사하게 활용하세요. 둘째, 자신의 의견을 표현하는 연습을 하세요. 올해는 당신의 말과 결정이 주변에 더 큰 영향을 미칩니다. 필요할 때 명확하게 의사를 표현하세요. 셋째, 재테크를 시작하거나 강화하세요. 올해 재물운이 좋은 시기를 놓치지 마세요. 안정적인 저축 계획을 세우고, 소액 투자도 고려해보세요. 넷째, 소화기 건강을 챙기세요. 스트레스가 위장에 직접 나타나는 체질이므로, 정서적 안정과 규칙적인 식사가 건강의 핵심입니다.`,
    Metal: `첫째, 변화를 두려워하지 마세요. 올해의 압박과 도전은 당신을 더 강하게 만들기 위한 과정입니다. 변화를 피하기보다 정면으로 받아들이는 자세가 결국 더 큰 성취로 이어집니다. 둘째, 표현 방식을 부드럽게 하세요. 생각이 옳아도 전달 방식이 날카로우면 관계가 상할 수 있습니다. 소통 방식에 유연성을 더하는 연습이 올해 인간관계를 개선하는 열쇠입니다. 셋째, 하반기를 위한 준비를 상반기에 해두세요. 상반기의 도전을 버티며 준비하는 사람이 하반기에 빛납니다. 공부, 기술 향상, 네트워킹에 투자하세요. 넷째, 호흡기와 피부 건강을 챙기세요. 스트레스가 신체에 빠르게 반영되는 체질이므로, 규칙적인 운동과 충분한 수면이 필수입니다.`,
    Water: `첫째, 타이밍의 감각을 살리세요. 수(水)의 가장 큰 강점은 흐름을 읽는 능력입니다. 올해는 이 능력을 최대한 발휘하여, 나설 때와 물러설 때를 정확하게 판단하세요. 둘째, 자신을 더 적극적으로 표현하세요. 평소보다 조금 더 자신의 의견을 드러내고, 나서는 연습을 하세요. 하반기에 그것이 기회로 연결됩니다. 셋째, 장기 자산 관리 계획을 세우세요. 분석력이 뛰어난 당신에게 올해는 재테크와 자산 관리 계획을 정비하기 좋은 해입니다. 전문가의 도움을 받는 것도 좋습니다. 넷째, 신장과 허리 건강을 챙기세요. 수(水)의 기운이 소모될 때 가장 먼저 나타나는 신호가 허리와 무릎입니다. 충분한 휴식과 스트레칭을 생활화하세요.`
  };

  const summaryMap: Record<ElementType, string> = {
    Wood: `2026년은 뿌리를 지키면서 가지를 뻗는 해 — 내 것을 지키며 세상과 연결될 때 진짜 성장이 시작된다.`,
    Fire: `2026년은 뜨겁게 타오르되 재가 되지 않는 해 — 집중한 불꽃만이 어둠을 가장 멀리 밝힌다.`,
    Earth: `2026년은 받은 것을 키우고 나누는 해 — 당신 안에 들어온 기운들이 실질적인 결실이 되는 성숙의 한 해.`,
    Metal: `2026년은 불 속에서 제련되는 해 — 지금의 도전이 당신을 더 단단하고 빛나게 만드는 필수 과정이다.`,
    Water: `2026년은 깊은 물처럼 흘러가는 해 — 조용하지만 확실하게, 흐름을 읽는 자가 기회를 먼저 잡는다.`
  };

  return {
    overview: overviewMap[mainElement],
    keywords: keywordsMap[mainElement],
    firstHalf: firstHalfMap[mainElement],
    secondHalf: secondHalfMap[mainElement],
    career: careerMap[mainElement],
    wealth: wealthMap[mainElement],
    love: loveMap[mainElement],
    relationships: relationshipsMap[mainElement],
    health: healthMap[mainElement],
    travel: travelMap[mainElement],
    monthly: monthlyFortunes,
    cautiousPeriod: cautiousMap[mainElement],
    luckyPeriod: luckyPeriodMap[mainElement],
    actionAdvice: actionAdviceMap[mainElement],
    summary: summaryMap[mainElement],
  };
}

// Get past life archetype based on saju analysis
export function getPastLifeArchetype(
  mainElement: ElementType,
  tenGods: TenGod[],
  clashHarmony: ClashHarmony[],
  birthDate: string,
  name: string
): PastLifeArchetype {
  // Find the dominant ten god (most significant one from year or month pillar)
  const dominantTenGod = tenGods.length > 0 ? tenGods[0].name : "default";
  
  // Get the archetype based on main element and dominant ten god
  const elementArchetypes = pastLifeArchetypes[mainElement];
  let archetype = elementArchetypes[dominantTenGod] || elementArchetypes["default"];
  
  // Modify based on clash/harmony for more variation
  if (clashHarmony.some(ch => ch.type === "clash")) {
    // If there's a clash, add dramatic elements to the narrative
    archetype = {
      ...archetype,
      narrative: archetype.narrative + " 그러나 인생에는 큰 시련도 있었습니다. 그 시련 속에서 더욱 강해졌고, 지금 이 삶에서 그 교훈을 이어받고 있습니다.",
      karmaLesson: archetype.karmaLesson + " 특히 갈등을 피하지 말고 정면으로 해결하는 용기가 필요합니다."
    };
  }
  
  if (clashHarmony.some(ch => ch.type === "harmony")) {
    // If there's harmony, emphasize positive relationships
    archetype = {
      ...archetype,
      relationships: archetype.relationships + " 특별한 인연으로 맺어진 귀인들의 도움이 있었으며, 그 인연은 현생에도 이어지고 있습니다."
    };
  }
  
  return archetype;
}
