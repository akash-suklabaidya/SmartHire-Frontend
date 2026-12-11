export type UserRole = "CANDIDATE" | "RECRUITER" | "ADMIN";

export type RegisterableRole = Exclude<UserRole, "ADMIN">;

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export interface User {
  id: number;
  email: string;
  role: UserRole;
  createdAt?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  role: RegisterableRole;
}

export interface AuthSession {
  token: string;
  email: string;
  role: UserRole;
  expiresAt: number | null;
}

export interface Job {
  id: number;
  title: string;
  description: string;
  createdAt: string;
}

export interface CreateJobPayload {
  title: string;
  description: string;
}

export interface JobApplicant {
  user_id: number;
  email: string;
  applied_at: string | null;
  match_percentage: number | null;
  ai_summary: string | null;
}
