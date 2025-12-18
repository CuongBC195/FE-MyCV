import api from "@/lib/api";
import { Report, CreateReportRequest, ApiResponse } from "@/types";

export const reportService = {
  async createReport(data: CreateReportRequest): Promise<Report> {
    const response = await api.post<ApiResponse<Report>>("/api/reports", data);
    return response.data.data;
  },
};

export default reportService;

