import { pgTable, text, serial, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Raw data scraped from Danawa
export const monthlyModels = pgTable("monthly_models", {
  id: serial("id").primaryKey(),
  month: text("month").notNull(), // YYYY-MM
  nation: text("nation").notNull(), // 'domestic' | 'export'
  model: text("model").notNull(),
  sales: integer("sales").notNull(),
  prevSales: integer("prev_sales").notNull(),
  momAbs: integer("mom_abs").notNull(),
  momPct: real("mom_pct").notNull(),
  rank: integer("rank").notNull(),
  url: text("url").notNull(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Processed radar scores
export const radar = pgTable("radar", {
  id: serial("id").primaryKey(),
  month: text("month").notNull(),
  nation: text("nation").notNull(), // 'domestic' | 'export'
  model: text("model").notNull(),
  score: real("score").notNull(),
  momAbs: integer("mom_abs").notNull(),
  momPct: real("mom_pct").notNull(),
  rankChange: integer("rank_change").notNull(),
  sales: integer("sales").notNull(),
  url: text("url").notNull(),
});

export const insertMonthlyModelSchema = createInsertSchema(monthlyModels).omit({ id: true, updatedAt: true });
export const insertRadarSchema = createInsertSchema(radar).omit({ id: true });

export type MonthlyModel = typeof monthlyModels.$inferSelect;
export type InsertMonthlyModel = z.infer<typeof insertMonthlyModelSchema>;

export type Radar = typeof radar.$inferSelect;
export type InsertRadar = z.infer<typeof insertRadarSchema>;
