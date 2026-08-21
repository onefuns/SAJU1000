import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage.js";
import { insertProfileSchema } from "../shared/schema.js";
import { calculateSaju, calculateCompatibility, calculateZodiac, getPersonalityInterpretation, getDailyFortune, getLottoNumbers, getLifeFortune, getMarriageFortune, get2026TojongBigyeol, getCompatibilityReasons, getPastLifeArchetype, getZodiacAnimalFortune, getStarSignFortune, generate2026AnnualReport, ElementType, ElementDistribution, ZodiacAnimal } from "./saju-calculator.js";
import { z } from "zod";

// 상생 (Generative cycles)
const generativeCycles: Record<string, string> = {
  Wood: "Fire",   // 목생화
  Fire: "Earth",  // 화생토
  Earth: "Metal", // 토생금
  Metal: "Water", // 금생수
  Water: "Wood",  // 수생목
};

// 오행별 궁합 카테고리
// 친구 궁합: 목/화 (성장, 창의, 활력) - 비겁, 식상과 어울림
// 비즈니스 궁합: 토/금/수 (안정, 결단, 지혜) - 재성, 관성과 어울림
const friendshipElements = ["Wood", "Fire"];
const businessElements = ["Earth", "Metal", "Water"];

// 십성 기반 궁합 판단
// 비겁(비견, 겁재) + 식상(식신, 상관) = 친구 궁합
// 재성(편재, 정재) + 관성(편관, 정관) = 비즈니스 궁합
function getTenGodCategory(mainElement1: string, mainElement2: string): "friendship" | "business" | "neutral" {
  const elementOrder = ["Wood", "Fire", "Earth", "Metal", "Water"];
  const idx1 = elementOrder.indexOf(mainElement1);
  const idx2 = elementOrder.indexOf(mainElement2);
  
  if (idx1 === -1 || idx2 === -1) return "neutral";
  
  const diff = (idx2 - idx1 + 5) % 5;
  
  // diff 0: 비겁 (같은 원소) - 친구
  // diff 1: 식상 (내가 생함) - 친구
  // diff 2: 재성 (내가 극함) - 비즈니스
  // diff 3: 관성 (나를 극함) - 비즈니스
  // diff 4: 인성 (나를 생함) - 중립 (친구/비즈니스 둘 다 가능)
  
  if (diff === 0 || diff === 1) return "friendship";
  if (diff === 2 || diff === 3) return "business";
  return "neutral"; // 인성은 중립
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Health check endpoint for deployment
  app.get("/api/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      timestamp: new Date().toISOString(),
      env: {
        DATABASE_URL: process.env.DATABASE_URL ? "set" : "MISSING",
        NODE_ENV: process.env.NODE_ENV ?? "not set",
      },
    });
  });

  // Create or update a profile with saju analysis (atomic upsert)
  app.post("/api/profiles", async (req, res) => {
    try {
      const validatedData = insertProfileSchema.parse(req.body);

      // Calculate Saju (Four Pillars) information with advanced analysis
      const sajuAnalysis = calculateSaju(
        validatedData.name,
        validatedData.birthDate,
        validatedData.birthTime,
        validatedData.calendarType,
        validatedData.gender
      );

      // Calculate zodiac and age from birthDate
      const zodiacInfo = calculateZodiac(validatedData.birthDate);
      const zodiac = zodiacInfo.korean;
      const age = calculateAge(validatedData.birthDate);

      // Atomic upsert - insert or update on conflict
      const profile = await storage.upsertProfile({
        ...validatedData,
        zodiac,
        age,
        ...sajuAnalysis.elements,
        mainElement: sajuAnalysis.mainElement,
        weakness: sajuAnalysis.weakness,
        luckyColor: sajuAnalysis.luckyColor,
        luckyDirection: sajuAnalysis.luckyDirection,
      });

      console.log(`Upserted profile: ${profile.id}`);
      res.json(profile);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: error.errors });
      } else {
        console.error("Error creating/updating profile:", error);
        const detail = error instanceof Error ? error.message : String(error);
        res.status(500).json({ error: "Failed to create/update profile", detail });
      }
    }
  });

  // Get profile by ID
  app.get("/api/profiles/:id", async (req, res) => {
    try {
      const profile = await storage.getProfile(req.params.id);
      
      if (!profile) {
        return res.status(404).json({ error: "Profile not found" });
      }

      // zodiac and age are now stored in DB
      const zodiacInfo = calculateZodiac(profile.birthDate);
      
      // Get personality interpretation based on main element
      const personality = getPersonalityInterpretation(profile.mainElement as ElementType);
      
      // Get today's fortune
      const dailyFortune = getDailyFortune(profile.mainElement as ElementType, profile.birthDate);
      
      // Get lotto 645 recommendation (includes number with lucky digit)
      const lottoNumbers = getLottoNumbers(profile.mainElement as ElementType, profile.birthDate, profile.name, dailyFortune.luckyNumber);
      
      // Get life fortune and marriage fortune
      const elements: ElementDistribution = {
        wood: profile.wood,
        fire: profile.fire,
        earth: profile.earth,
        metal: profile.metal,
        water: profile.water,
      };
      const lifeFortune = getLifeFortune(profile.mainElement as ElementType, elements);
      const marriageFortune = getMarriageFortune(profile.mainElement as ElementType, profile.gender, elements, profile.birthDate);
      const tojongBigyeol2026 = get2026TojongBigyeol(profile.mainElement as ElementType, profile.birthDate);
      
      // Get advanced saju analysis (십성, 일지, 충합, 대운)
      const advancedSaju = calculateSaju(
        profile.name,
        profile.birthDate,
        profile.birthTime,
        profile.calendarType,
        profile.gender
      );
      
      // Get past life archetype based on saju analysis
      const pastLife = getPastLifeArchetype(
        profile.mainElement as ElementType,
        advancedSaju.tenGods || [],
        advancedSaju.clashHarmony || [],
        profile.birthDate,
        profile.name
      );
      
      // Get zodiac animal fortune (띠별운세)
      const zodiacAnimalFortune = getZodiacAnimalFortune(
        zodiacInfo.animal as ZodiacAnimal,
        profile.birthDate
      );
      
      // Get star sign fortune (별자리운세)
      const starSignFortune = getStarSignFortune(profile.birthDate);

      // Generate 2026 annual fortune report
      const annualReport2026 = generate2026AnnualReport(
        profile.mainElement as ElementType,
        elements,
        profile.gender,
        profile.birthDate,
        profile.name,
        advancedSaju.fourPillars,
        zodiacInfo.animal
      );
      
      res.json({ 
        ...profile, 
        zodiacInfo, 
        personality, 
        dailyFortune, 
        lottoNumbers, 
        lifeFortune, 
        marriageFortune, 
        tojongBigyeol2026,
        fourPillars: advancedSaju.fourPillars,
        tenGods: advancedSaju.tenGods,
        dayBranch: advancedSaju.dayBranch,
        clashHarmony: advancedSaju.clashHarmony,
        majorLuck: advancedSaju.majorLuck,
        pastLife,
        zodiacAnimalFortune,
        starSignFortune,
        annualReport2026
      });
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ error: "Failed to fetch profile" });
    }
  });

  // Get matches for a profile
  app.get("/api/profiles/:id/matches", async (req, res) => {
    try {
      const userProfile = await storage.getProfile(req.params.id);
      
      if (!userProfile) {
        return res.status(404).json({ error: "Profile not found" });
      }

      // Get ALL profiles to match with (전체 회원에서 매칭)
      const otherProfiles = await storage.getAllProfiles(req.params.id);

      // Deduplicate by name + birthDate + birthTime (keep the most recent entry)
      const uniqueProfiles = otherProfiles.reduce((acc, profile) => {
        const key = `${profile.name}-${profile.birthDate}-${profile.birthTime}`;
        if (!acc.has(key)) {
          acc.set(key, profile);
        }
        return acc;
      }, new Map<string, typeof otherProfiles[0]>());
      
      const deduplicatedProfiles = Array.from(uniqueProfiles.values());

      // Calculate compatibility for each profile
      const userSaju = {
        elements: {
          wood: userProfile.wood,
          fire: userProfile.fire,
          earth: userProfile.earth,
          metal: userProfile.metal,
          water: userProfile.water,
        },
        mainElement: userProfile.mainElement as any,
        weakness: userProfile.weakness as any,
        luckyColor: userProfile.luckyColor,
        luckyDirection: userProfile.luckyDirection,
      };

      // Separate profiles by gender for different match types
      // Only male-female pairs are considered opposite gender (case-insensitive)
      const isOppositeGender = (gender1: string, gender2: string) => {
        const g1 = gender1?.toLowerCase();
        const g2 = gender2?.toLowerCase();
        const validGenders = ["male", "female"];
        if (!validGenders.includes(g1) || !validGenders.includes(g2)) {
          return false;
        }
        return (g1 === "male" && g2 === "female") || (g1 === "female" && g2 === "male");
      };
      
      // Calculate full saju for user (including dayBranch for compatibility analysis)
      const userFullSaju = calculateSaju(
        userProfile.name,
        userProfile.birthDate,
        userProfile.birthTime,
        userProfile.calendarType,
        userProfile.gender
      );
      
      const allMatches = deduplicatedProfiles.map(profile => {
        // Calculate full saju for profile (including dayBranch)
        const profileFullSaju = calculateSaju(
          profile.name,
          profile.birthDate,
          profile.birthTime,
          profile.calendarType,
          profile.gender
        );
        
        const profileSaju = {
          elements: {
            wood: profile.wood,
            fire: profile.fire,
            earth: profile.earth,
            metal: profile.metal,
            water: profile.water,
          },
          mainElement: profile.mainElement as any,
          weakness: profile.weakness as any,
          luckyColor: profile.luckyColor,
          luckyDirection: profile.luckyDirection,
          dayBranch: profileFullSaju.dayBranch,
          fourPillars: profileFullSaju.fourPillars,
          tenGods: profileFullSaju.tenGods,
        };

        // Determine relation type - 각 프로필을 세 카테고리에 모두 표시
        // 모든 프로필은 세 가지 관계 유형 중 하나로 분류
        const tenGodCategory = getTenGodCategory(userProfile.mainElement, profile.mainElement);
        
        // 각 프로필에 대해 세 가지 관계 유형 모두 계산
        // 이성이면 연애, 십성에 따라 친구/비즈니스
        let relationType: "Romance" | "Business" | "Friendship";
        
        if (isOppositeGender(userProfile.gender, profile.gender)) {
          // 이성은 연애 궁합
          relationType = "Romance";
        } else {
          // 동성은 십성에 따라 친구 또는 비즈니스
          if (tenGodCategory === "business") {
            relationType = "Business";
          } else if (tenGodCategory === "friendship") {
            relationType = "Friendship";
          } else {
            // neutral (인성) - 비즈니스 원소면 비즈니스, 아니면 친구
            const userIsBusinessElement = businessElements.includes(userProfile.mainElement);
            const profileIsBusinessElement = businessElements.includes(profile.mainElement);
            if (userIsBusinessElement || profileIsBusinessElement) {
              relationType = "Business";
            } else {
              relationType = "Friendship";
            }
          }
        }

        // Use full saju for compatibility calculation (includes dayBranch, tenGods, etc.)
        const userSajuWithDayBranch = {
          ...userSaju,
          dayBranch: userFullSaju.dayBranch,
          fourPillars: userFullSaju.fourPillars,
          tenGods: userFullSaju.tenGods,
        };
        
        const compatibility = calculateCompatibility(userSajuWithDayBranch, profileSaju, relationType);

        // Use stored zodiac/age from DB, calculate zodiacInfo for full details
        const zodiacInfo = calculateZodiac(profile.birthDate);
        
        // Get detailed compatibility reasons (with full saju data for dayBranch analysis)
        const compatibilityReasons = getCompatibilityReasons(
          userProfile.name,
          profile.name,
          userSajuWithDayBranch,
          profileSaju,
          relationType
        );
        
        return {
          id: profile.id,
          name: profile.name,
          gender: profile.gender,
          birthDate: profile.birthDate,
          birthTime: profile.birthTime,
          age: profile.age,
          zodiac: zodiacInfo,
          compatibility,
          compatibilityReasons,
          relationType,
          mainElement: profile.mainElement,
          weakness: profile.weakness,
          luckyColor: profile.luckyColor,
          luckyDirection: profile.luckyDirection,
          wood: profile.wood,
          fire: profile.fire,
          earth: profile.earth,
          metal: profile.metal,
          water: profile.water,
          description: generateMatchDescription(userSaju, profileSaju, relationType),
        };
      });

      // Separate matches by category - show top 30 per category (sorted by compatibility)
      const MAX_PER_CATEGORY = 30;
      
      const romanceMatches = allMatches
        .filter(m => m.relationType === "Romance")
        .sort((a, b) => b.compatibility - a.compatibility)
        .slice(0, MAX_PER_CATEGORY);
      
      const friendshipMatches = allMatches
        .filter(m => m.relationType === "Friendship")
        .sort((a, b) => b.compatibility - a.compatibility)
        .slice(0, MAX_PER_CATEGORY);
      
      const businessMatches = allMatches
        .filter(m => m.relationType === "Business")
        .sort((a, b) => b.compatibility - a.compatibility)
        .slice(0, MAX_PER_CATEGORY);

      // Return categorized matches
      res.json({
        romance: romanceMatches,
        friendship: friendshipMatches,
        business: businessMatches,
        all: [...romanceMatches, ...friendshipMatches, ...businessMatches].sort((a, b) => b.compatibility - a.compatibility)
      });
    } catch (error) {
      console.error("Error fetching matches:", error);
      res.status(500).json({ error: "Failed to fetch matches" });
    }
  });

  return httpServer;
}

function calculateAge(birthDate: string): number {
  const birth = new Date(birthDate);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  
  return age;
}

function generateMatchDescription(
  user: any,
  match: any,
  relationType: "Romance" | "Business" | "Friendship"
): string {
  const descriptions = {
    Romance: [
      "Their energy perfectly balances your missing elements.",
      "Deep emotional connection through complementary forces.",
      "Harmonious balance that creates lasting bonds.",
      "Natural chemistry through elemental attraction.",
    ],
    Business: [
      "A steady partner who brings stability to your ventures.",
      "Mutual strength in business endeavors.",
      "Strategic partnership with aligned goals.",
      "Professional synergy through shared elements.",
    ],
    Friendship: [
      "Growth-oriented connection that will help you expand.",
      "Supportive friendship with natural understanding.",
      "Similar energies create strong camaraderie.",
      "Long-lasting friendship through shared values.",
    ],
  };

  // Pick description based on hash
  const hash = (user.mainElement + match.mainElement).length;
  const options = descriptions[relationType];
  return options[hash % options.length];
}
