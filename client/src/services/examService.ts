import { apiRequest } from "@/lib/queryClient";

export const examService = {
  async startExam(examData: any) {
    const response = await apiRequest("POST", "/api/exams/start", examData);
    return response.json();
  },

  async updateExam(examId: string, updates: any) {
    const response = await apiRequest("PUT", `/api/exams/${examId}`, updates);
    return response.json();
  },

  async getExamAttempts() {
    const response = await apiRequest("GET", "/api/exams");
    return response.json();
  },

  async getExamAttempt(examId: string) {
    const response = await apiRequest("GET", `/api/exams/${examId}`);
    return response.json();
  },

  async getLeaderboard(limit = 50) {
    const response = await apiRequest("GET", `/api/leaderboard?limit=${limit}`);
    return response.json();
  },
};
