export type UserRole = "CANDIDATE" | "RECRUITER" | "ADMIN";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}
