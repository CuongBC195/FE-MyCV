import api from "@/lib/api";
import {
  Resume,
  CreateResumeRequest,
  UpdateResumeRequest,
  PaginatedResponse,
  ApiResponse,
} from "@/types";

export const resumeService = {
  async getResumes(
    page = 1,
    pageSize = 10
  ): Promise<PaginatedResponse<Resume>> {
    const response = await api.get<ApiResponse<PaginatedResponse<Resume>>>("/api/resumes", {
      params: { page, pageSize },
    });
    return response.data.data;
  },

  async getResume(id: string): Promise<Resume> {
    const response = await api.get<ApiResponse<Resume>>(`/api/resumes/${id}`);
    return response.data.data;
  },

  async createResume(data: CreateResumeRequest): Promise<Resume> {
    const response = await api.post<ApiResponse<Resume>>("/api/resumes", data);
    return response.data.data;
  },

  async updateResume(id: string, data: UpdateResumeRequest): Promise<Resume> {
    const response = await api.put<ApiResponse<Resume>>(`/api/resumes/${id}`, data);
    return response.data.data;
  },

  async getPublicResume(slug: string): Promise<Resume> {
    const response = await api.get<ApiResponse<Resume>>(`/api/resumes/${slug}/view`);
    return response.data.data;
  },

  async exportPdf(id: string): Promise<Blob> {
    const response = await api.post(`/api/resumes/${id}/export-pdf`, null, {
      responseType: "blob",
    });
    return response.data;
  },

  async getDemoPdf(): Promise<Blob> {
    const response = await api.get("/api/resumes/demo-export", {
      responseType: "blob",
    });
    return response.data;
  },
};

export default resumeService;

