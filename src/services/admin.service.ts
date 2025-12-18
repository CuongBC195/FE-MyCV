import api from "@/lib/api";
import {
  User,
  Template,
  Report,
  AdminStats,
  UserQueryParams,
  PaginatedResponse,
  ApiResponse,
} from "@/types";

export const adminService = {
  // Users
  async getUsers(params?: UserQueryParams): Promise<PaginatedResponse<User>> {
    const response = await api.get<ApiResponse<PaginatedResponse<User>>>("/api/admin/users", {
      params,
    });
    return response.data.data;
  },

  async updateUserStatus(id: string, isBanned: boolean): Promise<void> {
    await api.put(`/api/admin/users/${id}/status`, null, {
      params: { isBanned },
    });
  },

  // Templates
  async getPendingTemplates(): Promise<PaginatedResponse<Template>> {
    const response = await api.get<ApiResponse<PaginatedResponse<Template>>>("/api/admin/templates/pending");
    return response.data.data;
  },

  async approveTemplate(id: string, approve: boolean): Promise<void> {
    await api.put(`/api/admin/templates/${id}/approve`, null, {
      params: { approve },
    });
  },

  async deleteTemplate(id: string): Promise<void> {
    await api.delete(`/api/admin/templates/${id}`);
  },

  // Reports
  async getReports(): Promise<PaginatedResponse<Report>> {
    const response = await api.get<ApiResponse<PaginatedResponse<Report>>>("/api/admin/reports");
    return response.data.data;
  },

  async resolveReport(id: string, note: string): Promise<void> {
    await api.put(`/api/admin/reports/${id}/resolve`, { note });
  },

  // Stats
  async getStats(): Promise<AdminStats> {
    const response = await api.get<ApiResponse<AdminStats>>("/api/admin/stats");
    return response.data.data;
  },
};

export default adminService;

