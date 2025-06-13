import { users, learningProgress, type User, type InsertUser, type LearningProgress, type InsertLearningProgress } from "@shared/schema";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Learning progress methods
  getLearningProgress(learnerName: string): Promise<LearningProgress | undefined>;
  createLearningProgress(progress: InsertLearningProgress): Promise<LearningProgress>;
  updateLearningProgress(learnerName: string, updates: Partial<InsertLearningProgress>): Promise<LearningProgress | undefined>;
  
  // Admin methods
  getAllLearningProgress(): Promise<LearningProgress[]>;
  getAllUsers(): Promise<User[]>;
  incrementQuizAttempt(learnerName: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getLearningProgress(learnerName: string): Promise<LearningProgress | undefined> {
    const [progress] = await db
      .select()
      .from(learningProgress)
      .where(eq(learningProgress.learnerName, learnerName));
    return progress || undefined;
  }

  async createLearningProgress(progress: InsertLearningProgress): Promise<LearningProgress> {
    const [created] = await db
      .insert(learningProgress)
      .values(progress)
      .returning();
    return created;
  }

  async updateLearningProgress(learnerName: string, updates: Partial<InsertLearningProgress>): Promise<LearningProgress | undefined> {
    const [updated] = await db
      .update(learningProgress)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(learningProgress.learnerName, learnerName))
      .returning();
    return updated || undefined;
  }

  async getAllLearningProgress(): Promise<LearningProgress[]> {
    return await db.select().from(learningProgress);
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users);
  }

  async incrementQuizAttempt(learnerName: string): Promise<void> {
    // First get current attempt count
    const [current] = await db
      .select({ attemptCount: learningProgress.attemptCount })
      .from(learningProgress)
      .where(eq(learningProgress.learnerName, learnerName));
    
    if (current) {
      await db
        .update(learningProgress)
        .set({ 
          attemptCount: (current.attemptCount || 0) + 1,
          lastAttemptDate: new Date(),
          updatedAt: new Date()
        })
        .where(eq(learningProgress.learnerName, learnerName));
    }
  }
}

export const storage = new DatabaseStorage();
