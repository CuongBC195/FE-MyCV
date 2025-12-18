import api from "@/lib/api";
import {
  Template,
  CreateTemplateRequest,
  TemplateQueryParams,
  PaginatedResponse,
  ApiResponse,
} from "@/types";

export const templateService = {
  async getTemplates(
    params?: TemplateQueryParams
  ): Promise<PaginatedResponse<Template>> {
    const response = await api.get<ApiResponse<PaginatedResponse<Template>>>("/api/templates", {
      params,
    });
    return response.data.data;
  },

  async getTemplate(id: string): Promise<Template> {
    const response = await api.get<ApiResponse<Template>>(`/api/templates/${id}`);
    return response.data.data;
  },

  async createTemplate(data: CreateTemplateRequest): Promise<Template> {
    const response = await api.post<ApiResponse<Template>>("/api/templates", data);
    return response.data.data;
  },

  async updateTemplate(
    id: string,
    data: Partial<CreateTemplateRequest>
  ): Promise<Template> {
    const response = await api.put<ApiResponse<Template>>(`/api/templates/${id}`, data);
    return response.data.data;
  },

  async forkTemplate(id: string): Promise<Template> {
    const response = await api.post<ApiResponse<Template>>(`/api/templates/${id}/fork`);
    return response.data.data;
  },
};

export default templateService;

