export const SUBJECTS = {
  MATHEMATICS: "mathematics",
  ENGLISH: "english",
  PHYSICS: "physics",
  CHEMISTRY: "chemistry",
  BIOLOGY: "biology",
  ECONOMICS: "economics",
  GOVERNMENT: "government",
  LITERATURE: "literature",
  GEOGRAPHY: "geography",
  HISTORY: "history",
  CRK: "crk",
  IRK: "irk",
  COMMERCE: "commerce",
  ACCOUNTING: "accounting",
} as const;

export const SUBJECT_DISPLAY_NAMES: Record<string, string> = {
  [SUBJECTS.MATHEMATICS]: "Mathematics",
  [SUBJECTS.ENGLISH]: "English Language",
  [SUBJECTS.PHYSICS]: "Physics",
  [SUBJECTS.CHEMISTRY]: "Chemistry",
  [SUBJECTS.BIOLOGY]: "Biology",
  [SUBJECTS.ECONOMICS]: "Economics",
  [SUBJECTS.GOVERNMENT]: "Government",
  [SUBJECTS.LITERATURE]: "Literature in English",
  [SUBJECTS.GEOGRAPHY]: "Geography",
  [SUBJECTS.HISTORY]: "History",
  [SUBJECTS.CRK]: "Christian Religious Knowledge",
  [SUBJECTS.IRK]: "Islamic Religious Knowledge",
  [SUBJECTS.COMMERCE]: "Commerce",
  [SUBJECTS.ACCOUNTING]: "Financial Accounting",
};

export const EXAM_DURATION = {
  UTME: 150, // 2.5 hours in minutes
  PRACTICE: 60, // 1 hour
  QUICK_PRACTICE: 30, // 30 minutes
} as const;

export const QUESTION_COUNTS = {
  UTME_PER_SUBJECT: 40,
  PRACTICE_DEFAULT: 20,
  QUICK_PRACTICE: 10,
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: "ilom_auth_token",
  USER_PREFERENCES: "ilom_user_preferences",
  OFFLINE_DATA: "ilom_offline_data",
  EXAM_PROGRESS: "ilom_exam_progress",
} as const;

export const API_ENDPOINTS = {
  ALOC_BASE: "https://questions.aloc.com.ng/api/v2",
  ALOC_TOKEN: process.env.VITE_ALOC_TOKEN || "QB-139d5195a490b3c12794",
} as const;

export const ACHIEVEMENT_TYPES = {
  FIRST_EXAM: "first_exam",
  PERFECT_SCORE: "perfect_score",
  STREAK_7: "streak_7",
  STREAK_30: "streak_30",
  PRACTICE_MASTER: "practice_master",
  SPEED_DEMON: "speed_demon",
} as const;

export const COLORS = {
  PRIMARY: "#4CAF50",
  PRIMARY_DARK: "#388E3C",
  SECONDARY: "#66BB6A",
  ACCENT_PURPLE: "#9C27B0",
  ACCENT_BLUE: "#2196F3",
  ACCENT_PINK: "#E91E63",
  ACCENT_ORANGE: "#FF9800",
  ACCENT_YELLOW: "#FFC107",
} as const;
