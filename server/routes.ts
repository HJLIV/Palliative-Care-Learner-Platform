import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertLearningProgressSchema } from "@shared/schema";
import { z } from "zod";
import { enhanceContentWithAI, enhanceQuizQuestions } from "./ai-content-generator";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get learning progress for a learner
  app.get("/api/progress/:learnerName", async (req, res) => {
    try {
      const { learnerName } = req.params;
      const progress = await storage.getLearningProgress(learnerName);
      
      if (!progress) {
        return res.status(404).json({ message: "Progress not found" });
      }
      
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to get progress" });
    }
  });

  // Create or update learning progress
  app.post("/api/progress", async (req, res) => {
    try {
      const progressData = insertLearningProgressSchema.parse(req.body);
      
      // Check if progress already exists
      const existing = await storage.getLearningProgress(progressData.learnerName);
      
      if (existing) {
        // Update existing progress
        const updated = await storage.updateLearningProgress(progressData.learnerName, progressData);
        res.json(updated);
      } else {
        // Create new progress
        const created = await storage.createLearningProgress(progressData);
        res.json(created);
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid progress data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to save progress" });
      }
    }
  });

  // Update specific fields of learning progress
  app.patch("/api/progress/:learnerName", async (req, res) => {
    try {
      const { learnerName } = req.params;
      const updates = req.body;
      
      const updated = await storage.updateLearningProgress(learnerName, updates);
      
      if (!updated) {
        return res.status(404).json({ message: "Progress not found" });
      }
      
      res.json(updated);
    } catch (error) {
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  // Admin routes
  app.get("/api/admin/progress", async (req, res) => {
    try {
      const allProgress = await storage.getAllLearningProgress();
      res.json(allProgress);
    } catch (error) {
      res.status(500).json({ message: "Failed to get all progress data" });
    }
  });

  app.get("/api/admin/users", async (req, res) => {
    try {
      const allUsers = await storage.getAllUsers();
      res.json(allUsers);
    } catch (error) {
      res.status(500).json({ message: "Failed to get all users" });
    }
  });

  app.post("/api/admin/increment-attempt/:learnerName", async (req, res) => {
    try {
      const { learnerName } = req.params;
      await storage.incrementQuizAttempt(learnerName);
      res.json({ message: "Attempt count incremented successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to increment attempt count" });
    }
  });

  // AI Content Enhancement endpoints
  app.post("/api/enhance-content", async (req, res) => {
    try {
      const { originalContent, targetAudience, module, style } = req.body;
      
      if (!originalContent || !targetAudience || !module) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const enhanced = await enhanceContentWithAI({
        originalContent,
        targetAudience,
        module,
        style: style || 'macmillan'
      });

      res.json(enhanced);
    } catch (error) {
      console.error('Content enhancement error:', error);
      res.status(500).json({ message: "Failed to enhance content", error: error.message });
    }
  });

  app.post("/api/enhance-quiz", async (req, res) => {
    try {
      const { questions } = req.body;
      
      if (!questions || !Array.isArray(questions)) {
        return res.status(400).json({ message: "Invalid questions data" });
      }

      const enhanced = await enhanceQuizQuestions(questions);
      res.json({ questions: enhanced });
    } catch (error) {
      console.error('Quiz enhancement error:', error);
      res.status(500).json({ message: "Failed to enhance quiz questions", error: error.message });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
