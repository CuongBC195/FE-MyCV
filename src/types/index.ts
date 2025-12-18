// API Response wrapper (matches backend response format)
export interface ApiResponse<T> {
  statusCode: number;
  message: string | null;
  data: T;
  errors: string[] | null;
  timestamp: string;
}

// Auth Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  fullName: string;
}

export interface AuthData {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: string;
}

export interface AuthResponse extends ApiResponse<AuthData> {}

export interface RefreshTokenRequest {
  refreshToken: string;
}

// User/Profile Types
export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  avatarUrl?: string;
  bio?: string;
  socialLinks?: Record<string, string>;
  role?: "User" | "Admin";
  createdAt?: string;
  isBanned?: boolean;
}

export interface ProfileUpdateRequest {
  fullName: string;
  phone?: string;
  avatarUrl?: string;
  bio?: string;
  socialLinks?: Record<string, string>;
}

// Profile Section Types
export enum SectionType {
  Education = 0,
  Experience = 1,
  Skills = 2,
  Projects = 3,
  Certifications = 4,
  Languages = 5,
  Interests = 6,
  Awards = 7,
  References = 8,
  Custom = 9,
}

export interface ProfileSection {
  id: string;
  type: SectionType;
  content: Record<string, unknown>;
  orderIndex: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateSectionRequest {
  type: SectionType;
  content: Record<string, unknown>;
  orderIndex: number;
}

// Template Types
export interface Template {
  id: string;
  name: string;
  category?: string;
  price: number;
  structureConfig: Record<string, unknown>;
  thumbnailUrl?: string;
  userId?: string;
  viewCount?: number;
  status?: "Pending" | "Approved" | "Rejected";
  createdAt?: string;
}

export interface CreateTemplateRequest {
  name: string;
  category?: string;
  price: number;
  structureConfig: Record<string, unknown>;
  thumbnailUrl?: string;
}

export interface TemplateQueryParams {
  page?: number;
  pageSize?: number;
  category?: string;
  sort?: "latest" | "views";
}

// Resume Types
export interface Resume {
  id: string;
  templateId: string;
  title: string;
  slug?: string;
  dataSnapshot?: Record<string, unknown>;
  isPublic: boolean;
  template?: Template;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateResumeRequest {
  templateId: string;
  title: string;
  profileSectionIds: string[];
  isPublic: boolean;
}

export interface UpdateResumeRequest {
  title: string;
  dataSnapshot: Record<string, unknown>;
  isPublic: boolean;
}

// Report Types
export enum ReportTargetType {
  Resume = 0,
  Template = 1,
}

export interface Report {
  id: string;
  targetType: ReportTargetType;
  targetId: string;
  reason: string;
  note?: string;
  status?: "Pending" | "Resolved";
  resolverNote?: string;
  userId?: string;
  createdAt?: string;
  resolvedAt?: string;
}

export interface CreateReportRequest {
  targetType: ReportTargetType;
  targetId: string;
  reason: string;
  note?: string;
}

// Admin Types
export interface AdminStats {
  totalUsers: number;
  totalResumes: number;
  totalTemplates: number;
  pendingReports: number;
  pendingTemplates: number;
}

export interface UserQueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
}

// Pagination Types
export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

// API Response Types
export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

