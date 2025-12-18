import api from "@/lib/api";
import {
  User,
  ProfileUpdateRequest,
  ProfileSection,
  CreateSectionRequest,
  ApiResponse,
} from "@/types";

export const profileService = {
  async getProfile(): Promise<User> {
    const response = await api.get<ApiResponse<User>>("/api/profile/me");
    return response.data.data;
  },

  async updateProfile(data: ProfileUpdateRequest): Promise<User> {
    const response = await api.put<ApiResponse<User>>("/api/profile/me", data);
    return response.data.data;
  },

  async getSections(): Promise<ProfileSection[]> {
    const response = await api.get<ApiResponse<ProfileSection[]>>("/api/profile/sections");
    return response.data.data;
  },

  async createSection(data: CreateSectionRequest): Promise<ProfileSection> {
    const response = await api.post<ApiResponse<ProfileSection>>("/api/profile/sections", data);
    return response.data.data;
  },

  async updateSection(
    id: string,
    data: Partial<CreateSectionRequest>
  ): Promise<ProfileSection> {
    const response = await api.put<ApiResponse<ProfileSection>>(
      `/api/profile/sections/${id}`,
      data
    );
    return response.data.data;
  },

  async deleteSection(id: string): Promise<void> {
    await api.delete(`/api/profile/sections/${id}`);
  },
};

export default profileService;

