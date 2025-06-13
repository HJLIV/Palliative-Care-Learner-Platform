import { users, learningProgress, type User, type InsertUser, type LearningProgress, type InsertLearningProgress } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Learning progress methods
  getLearningProgress(learnerName: string): Promise<LearningProgress | undefined>;
  createLearningProgress(progress: InsertLearningProgress): Promise<LearningProgress>;
  updateLearningProgress(learnerName: string, updates: Partial<InsertLearningProgress>): Promise<LearningProgress | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private learningProgressMap: Map<string, LearningProgress>;
  private currentUserId: number;
  private currentProgressId: number;

  constructor() {
    this.users = new Map();
    this.learningProgressMap = new Map();
    this.currentUserId = 1;
    this.currentProgressId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getLearningProgress(learnerName: string): Promise<LearningProgress | undefined> {
    return this.learningProgressMap.get(learnerName);
  }

  async createLearningProgress(progress: InsertLearningProgress): Promise<LearningProgress> {
    const id = this.currentProgressId++;
    const now = new Date();
    const learningProgress: LearningProgress = {
      ...progress,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.learningProgressMap.set(progress.learnerName, learningProgress);
    return learningProgress;
  }

  async updateLearningProgress(learnerName: string, updates: Partial<InsertLearningProgress>): Promise<LearningProgress | undefined> {
    const existing = this.learningProgressMap.get(learnerName);
    if (!existing) return undefined;

    const updated: LearningProgress = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.learningProgressMap.set(learnerName, updated);
    return updated;
  }
}

export const storage = new MemStorage();
