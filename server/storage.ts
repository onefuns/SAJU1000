import { type Profile, type InsertProfile, profiles } from "@shared/schema";
import { db } from "./db";
import { eq, ne, desc } from "drizzle-orm";

export interface IStorage {
  createProfile(profile: InsertProfile & {
    wood: number;
    fire: number;
    earth: number;
    metal: number;
    water: number;
    mainElement: string;
    weakness: string;
    luckyColor: string;
    luckyDirection: string;
  }): Promise<Profile>;
  getProfile(id: string): Promise<Profile | undefined>;
  getAllProfiles(excludeId?: string): Promise<Profile[]>;
  getRecentProfiles(limit: number, excludeId?: string): Promise<Profile[]>;
}

export class DatabaseStorage implements IStorage {
  async createProfile(profileData: InsertProfile & {
    wood: number;
    fire: number;
    earth: number;
    metal: number;
    water: number;
    mainElement: string;
    weakness: string;
    luckyColor: string;
    luckyDirection: string;
  }): Promise<Profile> {
    const [profile] = await db.insert(profiles).values(profileData).returning();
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
