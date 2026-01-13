import { type MonthlyModel, type InsertMonthlyModel, type Radar, type InsertRadar, monthlyModels, radar } from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  // Radar methods
  getRadar(nation?: string, month?: string): Promise<Radar[]>;
  saveRadar(items: InsertRadar[]): Promise<void>;
  
  // Raw data methods
  saveMonthlyModels(models: InsertMonthlyModel[]): Promise<void>;
  getLatestMonth(nation: string): Promise<string | undefined>;
  
  // Utility
  clearMonthData(month: string, nation: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getRadar(nation?: string, month?: string): Promise<Radar[]> {
    const conditions = [];
    if (nation) conditions.push(eq(radar.nation, nation));
    if (month) conditions.push(eq(radar.month, month));
    
    return await db.select()
      .from(radar)
      .where(and(...conditions))
      .orderBy(desc(radar.score));
  }

  async saveRadar(items: InsertRadar[]): Promise<void> {
    if (items.length === 0) return;
    await db.insert(radar).values(items);
  }

  async saveMonthlyModels(models: InsertMonthlyModel[]): Promise<void> {
    if (models.length === 0) return;
    await db.insert(monthlyModels).values(models);
  }

  async getLatestMonth(nation: string): Promise<string | undefined> {
    const result = await db.select({ month: monthlyModels.month })
      .from(monthlyModels)
      .where(eq(monthlyModels.nation, nation))
      .orderBy(desc(monthlyModels.month))
      .limit(1);
    
    return result[0]?.month;
  }

  async clearMonthData(month: string, nation: string): Promise<void> {
    await db.delete(monthlyModels)
      .where(and(eq(monthlyModels.month, month), eq(monthlyModels.nation, nation)));
      
    await db.delete(radar)
      .where(and(eq(radar.month, month), eq(radar.nation, nation)));
  }
}

export const storage = new DatabaseStorage();
