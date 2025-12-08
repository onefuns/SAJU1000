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
// Each entry: [month, day] represents the approximate start date of each solar term
// These are approximate values for modern years
const solarTerms: { month: number; day: number; branchIndex: number }[] = [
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
  { month: 1, day: 6, branchIndex: 1 },   // 소한(小寒) - 丑月 시작
];

// Get month branch index based on solar terms (절기)
function getMonthBranchIndex(month: number, day: number): number {
  // Find which solar term period the date falls into
  for (let i = solarTerms.length - 1; i >= 0; i--) {
    const term = solarTerms[i];
    if (month > term.month || (month === term.month && day >= term.day)) {
      return term.branchIndex;
    }
  }
  // Before 소한 (early January) - still 丑月
  return 1;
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

// Calculate the day stem index using a simplified algorithm
function getDayStemIndex(year: number, month: number, day: number): number {
  const baseDate = new Date(1900, 0, 31); // Reference date: 1900-01-31 was 甲子 day
  const targetDate = new Date(year, month - 1, day);
  const diffDays = Math.floor((targetDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));
  return ((diffDays % 10) + 10) % 10;
}

// Calculate the day branch index
function getDayBranchIndex(year: number, month: number, day: number): number {
  const baseDate = new Date(1900, 0, 31);
  const targetDate = new Date(year, month - 1, day);
  const diffDays = Math.floor((targetDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24));
  return ((diffDays % 12) + 12) % 12;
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

  // Hour pillar first (need to check for 子時 which starts the next day)
  const hourBranchIdx = birthTimeToIndex[birthTime] ?? -1;
  
  // 子時(자시, 23:00-01:00)는 다음 날의 첫 시간으로 취급
  // 사주에서는 자시가 새로운 날의 시작
  if (birthTime === "rat") {
    // Advance to next day for saju calculation
    const nextDay = new Date(year, month - 1, day + 1);
    year = nextDay.getFullYear();
    month = nextDay.getMonth() + 1;
    day = nextDay.getDate();
  }

  // Calculate Four Pillars
  const yearStemIdx = getYearStemIndex(year);
  const yearBranchIdx = getYearBranchIndex(year);
  
  // Month branch based on solar terms (절기)
  const monthBranchIdx = getMonthBranchIndex(month, day);
  const monthStemIdx = getMonthStemIndex(yearStemIdx, monthBranchIdx);
  
  // Day pillar
  const dayStemIdx = getDayStemIndex(year, month, day);
  const dayBranchIdx = getDayBranchIndex(year, month, day);
  
  // Hour stem based on day stem
  const hourStemIdx = hourBranchIdx >= 0 ? getHourStemIndex(dayStemIdx, hourBranchIdx) : -1;

  // Count elements from all pillars
  const elementCounts: Record<ElementType, number> = {
    Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0
  };

  // Year pillar - heavenly stem + earthly branch hidden stems
  elementCounts[heavenlyStems[yearStemIdx].element] += 15;
  earthlyBranches[yearBranchIdx].hiddenStems.forEach(stem => {
    elementCounts[stem.element] += stem.weight;
  });

  // Month pillar - heavenly stem + earthly branch hidden stems
  elementCounts[heavenlyStems[monthStemIdx].element] += 15;
  earthlyBranches[monthBranchIdx].hiddenStems.forEach(stem => {
    elementCounts[stem.element] += stem.weight;
  });

  // Day pillar (most important - represents self)
  elementCounts[heavenlyStems[dayStemIdx].element] += 20;
  earthlyBranches[dayBranchIdx].hiddenStems.forEach(stem => {
    elementCounts[stem.element] += stem.weight;
  });

  // Hour pillar (if known)
  if (hourStemIdx >= 0 && hourBranchIdx >= 0) {
    elementCounts[heavenlyStems[hourStemIdx].element] += 10;
    earthlyBranches[hourBranchIdx].hiddenStems.forEach(stem => {
      elementCounts[stem.element] += stem.weight;
    });
  } else {
    // Distribute evenly if unknown
    elementCounts.Wood += 4;
    elementCounts.Fire += 4;
    elementCounts.Earth += 4;
    elementCounts.Metal += 4;
    elementCounts.Water += 4;
  }

  // Normalize to 100
  const total = Object.values(elementCounts).reduce((a, b) => a + b, 0);
  const elements: ElementDistribution = {
    wood: Math.round((elementCounts.Wood / total) * 100),
    fire: Math.round((elementCounts.Fire / total) * 100),
    earth: Math.round((elementCounts.Earth / total) * 100),
    metal: Math.round((elementCounts.Metal / total) * 100),
    water: Math.round((elementCounts.Water / total) * 100),
  };

  // Adjust for rounding
  const sum = elements.wood + elements.fire + elements.earth + elements.metal + elements.water;
  if (sum !== 100) {
    elements.earth += (100 - sum);
  }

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
  return Math.max(0, 1 - (diff / 200));
}

function calculateElementDifference(e1: ElementDistribution, e2: ElementDistribution): number {
  const diff = Math.abs(e1.wood - e2.wood) +
               Math.abs(e1.fire - e2.fire) +
               Math.abs(e1.earth - e2.earth) +
               Math.abs(e1.metal - e2.metal) +
               Math.abs(e1.water - e2.water);
  
  // Higher difference = better for romance (0-1 scale)
  return Math.min(1, diff / 200);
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
