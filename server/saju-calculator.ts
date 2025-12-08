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

export interface SajuAnalysis {
  elements: ElementDistribution;
  mainElement: ElementType;
  weakness: ElementType;
  luckyColor: string;
  luckyDirection: string;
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
  calendarType: string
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

  return {
    elements,
    mainElement,
    weakness,
    luckyColor: elementColors[weakness],
    luckyDirection: elementDirections[weakness],
  };
}

// Calculate compatibility score between two profiles based on Five Elements theory
export function calculateCompatibility(
  profile1: SajuAnalysis,
  profile2: SajuAnalysis,
  relationType: "Romance" | "Business" | "Friendship"
): number {
  let score = 50; // Base score

  // If partner's main element matches your weakness (balancing effect) - very good
  if (profile1.weakness === profile2.mainElement) {
    score += 30;
  }
  
  // If your main element matches partner's weakness - mutual benefit
  if (profile1.mainElement === profile2.weakness) {
    score += 20;
  }

  // Element interaction bonuses
  const generativeCycles: Record<ElementType, ElementType> = {
    Wood: "Fire",   // Wood generates Fire
    Fire: "Earth",  // Fire generates Earth
    Earth: "Metal", // Earth generates Metal
    Metal: "Water", // Metal generates Water
    Water: "Wood",  // Water generates Wood
  };

  // Generative cycle bonus
  if (generativeCycles[profile1.mainElement] === profile2.mainElement) {
    score += 15;
  }
  if (generativeCycles[profile2.mainElement] === profile1.mainElement) {
    score += 15;
  }

  // Similar element distribution can be good for friendship/business
  if (relationType === "Friendship" || relationType === "Business") {
    const similarity = calculateElementSimilarity(profile1.elements, profile2.elements);
    score += similarity * 10;
  }

  // For romance, opposites attract more
  if (relationType === "Romance") {
    const difference = calculateElementDifference(profile1.elements, profile2.elements);
    score += difference * 8;
  }

  // Ensure score is between 0-100
  return Math.min(100, Math.max(0, Math.round(score)));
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
export function getLottoNumbers(mainElement: ElementType, birthDate: string, luckyNumber: number): number[] {
  const today = new Date();
  const dateString = today.toISOString().split('T')[0];
  
  // Create a seed from birthDate and today's date for consistent but daily-changing numbers
  const seed = simpleHash(birthDate + dateString + mainElement + "lotto");
  
  const numbers: Set<number> = new Set();
  
  // Always include the lucky number if it's between 1-45
  if (luckyNumber >= 1 && luckyNumber <= 45) {
    numbers.add(luckyNumber);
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
