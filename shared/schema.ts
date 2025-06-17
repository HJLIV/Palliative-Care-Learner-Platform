import { pgTable, text, serial, integer, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const learningProgress = pgTable("learning_progress", {
  id: serial("id").primaryKey(),
  learnerName: text("learner_name").notNull(),
  learnerRole: text("learner_role").notNull().default('clinician'),
  completedModules: jsonb("completed_modules").notNull().default('[]'),
  quizAnswers: jsonb("quiz_answers").notNull().default('[]'),
  quizScore: integer("quiz_score"),
  currentQuestion: integer("current_question").default(0),
  attemptCount: integer("attempt_count").notNull().default(0),
  lastAttemptDate: timestamp("last_attempt_date"),
  wrongAnswers: jsonb("wrong_answers").notNull().default('[]'),
  passedQuiz: boolean("passed_quiz").default(false),
  mandatoryAudioCompleted: boolean("mandatory_audio_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertLearningProgressSchema = createInsertSchema(learningProgress).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertLearningProgress = z.infer<typeof insertLearningProgressSchema>;
export type LearningProgress = typeof learningProgress.$inferSelect;
