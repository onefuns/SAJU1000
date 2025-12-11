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
