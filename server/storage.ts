import { User, InsertUser, ExamAttempt, InsertExamAttempt, UserProgress, InsertUserProgress, UserStats, InsertUserStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  // Exam operations
  getExamAttempt(id: string): Promise<ExamAttempt | undefined>;
  getExamAttemptsByUser(userId: string): Promise<ExamAttempt[]>;
  createExamAttempt(attempt: InsertExamAttempt): Promise<ExamAttempt>;
  updateExamAttempt(id: string, updates: Partial<ExamAttempt>): Promise<ExamAttempt | undefined>;
  
  // Progress operations
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getUserProgressBySubject(userId: string, subject: string): Promise<UserProgress[]>;
  createUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  updateUserProgress(id: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined>;
  
  // Stats operations
  getUserStats(userId: string): Promise<UserStats | undefined>;
  createUserStats(stats: InsertUserStats): Promise<UserStats>;
  updateUserStats(userId: string, updates: Partial<UserStats>): Promise<UserStats | undefined>;
  getLeaderboard(limit?: number): Promise<UserStats[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private examAttempts: Map<string, ExamAttempt> = new Map();
  private userProgress: Map<string, UserProgress> = new Map();
  private userStats: Map<string, UserStats> = new Map();

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      isEmailVerified: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.set(id, user);
    
    // Create initial user stats
    await this.createUserStats({ userId: id });
    
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates, updatedAt: new Date() };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getExamAttempt(id: string): Promise<ExamAttempt | undefined> {
    return this.examAttempts.get(id);
  }

  async getExamAttemptsByUser(userId: string): Promise<ExamAttempt[]> {
    return Array.from(this.examAttempts.values()).filter(attempt => attempt.userId === userId);
  }

  async createExamAttempt(insertAttempt: InsertExamAttempt): Promise<ExamAttempt> {
    const id = randomUUID();
    const attempt: ExamAttempt = {
      ...insertAttempt,
      id,
      answeredQuestions: 0,
      correctAnswers: 0,
      score: 0,
      timeUsed: 0,
      flaggedQuestions: [],
      isCompleted: false,
      startedAt: new Date(),
      completedAt: null,
    };
    this.examAttempts.set(id, attempt);
    return attempt;
  }

  async updateExamAttempt(id: string, updates: Partial<ExamAttempt>): Promise<ExamAttempt | undefined> {
    const attempt = this.examAttempts.get(id);
    if (!attempt) return undefined;
    
    const updatedAttempt = { ...attempt, ...updates };
    if (updates.isCompleted) {
      updatedAttempt.completedAt = new Date();
    }
    this.examAttempts.set(id, updatedAttempt);
    return updatedAttempt;
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(progress => progress.userId === userId);
  }

  async getUserProgressBySubject(userId: string, subject: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(
      progress => progress.userId === userId && progress.subject === subject
    );
  }

  async createUserProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const id = randomUUID();
    const progress: UserProgress = {
      ...insertProgress,
      id,
      totalQuestions: 0,
      correctAnswers: 0,
      averageScore: 0,
      timeSpent: 0,
      lastPracticed: new Date(),
      updatedAt: new Date(),
    };
    this.userProgress.set(id, progress);
    return progress;
  }

  async updateUserProgress(id: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined> {
    const progress = this.userProgress.get(id);
    if (!progress) return undefined;
    
    const updatedProgress = { ...progress, ...updates, updatedAt: new Date() };
    this.userProgress.set(id, updatedProgress);
    return updatedProgress;
  }

  async getUserStats(userId: string): Promise<UserStats | undefined> {
    return Array.from(this.userStats.values()).find(stats => stats.userId === userId);
  }

  async createUserStats(insertStats: InsertUserStats): Promise<UserStats> {
    const id = randomUUID();
    const stats: UserStats = {
      ...insertStats,
      id,
      totalExamsTaken: 0,
      totalPracticesSessions: 0,
      totalQuestionsAnswered: 0,
      totalCorrectAnswers: 0,
      averageScore: 0,
      totalTimeSpent: 0,
      currentStreak: 0,
      longestStreak: 0,
      rank: 0,
      achievements: [],
      updatedAt: new Date(),
    };
    this.userStats.set(id, stats);
    return stats;
  }

  async updateUserStats(userId: string, updates: Partial<UserStats>): Promise<UserStats | undefined> {
    const existingStats = Array.from(this.userStats.values()).find(stats => stats.userId === userId);
    if (!existingStats) return undefined;
    
    const updatedStats = { ...existingStats, ...updates, updatedAt: new Date() };
    this.userStats.set(existingStats.id, updatedStats);
    return updatedStats;
  }

  async getLeaderboard(limit = 50): Promise<UserStats[]> {
    return Array.from(this.userStats.values())
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
