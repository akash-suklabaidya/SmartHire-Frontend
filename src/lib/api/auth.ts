import { apiRequest } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import type {
  ApiResponse,
  LoginPayload,
  RegisterPayload,
  User,
} from "@/types";

export async function loginUser(
  payload: LoginPayload,
): Promise<ApiResponse<string>> {
  return apiRequest<ApiResponse<string>>(API_ENDPOINTS.auth.login, {
    method: "POST",
    body: payload,
  });
}

export async function registerUser(
  payload: RegisterPayload,
): Promise<ApiResponse<User>> {
  return apiRequest<ApiResponse<User>>(API_ENDPOINTS.auth.register, {
    method: "POST",
    body: payload,
  });
}
