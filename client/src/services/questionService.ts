import { apiRequest } from "@/lib/queryClient";

export const questionService = {
  async getQuestions(subject: string, count = 40) {
    const response = await apiRequest("GET", `/api/questions?subject=${subject}&count=${count}`);
    return response.json();
  },

  async searchQuestions(query: string, subject?: string) {
    const params = new URLSearchParams({ q: query });
    if (subject) params.append("subject", subject);
    
    const response = await apiRequest("GET", `/api/questions/search?${params}`);
    return response.json();
  },
};
