import { apiRequest } from "@/lib/queryClient";

export const authService = {
  async login(email: string, password: string) {
    const response = await apiRequest("POST", "/api/auth/login", { email, password });
    return response.json();
  },

  async register(userData: any) {
    const response = await apiRequest("POST", "/api/auth/register", userData);
    return response.json();
  },

  async getCurrentUser() {
    const response = await apiRequest("GET", "/api/auth/me");
    return response.json();
  },

  async updateProfile(updates: any) {
    const response = await apiRequest("PUT", "/api/users/profile", updates);
    return response.json();
  },

  async getUserStats() {
    const response = await apiRequest("GET", "/api/users/stats");
    return response.json();
  },

  async getUserProgress() {
    const response = await apiRequest("GET", "/api/users/progress");
    return response.json();
  },
};
