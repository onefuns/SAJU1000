import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Types
export type ElementType = "Wood" | "Fire" | "Earth" | "Metal" | "Water";
export type RelationType = "Romance" | "Business" | "Friendship";

export interface SajuProfile {
  name: string;
  birthDate: Date;
  elements: {
    wood: number;
    fire: number;
    earth: number;
    metal: number;
    water: number;
  };
  mainElement: ElementType; // Il-gan (Day Master)
  weakness: ElementType; // Yongsin (Useful God) usually balances the excess
  luckyColor: string;
  luckyDirection: string;
}

export interface MatchProfile {
  id: string;
  name: string;
  age: number;
  compatibility: number; // 0-100
  relationType: RelationType;
  mainElement: ElementType;
  description: string;
  avatarUrl?: string;
}

// Mock Logic
// In a real app, this would use the sexagenary cycle (Gan-Zhi) algorithm.
// Here, we hash the input to get a deterministic result.

function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

export function calculateSaju(name: string, date: Date): SajuProfile {
  const seed = simpleHash(name + date.toISOString());
  
  // Generate random-ish distribution that sums to 100
  const r1 = (seed % 100);
  const r2 = ((seed >> 2) % (100 - r1));
  const r3 = ((seed >> 4) % (100 - r1 - r2));
  const r4 = ((seed >> 6) % (100 - r1 - r2 - r3));
  const r5 = 100 - r1 - r2 - r3 - r4;

  const elementsRaw = [r1, r2, r3, r4, r5];
  // Shuffle based on seed to mix up which element gets which value
  const shuffled = [0, 1, 2, 3, 4].sort(() => (seed % 3) - 1).map(i => elementsRaw[i]);

  const elementTypes: ElementType[] = ["Wood", "Fire", "Earth", "Metal", "Water"];
  
  // Identify strongest as main (simplification)
  const maxVal = Math.max(...shuffled);
  const mainIdx = shuffled.indexOf(maxVal);
  
  // Identify weakest as "needed" (Yongsin simplification)
  const minVal = Math.min(...shuffled);
  const weakIdx = shuffled.indexOf(minVal);

  const colors = {
    Wood: "Green/Blue",
    Fire: "Red/Pink",
    Earth: "Yellow/Brown",
    Metal: "White/Silver",
    Water: "Black/Navy"
  };

  const directions = {
    Wood: "East",
    Fire: "South",
    Earth: "Center",
    Metal: "West",
    Water: "North"
  };

  return {
    name,
    birthDate: date,
    elements: {
      wood: shuffled[0],
      fire: shuffled[1],
      earth: shuffled[2],
      metal: shuffled[3],
      water: shuffled[4],
    },
    mainElement: elementTypes[mainIdx],
    weakness: elementTypes[weakIdx],
    luckyColor: colors[elementTypes[weakIdx]],
    luckyDirection: directions[elementTypes[weakIdx]],
  };
}

export function getMatches(userProfile: SajuProfile): MatchProfile[] {
  // Generate mock matches
  const matches: MatchProfile[] = [
    {
      id: "1",
      name: "Ji-min",
      age: 28,
      compatibility: 95,
      relationType: "Romance",
      mainElement: userProfile.weakness, // Opposites attract/balance
      description: "Their energy perfectly balances your missing elements.",
    },
    {
      id: "2",
      name: "Min-jun",
      age: 32,
      compatibility: 88,
      relationType: "Business",
      mainElement: "Earth",
      description: "A steady partner who brings stability to your ventures.",
    },
    {
      id: "3",
      name: "So-yeon",
      age: 26,
      compatibility: 82,
      relationType: "Friendship",
      mainElement: "Wood",
      description: "Growth-oriented connection that will help you expand.",
    },
     {
      id: "4",
      name: "Hyun-woo",
      age: 30,
      compatibility: 91,
      relationType: "Romance",
      mainElement: "Water",
      description: "Deep emotional connection and fluid understanding.",
    },
  ];

  return matches;
}
