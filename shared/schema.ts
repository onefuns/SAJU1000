import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, uniqueIndex } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const profiles = pgTable("profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  birthDate: text("birth_date").notNull(),
  birthTime: text("birth_time").notNull(),
  calendarType: text("calendar_type").notNull(),
  gender: text("gender").notNull(),
  
  // Derived from birthDate
  zodiac: text("zodiac").notNull(),
  age: integer("age").notNull(),
  
  // Five Elements Distribution (0-100 each, sum to 100)
  wood: integer("wood").notNull(),
  fire: integer("fire").notNull(),
  earth: integer("earth").notNull(),
  metal: integer("metal").notNull(),
  water: integer("water").notNull(),
  
  // Derived Saju Information
  mainElement: text("main_element").notNull(),
  weakness: text("weakness").notNull(),
  luckyColor: text("lucky_color").notNull(),
  luckyDirection: text("lucky_direction").notNull(),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => [
  uniqueIndex("unique_profile").on(table.name, table.birthDate, table.birthTime, table.calendarType),
]);

export const insertProfileSchema = createInsertSchema(profiles).omit({
  id: true,
  zodiac: true,
  age: true,
  wood: true,
  fire: true,
  earth: true,
  metal: true,
  water: true,
  mainElement: true,
  weakness: true,
  luckyColor: true,
  luckyDirection: true,
  createdAt: true,
});

export type InsertProfile = z.infer<typeof insertProfileSchema>;
export type Profile = typeof profiles.$inferSelect;
