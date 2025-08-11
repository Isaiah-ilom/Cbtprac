import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { insertUserSchema, insertExamAttemptSchema } from "@shared/schema";
import { z } from "zod";

const JWT_SECRET = process.env.JWT_SECRET || "ilom-cbt-secret-key";

// Middleware to verify JWT tokens
const authenticateToken = async (req: any, res: any, next: any) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    const user = await storage.getUser(decoded.userId);
    if (!user) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({ message: 'Invalid token' });
  }
};

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const userData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(userData.email);
      if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      
      // Create user
      const user = await storage.createUser({
        ...userData,
        password: hashedPassword,
      });

      // Generate token
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

      res.status(201).json({
        user: { ...user, password: undefined },
        token,
      });
    } catch (error) {
      res.status(400).json({ message: "Invalid data", error: error.message });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password required" });
      }

      // Find user
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Verify password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      // Generate token
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });

      res.json({
        user: { ...user, password: undefined },
        token,
      });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/api/auth/me", authenticateToken, async (req, res) => {
    res.json({ ...req.user, password: undefined });
  });

  // User routes
  app.put("/api/users/profile", authenticateToken, async (req, res) => {
    try {
      const updates = req.body;
      delete updates.password; // Don't allow password updates through this endpoint
      
      const updatedUser = await storage.updateUser(req.user.id, updates);
      if (!updatedUser) {
        return res.status(404).json({ message: "User not found" });
      }

      res.json({ ...updatedUser, password: undefined });
    } catch (error) {
      res.status(400).json({ message: "Invalid data" });
    }
  });

  app.get("/api/users/stats", authenticateToken, async (req, res) => {
    try {
      const stats = await storage.getUserStats(req.user.id);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/api/users/progress", authenticateToken, async (req, res) => {
    try {
      const progress = await storage.getUserProgress(req.user.id);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  // Exam routes
  app.post("/api/exams/start", authenticateToken, async (req, res) => {
    try {
      const examData = insertExamAttemptSchema.parse({
        ...req.body,
        userId: req.user.id,
      });
      
      const examAttempt = await storage.createExamAttempt(examData);
      res.status(201).json(examAttempt);
    } catch (error) {
      res.status(400).json({ message: "Invalid data", error: error.message });
    }
  });

  app.put("/api/exams/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      
      const examAttempt = await storage.getExamAttempt(id);
      if (!examAttempt || examAttempt.userId !== req.user.id) {
        return res.status(404).json({ message: "Exam attempt not found" });
      }

      const updatedAttempt = await storage.updateExamAttempt(id, updates);
      res.json(updatedAttempt);
    } catch (error) {
      res.status(400).json({ message: "Invalid data" });
    }
  });

  app.get("/api/exams", authenticateToken, async (req, res) => {
    try {
      const examAttempts = await storage.getExamAttemptsByUser(req.user.id);
      res.json(examAttempts);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  app.get("/api/exams/:id", authenticateToken, async (req, res) => {
    try {
      const { id } = req.params;
      const examAttempt = await storage.getExamAttempt(id);
      
      if (!examAttempt || examAttempt.userId !== req.user.id) {
        return res.status(404).json({ message: "Exam attempt not found" });
      }

      res.json(examAttempt);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  // Questions route (proxy to ALOC API)
  app.get("/api/questions", authenticateToken, async (req, res) => {
    try {
      const { subject, count = 40 } = req.query;
      const token = process.env.ALOC_TOKEN || "QB-139d5195a490b3c12794";
      
      const response = await fetch(`https://questions.aloc.com.ng/api/v2/m?subject=${subject}&count=${count}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch questions from ALOC API');
      }

      const data = await response.json();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch questions", error: error.message });
    }
  });

  // Leaderboard route
  app.get("/api/leaderboard", authenticateToken, async (req, res) => {
    try {
      const { limit = 50 } = req.query;
      const leaderboard = await storage.getLeaderboard(Number(limit));
      
      // Get user details for each entry
      const leaderboardWithUsers = await Promise.all(
        leaderboard.map(async (stats) => {
          const user = await storage.getUser(stats.userId);
          return {
            ...stats,
            user: user ? { firstName: user.firstName, lastName: user.lastName, avatar: user.avatar } : null,
          };
        })
      );
      
      res.json(leaderboardWithUsers);
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
