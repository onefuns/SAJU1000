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

export function calculateSaju(
  name: string,
  birthDate: string,
  birthTime: string,
  calendarType: string
): SajuAnalysis {
  // Create a seed from input data
  const seed = simpleHash(name + birthDate + birthTime + calendarType);
  
  // Generate pseudo-random distribution that sums to 100
  const r1 = seed % 30;
  const r2 = ((seed >> 2) % 25) + 5;
  const r3 = ((seed >> 4) % 20) + 10;
  const r4 = ((seed >> 6) % 15) + 10;
  const r5 = 100 - r1 - r2 - r3 - r4;

  const elementsRaw = [r1, r2, r3, r4, Math.max(0, r5)];
  
  // Ensure sum is exactly 100
  const total = elementsRaw.reduce((a, b) => a + b, 0);
  const normalized = elementsRaw.map(v => Math.round((v / total) * 100));
  const diff = 100 - normalized.reduce((a, b) => a + b, 0);
  normalized[0] += diff; // Adjust first element to ensure exact 100

  // Shuffle based on seed to mix up which element gets which value
  const shuffleIndices = [0, 1, 2, 3, 4].sort(() => (seed % 3) - 1);
  const shuffled = shuffleIndices.map(i => normalized[i]);

  const elements: ElementDistribution = {
    wood: shuffled[0],
    fire: shuffled[1],
    earth: shuffled[2],
    metal: shuffled[3],
    water: shuffled[4],
  };

  const elementTypes: ElementType[] = ["Wood", "Fire", "Earth", "Metal", "Water"];
  const elementValues = Object.values(elements);
  
  // Identify strongest as main element
  const maxVal = Math.max(...elementValues);
  const mainIdx = elementValues.indexOf(maxVal);
  const mainElement = elementTypes[mainIdx];
  
  // Identify weakest as needed element (Yongsin/용신)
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
