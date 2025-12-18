import api from "@/lib/api";
import Cookies from "js-cookie";
import {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  ApiResponse,
  User,
} from "@/types";

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/api/auth/login", data);
    const { accessToken, refreshToken } = response.data.data;
    
    Cookies.set("accessToken", accessToken, { expires: 1 });
    Cookies.set("refreshToken", refreshToken, { expires: 7 });
    
    return response.data;
  },

  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>("/api/auth/register", data);
    const { accessToken, refreshToken } = response.data.data;
    
    Cookies.set("accessToken", accessToken, { expires: 1 });
    Cookies.set("refreshToken", refreshToken, { expires: 7 });
    
    return response.data;
  },

  async logout(): Promise<void> {
    const refreshToken = Cookies.get("refreshToken");
    
    try {
      if (refreshToken) {
        await api.post("/api/auth/logout", { refreshToken });
      }
    } finally {
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken");
    }
  },

  async refreshToken(): Promise<AuthResponse> {
    const refreshToken = Cookies.get("refreshToken");
    
    if (!refreshToken) {
      throw new Error("No refresh token available");
    }
    
    const response = await api.post<AuthResponse>("/api/auth/refresh-token", {
      refreshToken,
    });
    
    const { accessToken, refreshToken: newRefreshToken } = response.data.data;
    
    Cookies.set("accessToken", accessToken, { expires: 1 });
    Cookies.set("refreshToken", newRefreshToken, { expires: 7 });
    
    return response.data;
  },

  async getCurrentUser(): Promise<User> {
    const response = await api.get<ApiResponse<User>>("/api/profile/me");
    return response.data.data;
  },

  isAuthenticated(): boolean {
    return !!Cookies.get("accessToken");
  },

  getAccessToken(): string | undefined {
    return Cookies.get("accessToken");
  },
};

export default authService;

