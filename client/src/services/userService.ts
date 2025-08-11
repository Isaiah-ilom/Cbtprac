import { apiRequest } from "@/lib/queryClient";

export const userService = {
  async getUserProfile() {
    const response = await apiRequest("GET", "/api/auth/me");
    return response.json();
  },

  async updateUserProfile(updates: any) {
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

  async updateUserStats(updates: any) {
    const response = await apiRequest("PUT", "/api/users/stats", updates);
    return response.json();
  },

  async getAchievements() {
    const response = await apiRequest("GET", "/api/users/achievements");
    return response.json();
  },

  async uploadAvatar(file: File) {
    const formData = new FormData();
    formData.append("avatar", file);
    
    const response = await fetch("/api/users/avatar", {
      method: "POST",
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to upload avatar");
    }

    return response.json();
  },

  async deleteAccount() {
    const response = await apiRequest("DELETE", "/api/users/account");
    return response.json();
  },

  async exportUserData() {
    const response = await apiRequest("GET", "/api/users/export");
    return response.json();
  },
};
