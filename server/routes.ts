import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProfileSchema } from "@shared/schema";
import { calculateSaju, calculateCompatibility, calculateZodiac, getPersonalityInterpretation, getDailyFortune, getLottoNumbers, getLifeFortune, getMarriageFortune, get2026TojongBigyeol, getCompatibilityReasons, ElementType, ElementDistribution } from "./saju-calculator";
import { z } from "zod";

// 상생 (Generative cycles) - used for business compatibility
const generativeCycles: Record<string, string> = {
  Wood: "Fire",   // 목생화
  Fire: "Earth",  // 화생토
  Earth: "Metal", // 토생금
  Metal: "Water", // 금생수
  Water: "Wood",  // 수생목
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Health check endpoint for deployment
  app.get("/api/health", (_req, res) => {
    res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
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
        res.status(500).json({ error: "Failed to create/update profile" });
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
      
      // Get lotto 645 recommendation (includes lucky number)
      const lottoNumbers = getLottoNumbers(profile.mainElement as ElementType, profile.birthDate, dailyFortune.luckyNumber);
      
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
        majorLuck: advancedSaju.majorLuck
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
      
      const allMatches = deduplicatedProfiles.map(profile => {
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
        };

        // Determine relation type based on gender and elements
        let relationType: "Romance" | "Business" | "Friendship" = "Friendship";
        
        // Romance: only for opposite gender with complementary elements
        if (isOppositeGender(userProfile.gender, profile.gender) &&
            (userProfile.weakness === profile.mainElement || userProfile.mainElement === profile.weakness)) {
          relationType = "Romance";
        }
        // Business: productive element combinations (상생 관계) or stable combinations
        // 목생화, 화생토, 토생금, 금생수, 수생목 - generative cycles good for business
        else if (
          // Earth/Metal stability combinations
          ((userProfile.mainElement === "Earth" || userProfile.mainElement === "Metal") &&
           (profile.mainElement === "Earth" || profile.mainElement === "Metal")) ||
          // Water/Metal precision and strategy
          ((userProfile.mainElement === "Water" || userProfile.mainElement === "Metal") &&
           (profile.mainElement === "Water" || profile.mainElement === "Metal")) ||
          // Same element = mutual understanding in work
          (userProfile.mainElement === profile.mainElement) ||
          // Generative cycle - one helps the other grow (상생)
          (generativeCycles[userProfile.mainElement as keyof typeof generativeCycles] === profile.mainElement) ||
          (generativeCycles[profile.mainElement as keyof typeof generativeCycles] === userProfile.mainElement)
        ) {
          relationType = "Business";
        }

        const compatibility = calculateCompatibility(userSaju, profileSaju, relationType);

        // Use stored zodiac/age from DB, calculate zodiacInfo for full details
        const zodiacInfo = calculateZodiac(profile.birthDate);
        
        // Get detailed compatibility reasons
        const compatibilityReasons = getCompatibilityReasons(
          userProfile.name,
          profile.name,
          userSaju,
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

      // Separate matches by category - only show 90% or higher compatibility (전체 회원 중 90% 이상만)
      // 카테고리별 최대 20명까지만 표시
      const MIN_COMPATIBILITY = 90;
      const MAX_PER_CATEGORY = 20;
      
      const romanceMatches = allMatches
        .filter(m => m.relationType === "Romance" && m.compatibility >= MIN_COMPATIBILITY)
        .sort((a, b) => b.compatibility - a.compatibility)
        .slice(0, MAX_PER_CATEGORY);
      
      const friendshipMatches = allMatches
        .filter(m => m.relationType === "Friendship" && m.compatibility >= MIN_COMPATIBILITY)
        .sort((a, b) => b.compatibility - a.compatibility)
        .slice(0, MAX_PER_CATEGORY);
      
      const businessMatches = allMatches
        .filter(m => m.relationType === "Business" && m.compatibility >= MIN_COMPATIBILITY)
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
