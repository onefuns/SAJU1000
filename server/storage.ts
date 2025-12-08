import { type Profile, type InsertProfile, profiles } from "@shared/schema";
import { db } from "./db";
import { eq, ne, desc, and } from "drizzle-orm";

export type ProfileData = InsertProfile & {
  zodiac: string;
  age: number;
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
  mainElement: string;
  weakness: string;
  luckyColor: string;
  luckyDirection: string;
};

export interface IStorage {
  upsertProfile(profile: ProfileData): Promise<Profile>;
  getProfile(id: string): Promise<Profile | undefined>;
  getAllProfiles(excludeId?: string): Promise<Profile[]>;
  getRecentProfiles(limit: number, excludeId?: string): Promise<Profile[]>;
}

export class DatabaseStorage implements IStorage {
  async upsertProfile(profileData: ProfileData): Promise<Profile> {
    const [profile] = await db.insert(profiles)
      .values(profileData)
      .onConflictDoUpdate({
        target: [profiles.name, profiles.birthDate, profiles.birthTime],
        set: {
          calendarType: profileData.calendarType,
          gender: profileData.gender,
          zodiac: profileData.zodiac,
          age: profileData.age,
          wood: profileData.wood,
          fire: profileData.fire,
          earth: profileData.earth,
          metal: profileData.metal,
          water: profileData.water,
          mainElement: profileData.mainElement,
          weakness: profileData.weakness,
          luckyColor: profileData.luckyColor,
          luckyDirection: profileData.luckyDirection,
        },
      })
      .returning();
    return profile;
  }

  async getProfile(id: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.id, id));
    return profile;
  }

  async getAllProfiles(excludeId?: string): Promise<Profile[]> {
    if (excludeId) {
      return await db.select().from(profiles).where(ne(profiles.id, excludeId)).orderBy(desc(profiles.createdAt));
    }
    return await db.select().from(profiles).orderBy(desc(profiles.createdAt));
  }

  async getRecentProfiles(limit: number, excludeId?: string): Promise<Profile[]> {
    if (excludeId) {
      return await db.select().from(profiles).where(ne(profiles.id, excludeId)).orderBy(desc(profiles.createdAt)).limit(limit);
    }
    return await db.select().from(profiles).orderBy(desc(profiles.createdAt)).limit(limit);
  }
}

export const storage = new DatabaseStorage();
